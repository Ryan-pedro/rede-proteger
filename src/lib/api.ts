/**
 * Camada de acesso a dados.
 * - Com Supabase configurado (.env), lê e grava no banco, respeitando as políticas RLS.
 * - Sem configuração, usa o MODO DEMONSTRAÇÃO: dados de exemplo salvos no localStorage.
 * As páginas só conhecem este módulo, nunca o banco diretamente.
 */
import { supabase } from './supabase'
import { criarSeed } from '../data/seed'
import type {
  Adesao,
  Campanha,
  CampanhaInput,
  Doacao,
  Evento,
  EventoInput,
  Necessidade,
  NecessidadeInput,
  NovaAdesao,
  NovaDoacao,
  StatusDoacao,
  TotaisDoacao,
} from './types'

export class ErroApi extends Error {}

// ---------------------------------------------------------------- modo demonstração
const CHAVE = 'rede-proteger-demo-v1'
type Banco = ReturnType<typeof criarSeed>

function lerBanco(): Banco {
  const bruto = localStorage.getItem(CHAVE)
  if (bruto) {
    try {
      return JSON.parse(bruto) as Banco
    } catch {
      /* dados corrompidos: recria abaixo */
    }
  }
  const novo = criarSeed()
  localStorage.setItem(CHAVE, JSON.stringify(novo))
  return novo
}

function gravarBanco(banco: Banco) {
  localStorage.setItem(CHAVE, JSON.stringify(banco))
}

export function reiniciarDemo() {
  localStorage.removeItem(CHAVE)
}

const uid = () => crypto.randomUUID()
const agora = () => new Date().toISOString()
const espera = () => new Promise((r) => setTimeout(r, 250)) // simula a latência da rede

function falhou(error: { message: string } | null): asserts error is null {
  if (error) throw new ErroApi(traduzErro(error.message))
}

function traduzErro(msg: string): string {
  if (msg.includes('row-level security')) return 'Operação não permitida. Verifique se a campanha ainda tem vagas ou se você tem permissão.'
  if (msg.includes('Invalid login credentials')) return 'E-mail ou senha incorretos.'
  if (msg.includes('Failed to fetch')) return 'Sem conexão com o servidor. Tente novamente.'
  return msg
}

// ---------------------------------------------------------------- campanhas
export async function listarCampanhas(incluirInativas = false): Promise<Campanha[]> {
  if (supabase) {
    let q = supabase.from('campanhas').select('*').order('data_inicio')
    if (!incluirInativas) q = q.eq('ativa', true)
    const { data, error } = await q
    falhou(error)
    return data as Campanha[]
  }
  await espera()
  return lerBanco()
    .campanhas.filter((c) => incluirInativas || c.ativa)
    .sort((a, b) => a.data_inicio.localeCompare(b.data_inicio))
}

export async function totaisAdesoes(): Promise<Record<string, number>> {
  if (supabase) {
    const { data, error } = await supabase.rpc('totais_adesoes')
    falhou(error)
    return Object.fromEntries((data as { campanha_id: string; total: number }[]).map((t) => [t.campanha_id, Number(t.total)]))
  }
  const totais: Record<string, number> = {}
  for (const a of lerBanco().adesoes) totais[a.campanha_id] = (totais[a.campanha_id] ?? 0) + 1
  return totais
}

export async function criarAdesao(nova: NovaAdesao): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('adesoes').insert(nova)
    falhou(error)
    return
  }
  await espera()
  const banco = lerBanco()
  const campanha = banco.campanhas.find((c) => c.id === nova.campanha_id && c.ativa)
  if (!campanha) throw new ErroApi('Campanha não encontrada ou encerrada.')
  const inscritos = banco.adesoes.filter((a) => a.campanha_id === campanha.id).length
  if (campanha.vagas !== null && inscritos >= campanha.vagas) throw new ErroApi('As vagas desta campanha acabaram.')
  banco.adesoes.push({ ...nova, id: uid(), criado_em: agora() })
  gravarBanco(banco)
}

export async function listarAdesoes(): Promise<Adesao[]> {
  if (supabase) {
    const { data, error } = await supabase.from('adesoes').select('*').order('criado_em', { ascending: false })
    falhou(error)
    return data as Adesao[]
  }
  await espera()
  return [...lerBanco().adesoes].reverse()
}

export async function salvarCampanha(input: CampanhaInput, id?: string): Promise<void> {
  if (supabase) {
    const { error } = id
      ? await supabase.from('campanhas').update(input).eq('id', id)
      : await supabase.from('campanhas').insert(input)
    falhou(error)
    return
  }
  const banco = lerBanco()
  if (id) banco.campanhas = banco.campanhas.map((c) => (c.id === id ? { ...c, ...input } : c))
  else banco.campanhas.push({ ...input, id: uid(), criado_em: agora() })
  gravarBanco(banco)
}

export async function excluirCampanha(id: string): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('campanhas').delete().eq('id', id)
    falhou(error)
    return
  }
  const banco = lerBanco()
  banco.campanhas = banco.campanhas.filter((c) => c.id !== id)
  banco.adesoes = banco.adesoes.filter((a) => a.campanha_id !== id)
  gravarBanco(banco)
}

// ---------------------------------------------------------------- doações
export async function listarNecessidades(incluirInativas = false): Promise<Necessidade[]> {
  if (supabase) {
    let q = supabase.from('necessidades').select('*').order('criado_em')
    if (!incluirInativas) q = q.eq('ativa', true)
    const { data, error } = await q
    falhou(error)
    return data as Necessidade[]
  }
  await espera()
  return lerBanco().necessidades.filter((n) => incluirInativas || n.ativa)
}

export async function totaisDoacoes(): Promise<Record<string, TotaisDoacao>> {
  if (supabase) {
    const { data, error } = await supabase.rpc('totais_doacoes')
    falhou(error)
    return Object.fromEntries(
      (data as { necessidade_id: string; prometido: number; recebido: number }[]).map((t) => [
        t.necessidade_id,
        { prometido: Number(t.prometido), recebido: Number(t.recebido) },
      ]),
    )
  }
  const totais: Record<string, TotaisDoacao> = {}
  for (const d of lerBanco().doacoes) {
    const t = (totais[d.necessidade_id] ??= { prometido: 0, recebido: 0 })
    if (d.status === 'prometida') t.prometido += d.quantidade
    if (d.status === 'recebida') t.recebido += d.quantidade
  }
  return totais
}

export async function criarDoacao(nova: NovaDoacao): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('doacoes').insert({ ...nova, status: 'prometida' })
    falhou(error)
    return
  }
  await espera()
  const banco = lerBanco()
  if (!banco.necessidades.some((n) => n.id === nova.necessidade_id && n.ativa)) throw new ErroApi('Necessidade não encontrada.')
  banco.doacoes.push({ ...nova, status: 'prometida', id: uid(), criado_em: agora() })
  gravarBanco(banco)
}

export async function listarDoacoes(): Promise<Doacao[]> {
  if (supabase) {
    const { data, error } = await supabase.from('doacoes').select('*').order('criado_em', { ascending: false })
    falhou(error)
    return data as Doacao[]
  }
  await espera()
  return [...lerBanco().doacoes].reverse()
}

export async function atualizarStatusDoacao(id: string, status: StatusDoacao): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('doacoes').update({ status }).eq('id', id)
    falhou(error)
    return
  }
  const banco = lerBanco()
  banco.doacoes = banco.doacoes.map((d) => (d.id === id ? { ...d, status } : d))
  gravarBanco(banco)
}

export async function salvarNecessidade(input: NecessidadeInput, id?: string): Promise<void> {
  if (supabase) {
    const { error } = id
      ? await supabase.from('necessidades').update(input).eq('id', id)
      : await supabase.from('necessidades').insert(input)
    falhou(error)
    return
  }
  const banco = lerBanco()
  if (id) banco.necessidades = banco.necessidades.map((n) => (n.id === id ? { ...n, ...input } : n))
  else banco.necessidades.push({ ...input, id: uid(), criado_em: agora() })
  gravarBanco(banco)
}

export async function excluirNecessidade(id: string): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('necessidades').delete().eq('id', id)
    falhou(error)
    return
  }
  const banco = lerBanco()
  banco.necessidades = banco.necessidades.filter((n) => n.id !== id)
  banco.doacoes = banco.doacoes.filter((d) => d.necessidade_id !== id)
  gravarBanco(banco)
}

// ---------------------------------------------------------------- eventos
export async function listarEventos(incluirPassadosEInativos = false): Promise<Evento[]> {
  const hoje = new Date()
  hoje.setHours(0, 0, 0, 0)
  if (supabase) {
    let q = supabase.from('eventos').select('*').order('inicio')
    if (!incluirPassadosEInativos) q = q.eq('ativo', true).gte('inicio', hoje.toISOString())
    const { data, error } = await q
    falhou(error)
    return data as Evento[]
  }
  await espera()
  return lerBanco()
    .eventos.filter((e) => incluirPassadosEInativos || (e.ativo && new Date(e.inicio) >= hoje))
    .sort((a, b) => a.inicio.localeCompare(b.inicio))
}

export async function salvarEvento(input: EventoInput, id?: string): Promise<void> {
  if (supabase) {
    const { error } = id
      ? await supabase.from('eventos').update(input).eq('id', id)
      : await supabase.from('eventos').insert(input)
    falhou(error)
    return
  }
  const banco = lerBanco()
  if (id) banco.eventos = banco.eventos.map((e) => (e.id === id ? { ...e, ...input } : e))
  else banco.eventos.push({ ...input, id: uid(), criado_em: agora() })
  gravarBanco(banco)
}

export async function excluirEvento(id: string): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('eventos').delete().eq('id', id)
    falhou(error)
    return
  }
  const banco = lerBanco()
  banco.eventos = banco.eventos.filter((e) => e.id !== id)
  gravarBanco(banco)
}

// ---------------------------------------------------------------- autenticação
const CHAVE_SESSAO_DEMO = 'rede-proteger-demo-sessao'

export interface Sessao {
  email: string
}

export async function sessaoAtual(): Promise<Sessao | null> {
  if (supabase) {
    const { data } = await supabase.auth.getSession()
    const email = data.session?.user.email
    if (!email) return null
    const { data: admin } = await supabase.rpc('is_admin')
    return admin ? { email } : null
  }
  const email = sessionStorage.getItem(CHAVE_SESSAO_DEMO)
  return email ? { email } : null
}

export async function entrar(email: string, senha: string): Promise<Sessao> {
  if (supabase) {
    const { error } = await supabase.auth.signInWithPassword({ email, password: senha })
    falhou(error)
    const sessao = await sessaoAtual()
    if (!sessao) {
      await supabase.auth.signOut()
      throw new ErroApi('Este usuário não está cadastrado como administrador do Conselho.')
    }
    return sessao
  }
  await espera()
  const nome = email.trim() || 'demo@rede-proteger'
  sessionStorage.setItem(CHAVE_SESSAO_DEMO, nome)
  return { email: nome }
}

export async function sair(): Promise<void> {
  if (supabase) await supabase.auth.signOut()
  sessionStorage.removeItem(CHAVE_SESSAO_DEMO)
}
