# Rede Proteger

Solução colaborativa de divulgação para Conselhos Tutelares — projeto de extensão do curso de
Análise e Desenvolvimento de Sistemas (UNIASSELVI), vinculado ao **ODS 16**.

O site informa a população sobre o **Conselho Tutelar** e o **ECA**, orienta sobre como pedir ajuda
e aumenta a adesão às ações sociais por meio de **campanhas com inscrição**, **mural de doações**
e **agenda de eventos**, com um **painel administrativo** para a equipe do Conselho.

## Tecnologias

| Camada | Tecnologia |
|---|---|
| Interface | React 19 + TypeScript + Vite |
| Rotas | React Router |
| Banco e login | Supabase (PostgreSQL + Auth + Row Level Security) |
| Hospedagem sugerida | Vercel ou Netlify (gratuito) |

## Rodando localmente

Requer Node.js 20 ou superior.

```bash
npm install
npm run dev
```

Abra http://localhost:5173. Sem configurar o Supabase, o site roda em **modo demonstração**:
os dados de exemplo e o que for cadastrado ficam salvos só no navegador, e o painel `/admin`
aceita qualquer e-mail e senha.

## Conectando ao Supabase

1. Crie um projeto gratuito em https://supabase.com.
2. Em **SQL Editor**, rode `supabase/schema.sql` e, se quiser dados de exemplo, `supabase/seed.sql`.
3. Em **Authentication > Providers > Email**, desative *Allow new users to sign up*
   (só o Conselho cria contas).
4. Em **Authentication > Users**, crie o usuário de cada administrador e copie o UUID.
5. No SQL Editor, autorize cada um:
   ```sql
   insert into administradores (user_id) values ('UUID-DO-USUARIO');
   ```
6. Copie `.env.example` para `.env` e preencha com a URL e a *anon key*
   (Project Settings > API).
7. Reinicie `npm run dev`.

## Publicando

```bash
npm run build   # gera a pasta dist/
```

Na Vercel ou Netlify, importe o repositório do GitHub, defina as variáveis
`VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` e use `npm run build` / pasta `dist`.
Os arquivos `vercel.json` e `public/_redirects` já tratam as rotas da aplicação.

## Onde editar o conteúdo

| O quê | Arquivo |
|---|---|
| Nome, endereço, telefones e horário do Conselho | `src/data/conselho.ts` |
| Textos do ECA, FAQ, quiz, passos para pedir ajuda | `src/data/conteudo.ts` |
| Dados do modo demonstração | `src/data/seed.ts` |
| Cores e estilos | `src/styles/global.css` |

Campanhas, necessidades de doação e eventos são gerenciados pelo painel `/admin`.

## Estrutura

```
src/
  components/   Layout (barra de emergência, menu, rodapé), formulários, modal, ícones
  pages/        Início, Conselho, ECA, Pedir ajuda, Campanhas, Doações, Agenda, Dúvidas, Admin
  lib/          api.ts (Supabase ou modo demo), tipos, formatação, hooks
  data/         conteúdo institucional e dados de exemplo
supabase/       schema.sql (tabelas + RLS) e seed.sql
docs/           requisitos.md (RF, RNF, regras de negócio, heurísticas de Nielsen)
```

## Decisões de projeto

- **O site não recebe denúncias.** Relatos de violência são direcionados aos canais oficiais
  (Conselho, Disque 100, 190), que atendem na hora e protegem dados sensíveis.
- **Privacidade (LGPD):** coleta mínima, consentimento explícito, nenhum dado de criança.
  O público vê apenas totais; dados pessoais só aparecem para administradores (RLS).
- **Acessibilidade:** controle de tamanho de fonte, alto contraste, navegação por teclado,
  link "pular para o conteúdo" e botão **Saída rápida**.
