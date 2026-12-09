/**
 * Dados institucionais do Conselho Tutelar parceiro.
 *
 * ⚠️ DADOS DE EXEMPLO — substitua pelos dados reais do Conselho que acompanha o projeto
 * (levantados na Etapa 1 / encontros presenciais). Tudo que aparece no site sobre
 * endereço, telefone e horário vem deste arquivo.
 */
export const conselho = {
  nome: 'Conselho Tutelar de Exemplo',
  municipio: 'Município de Exemplo',
  uf: 'UF',
  endereco: 'Rua Exemplo, 123 — Centro',
  cep: '00000-000',
  telefone: '(00) 0000-0000',
  telefoneLink: '+550000000000',
  plantao: '(00) 90000-0000',
  plantaoLink: '+5500900000000',
  email: 'conselhotutelar@exemplo.gov.br',
  horario: 'Segunda a sexta, das 8h às 17h',
  horarioPlantao: 'Plantão 24 horas, inclusive fins de semana e feriados',
  mapaUrl: 'https://www.openstreetmap.org/',
  dadosDeExemplo: true,
}

export const emergencias = [
  {
    nome: 'Disque 100',
    numero: '100',
    link: 'tel:100',
    descricao: 'Direitos Humanos. Gratuito, 24 horas, pode ser anônimo.',
  },
  {
    nome: 'Polícia Militar',
    numero: '190',
    link: 'tel:190',
    descricao: 'Quando há risco imediato à vida ou violência acontecendo agora.',
  },
  {
    nome: 'SAMU',
    numero: '192',
    link: 'tel:192',
    descricao: 'Urgências médicas.',
  },
]
