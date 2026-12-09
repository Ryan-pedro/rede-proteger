export type CategoriaCampanha = 'prevencao' | 'educacao' | 'arrecadacao' | 'convivencia' | 'mobilizacao'
export type TipoAdesao = 'voluntario' | 'participante' | 'parceiro'
export type CategoriaNecessidade = 'alimento' | 'higiene' | 'vestuario' | 'material_escolar' | 'outro'
export type Urgencia = 'baixa' | 'media' | 'alta'
export type StatusDoacao = 'prometida' | 'recebida' | 'cancelada'
export type PublicoEvento = 'comunidade' | 'profissionais' | 'escolas' | 'familias'

export interface Campanha {
  id: string
  titulo: string
  resumo: string
  descricao: string
  categoria: CategoriaCampanha
  data_inicio: string // YYYY-MM-DD
  data_fim: string | null
  local: string
  vagas: number | null
  ativa: boolean
  criado_em: string
}

export interface Adesao {
  id: string
  campanha_id: string
  nome: string
  email: string
  telefone: string
  tipo: TipoAdesao
  mensagem: string
  consentimento: boolean
  criado_em: string
}

export interface Necessidade {
  id: string
  item: string
  categoria: CategoriaNecessidade
  meta: number
  unidade: string
  urgencia: Urgencia
  ponto_entrega: string
  ativa: boolean
  criado_em: string
}

export interface Doacao {
  id: string
  necessidade_id: string
  nome: string
  contato: string
  quantidade: number
  observacao: string
  status: StatusDoacao
  consentimento: boolean
  criado_em: string
}

export interface Evento {
  id: string
  titulo: string
  descricao: string
  publico: PublicoEvento
  inicio: string // ISO
  local: string
  ativo: boolean
  criado_em: string
}

export type NovaAdesao = Omit<Adesao, 'id' | 'criado_em'>
export type NovaDoacao = Omit<Doacao, 'id' | 'criado_em' | 'status'>
export type CampanhaInput = Omit<Campanha, 'id' | 'criado_em'>
export type NecessidadeInput = Omit<Necessidade, 'id' | 'criado_em'>
export type EventoInput = Omit<Evento, 'id' | 'criado_em'>

export interface TotaisDoacao {
  prometido: number
  recebido: number
}

export const rotulos = {
  categoriaCampanha: {
    prevencao: 'Prevenção à violência',
    educacao: 'Educação e direitos',
    arrecadacao: 'Arrecadação',
    convivencia: 'Convivência e lazer',
    mobilizacao: 'Mobilização social',
  } satisfies Record<CategoriaCampanha, string>,
  tipoAdesao: {
    voluntario: 'Quero ser voluntário(a)',
    participante: 'Quero participar',
    parceiro: 'Represento uma instituição parceira',
  } satisfies Record<TipoAdesao, string>,
  categoriaNecessidade: {
    alimento: 'Alimentos',
    higiene: 'Higiene',
    vestuario: 'Vestuário',
    material_escolar: 'Material escolar',
    outro: 'Outros',
  } satisfies Record<CategoriaNecessidade, string>,
  urgencia: { baixa: 'Baixa', media: 'Média', alta: 'Alta' } satisfies Record<Urgencia, string>,
  statusDoacao: {
    prometida: 'Prometida',
    recebida: 'Recebida',
    cancelada: 'Cancelada',
  } satisfies Record<StatusDoacao, string>,
  publicoEvento: {
    comunidade: 'Comunidade',
    profissionais: 'Profissionais da rede',
    escolas: 'Escolas',
    familias: 'Famílias',
  } satisfies Record<PublicoEvento, string>,
}
