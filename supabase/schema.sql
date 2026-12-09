-- =====================================================================
-- Rede Proteger · Esquema do banco (Supabase / PostgreSQL)
-- Execute este arquivo inteiro em: Supabase > SQL Editor > New query > Run
-- Depois rode supabase/seed.sql para carregar dados de exemplo (opcional).
-- =====================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------
-- Administradores: usuários do Supabase Auth autorizados a gerenciar o site
-- (conselheiros/equipe do Conselho Tutelar). Cadastre manualmente:
--   insert into administradores (user_id) values ('<uuid do usuário em Authentication>');
-- ---------------------------------------------------------------------
create table if not exists administradores (
  user_id uuid primary key references auth.users (id) on delete cascade,
  criado_em timestamptz not null default now()
);

create or replace function is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from administradores where user_id = auth.uid());
$$;

-- ---------------------------------------------------------------------
-- Campanhas / ações sociais divulgadas pelo Conselho
-- ---------------------------------------------------------------------
create table if not exists campanhas (
  id uuid primary key default gen_random_uuid(),
  titulo text not null check (char_length(titulo) between 3 and 120),
  resumo text not null check (char_length(resumo) <= 280),
  descricao text not null default '',
  categoria text not null check (categoria in ('prevencao', 'educacao', 'arrecadacao', 'convivencia', 'mobilizacao')),
  data_inicio date not null,
  data_fim date,
  local text not null default '',
  vagas integer check (vagas is null or vagas > 0),
  ativa boolean not null default true,
  criado_em timestamptz not null default now()
);

-- Adesões (inscrições da comunidade nas campanhas)
create table if not exists adesoes (
  id uuid primary key default gen_random_uuid(),
  campanha_id uuid not null references campanhas (id) on delete cascade,
  nome text not null check (char_length(nome) between 2 and 120),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  telefone text not null default '',
  tipo text not null check (tipo in ('voluntario', 'participante', 'parceiro')),
  mensagem text not null default '' check (char_length(mensagem) <= 500),
  consentimento boolean not null check (consentimento = true),
  criado_em timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Mural de doações: necessidades (alimentos, higiene, vestuário...)
-- ---------------------------------------------------------------------
create table if not exists necessidades (
  id uuid primary key default gen_random_uuid(),
  item text not null check (char_length(item) between 2 and 120),
  categoria text not null check (categoria in ('alimento', 'higiene', 'vestuario', 'material_escolar', 'outro')),
  meta integer not null check (meta > 0),
  unidade text not null default 'unidades',
  urgencia text not null default 'media' check (urgencia in ('baixa', 'media', 'alta')),
  ponto_entrega text not null default '',
  ativa boolean not null default true,
  criado_em timestamptz not null default now()
);

-- Doações prometidas pela comunidade
create table if not exists doacoes (
  id uuid primary key default gen_random_uuid(),
  necessidade_id uuid not null references necessidades (id) on delete cascade,
  nome text not null check (char_length(nome) between 2 and 120),
  contato text not null check (char_length(contato) between 5 and 120),
  quantidade integer not null check (quantidade > 0 and quantidade <= 10000),
  observacao text not null default '' check (char_length(observacao) <= 500),
  status text not null default 'prometida' check (status in ('prometida', 'recebida', 'cancelada')),
  consentimento boolean not null check (consentimento = true),
  criado_em timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Agenda de eventos (palestras, capacitações, ações nas escolas...)
-- ---------------------------------------------------------------------
create table if not exists eventos (
  id uuid primary key default gen_random_uuid(),
  titulo text not null check (char_length(titulo) between 3 and 120),
  descricao text not null default '',
  publico text not null check (publico in ('comunidade', 'profissionais', 'escolas', 'familias')),
  inicio timestamptz not null,
  local text not null default '',
  ativo boolean not null default true,
  criado_em timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Totais públicos (sem expor dados pessoais de quem se inscreveu ou doou)
-- ---------------------------------------------------------------------
create or replace function totais_adesoes()
returns table (campanha_id uuid, total bigint)
language sql
stable
security definer
set search_path = public
as $$
  select campanha_id, count(*) from adesoes group by campanha_id;
$$;

create or replace function totais_doacoes()
returns table (necessidade_id uuid, prometido bigint, recebido bigint)
language sql
stable
security definer
set search_path = public
as $$
  select necessidade_id,
         coalesce(sum(quantidade) filter (where status = 'prometida'), 0),
         coalesce(sum(quantidade) filter (where status = 'recebida'), 0)
    from doacoes
   group by necessidade_id;
$$;

-- RN02: campanha com vagas limitadas não aceita adesões além do limite
create or replace function campanha_tem_vaga(cid uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select c.vagas is null or (select count(*) from adesoes a where a.campanha_id = c.id) < c.vagas
    from campanhas c where c.id = cid;
$$;

grant execute on function campanha_tem_vaga(uuid) to anon, authenticated;
grant execute on function totais_adesoes() to anon, authenticated;
grant execute on function totais_doacoes() to anon, authenticated;

-- ---------------------------------------------------------------------
-- Row Level Security
--   Público (anon): lê conteúdo ativo; só INSERE adesões/doações.
--   Administradores: leem e gerenciam tudo.
-- ---------------------------------------------------------------------
alter table administradores enable row level security;
alter table campanhas enable row level security;
alter table adesoes enable row level security;
alter table necessidades enable row level security;
alter table doacoes enable row level security;
alter table eventos enable row level security;

drop policy if exists "admin lê a si mesmo" on administradores;
create policy "admin lê a si mesmo" on administradores for select using (user_id = auth.uid());

drop policy if exists "público lê campanhas ativas" on campanhas;
create policy "público lê campanhas ativas" on campanhas for select using (ativa or is_admin());
drop policy if exists "admin gerencia campanhas" on campanhas;
create policy "admin gerencia campanhas" on campanhas for all using (is_admin()) with check (is_admin());

drop policy if exists "público cria adesão" on adesoes;
create policy "público cria adesão" on adesoes for insert with check (
  consentimento = true
  and exists (select 1 from campanhas c where c.id = campanha_id and c.ativa)
  and campanha_tem_vaga(campanha_id)
);
drop policy if exists "admin gerencia adesões" on adesoes;
create policy "admin gerencia adesões" on adesoes for all using (is_admin()) with check (is_admin());

drop policy if exists "público lê necessidades ativas" on necessidades;
create policy "público lê necessidades ativas" on necessidades for select using (ativa or is_admin());
drop policy if exists "admin gerencia necessidades" on necessidades;
create policy "admin gerencia necessidades" on necessidades for all using (is_admin()) with check (is_admin());

drop policy if exists "público cria doação" on doacoes;
create policy "público cria doação" on doacoes for insert with check (
  consentimento = true and status = 'prometida'
  and exists (select 1 from necessidades n where n.id = necessidade_id and n.ativa)
);
drop policy if exists "admin gerencia doações" on doacoes;
create policy "admin gerencia doações" on doacoes for all using (is_admin()) with check (is_admin());

drop policy if exists "público lê eventos ativos" on eventos;
create policy "público lê eventos ativos" on eventos for select using (ativo or is_admin());
drop policy if exists "admin gerencia eventos" on eventos;
create policy "admin gerencia eventos" on eventos for all using (is_admin()) with check (is_admin());
