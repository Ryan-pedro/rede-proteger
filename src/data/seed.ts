import type { Adesao, Campanha, Doacao, Evento, Necessidade } from '../lib/types'

/** Dados de exemplo usados no MODO DEMONSTRAÇÃO (sem Supabase). Datas relativas a hoje. */

function dia(offset: number): string {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  return d.toISOString().slice(0, 10)
}

function momento(offset: number, hora: number): string {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  d.setHours(hora, 0, 0, 0)
  return d.toISOString()
}

const agora = new Date().toISOString()

export function criarSeed() {
  const campanhas: Campanha[] = [
    {
      id: 'c1',
      titulo: 'Escola que Protege',
      resumo: 'Rodas de conversa em escolas sobre o ECA, bullying e como pedir ajuda.',
      descricao:
        'Voluntários acompanham os conselheiros em rodas de conversa com turmas do 6º ao 9º ano. Há material de apoio e uma formação rápida antes da primeira visita.',
      categoria: 'educacao',
      data_inicio: dia(5),
      data_fim: dia(60),
      local: 'Escolas municipais',
      vagas: 20,
      ativa: true,
      criado_em: agora,
    },
    {
      id: 'c2',
      titulo: 'Inverno Solidário',
      resumo: 'Arrecadação de agasalhos, cobertores e calçados infantis para famílias acompanhadas.',
      descricao:
        'As doações são triadas por voluntários e entregues às famílias acompanhadas pela rede de proteção. Precisamos de ajuda na triagem aos sábados.',
      categoria: 'arrecadacao',
      data_inicio: dia(-3),
      data_fim: dia(45),
      local: 'Sede do Conselho Tutelar',
      vagas: null,
      ativa: true,
      criado_em: agora,
    },
    {
      id: 'c3',
      titulo: 'Faça Bonito: proteja nossas crianças',
      resumo: 'Mobilização contra o abuso e a exploração sexual de crianças e adolescentes, no espírito do 18 de Maio.',
      descricao:
        'Panfletagem, caminhada e atividades nas praças para divulgar o Disque 100 e os sinais de alerta de abuso. Parceiros podem montar estandes informativos.',
      categoria: 'prevencao',
      data_inicio: dia(20),
      data_fim: dia(21),
      local: 'Praça Central',
      vagas: 40,
      ativa: true,
      criado_em: agora,
    },
    {
      id: 'c4',
      titulo: 'Cartão Vermelho ao Trabalho Infantil',
      resumo: 'Ação em feiras e comércios para orientar sobre a proibição do trabalho infantil.',
      descricao:
        'Equipes visitam feiras livres e o comércio local com material educativo sobre a idade mínima para trabalhar e os direitos do jovem aprendiz.',
      categoria: 'mobilizacao',
      data_inicio: dia(35),
      data_fim: null,
      local: 'Feira livre e centro comercial',
      vagas: 15,
      ativa: true,
      criado_em: agora,
    },
    {
      id: 'c5',
      titulo: 'Tarde de Brincar',
      resumo: 'Atividades recreativas gratuitas para famílias no bairro, com orientação sobre direitos.',
      descricao:
        'Brincadeiras, contação de histórias e um espaço de conversa com conselheiros para pais e responsáveis.',
      categoria: 'convivencia',
      data_inicio: dia(12),
      data_fim: null,
      local: 'Centro comunitário do bairro',
      vagas: 30,
      ativa: true,
      criado_em: agora,
    },
  ]

  const adesoes: Adesao[] = [
    ...Array.from({ length: 8 }, (_, i) => adesaoExemplo(`a1-${i}`, 'c1')),
    ...Array.from({ length: 12 }, (_, i) => adesaoExemplo(`a3-${i}`, 'c3')),
    ...Array.from({ length: 13 }, (_, i) => adesaoExemplo(`a4-${i}`, 'c4')),
    ...Array.from({ length: 5 }, (_, i) => adesaoExemplo(`a5-${i}`, 'c5')),
  ]

  const necessidades: Necessidade[] = [
    {
      id: 'n1',
      item: 'Cestas básicas',
      categoria: 'alimento',
      meta: 40,
      unidade: 'cestas',
      urgencia: 'alta',
      ponto_entrega: 'Sede do Conselho Tutelar',
      ativa: true,
      criado_em: agora,
    },
    {
      id: 'n2',
      item: 'Leite em pó / fórmula infantil',
      categoria: 'alimento',
      meta: 60,
      unidade: 'latas',
      urgencia: 'alta',
      ponto_entrega: 'Sede do Conselho Tutelar',
      ativa: true,
      criado_em: agora,
    },
    {
      id: 'n3',
      item: 'Kits de higiene (sabonete, escova, creme dental)',
      categoria: 'higiene',
      meta: 100,
      unidade: 'kits',
      urgencia: 'media',
      ponto_entrega: 'CRAS do bairro',
      ativa: true,
      criado_em: agora,
    },
    {
      id: 'n4',
      item: 'Fraldas infantis (tamanhos M e G)',
      categoria: 'higiene',
      meta: 80,
      unidade: 'pacotes',
      urgencia: 'media',
      ponto_entrega: 'Sede do Conselho Tutelar',
      ativa: true,
      criado_em: agora,
    },
    {
      id: 'n5',
      item: 'Agasalhos infantis e juvenis',
      categoria: 'vestuario',
      meta: 150,
      unidade: 'peças',
      urgencia: 'media',
      ponto_entrega: 'Sede do Conselho Tutelar',
      ativa: true,
      criado_em: agora,
    },
    {
      id: 'n6',
      item: 'Mochilas e cadernos',
      categoria: 'material_escolar',
      meta: 50,
      unidade: 'kits',
      urgencia: 'baixa',
      ponto_entrega: 'Secretaria de Educação',
      ativa: true,
      criado_em: agora,
    },
  ]

  const doacoes: Doacao[] = [
    doacaoExemplo('d1', 'n1', 12, 'recebida'),
    doacaoExemplo('d2', 'n1', 6, 'prometida'),
    doacaoExemplo('d3', 'n2', 18, 'recebida'),
    doacaoExemplo('d4', 'n3', 64, 'recebida'),
    doacaoExemplo('d5', 'n3', 10, 'prometida'),
    doacaoExemplo('d6', 'n4', 22, 'recebida'),
    doacaoExemplo('d7', 'n5', 97, 'recebida'),
    doacaoExemplo('d8', 'n5', 20, 'prometida'),
    doacaoExemplo('d9', 'n6', 9, 'recebida'),
  ]

  const eventos: Evento[] = [
    {
      id: 'e1',
      titulo: 'Capacitação: o dever de comunicar maus-tratos',
      descricao:
        'Encontro para professores e equipes de saúde sobre sinais de alerta, o art. 13 e o art. 245 do ECA e o fluxo de encaminhamento ao Conselho.',
      publico: 'profissionais',
      inicio: momento(9, 14),
      local: 'Auditório da Secretaria de Educação',
      ativo: true,
      criado_em: agora,
    },
    {
      id: 'e2',
      titulo: 'Roda de conversa: educar sem violência',
      descricao: 'Conversa aberta com pais e responsáveis sobre limites, diálogo e a Lei Menino Bernardo.',
      publico: 'familias',
      inicio: momento(16, 19),
      local: 'Centro comunitário do bairro',
      ativo: true,
      criado_em: agora,
    },
    {
      id: 'e3',
      titulo: 'Palestra nas escolas: meu corpo, minhas regras',
      descricao: 'Atividade lúdica de prevenção ao abuso sexual para turmas do 3º ao 5º ano.',
      publico: 'escolas',
      inicio: momento(23, 9),
      local: 'Escolas municipais (cronograma por turma)',
      ativo: true,
      criado_em: agora,
    },
    {
      id: 'e4',
      titulo: 'Plenária pública: diagnóstico da infância no município',
      descricao:
        'Apresentação dos dados de atendimento do Conselho e escuta da comunidade para propostas ao Conselho Municipal dos Direitos da Criança e do Adolescente.',
      publico: 'comunidade',
      inicio: momento(30, 18),
      local: 'Câmara Municipal',
      ativo: true,
      criado_em: agora,
    },
  ]

  return { campanhas, adesoes, necessidades, doacoes, eventos }
}

function adesaoExemplo(id: string, campanha_id: string): Adesao {
  return {
    id,
    campanha_id,
    nome: 'Pessoa de exemplo',
    email: 'exemplo@exemplo.com',
    telefone: '',
    tipo: 'voluntario',
    mensagem: '',
    consentimento: true,
    criado_em: agora,
  }
}

function doacaoExemplo(id: string, necessidade_id: string, quantidade: number, status: Doacao['status']): Doacao {
  return {
    id,
    necessidade_id,
    nome: 'Doador(a) de exemplo',
    contato: 'exemplo@exemplo.com',
    quantidade,
    observacao: '',
    status,
    consentimento: true,
    criado_em: agora,
  }
}
