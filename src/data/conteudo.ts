/**
 * Conteúdo educativo baseado na Lei nº 8.069/1990 (Estatuto da Criança e do Adolescente).
 * Texto integral: https://www.planalto.gov.br/ccivil_03/leis/l8069compilado.htm
 * Revise com os conselheiros tutelares parceiros antes da publicação.
 */

export const ECA_URL = 'https://www.planalto.gov.br/ccivil_03/leis/l8069compilado.htm'

export const direitos = [
  {
    titulo: 'Vida e saúde',
    artigos: 'Arts. 7º a 14',
    texto:
      'Nascer e crescer com saúde: pré-natal para a gestante, vacinação, atendimento pelo SUS e cuidado em condições dignas.',
  },
  {
    titulo: 'Liberdade, respeito e dignidade',
    artigos: 'Arts. 15 a 18-B',
    texto:
      'Ser respeitado como pessoa em desenvolvimento, ter opinião, brincar, praticar esportes e ser educado sem castigo físico nem tratamento cruel ou degradante.',
  },
  {
    titulo: 'Convivência familiar e comunitária',
    artigos: 'Arts. 19 a 52',
    texto:
      'Ser criado e educado no seio da família e, excepcionalmente, em família substituta. A falta de recursos materiais, sozinha, não é motivo para separar a criança da família.',
  },
  {
    titulo: 'Educação, cultura, esporte e lazer',
    artigos: 'Arts. 53 a 59',
    texto:
      'Escola pública e gratuita perto de casa, igualdade de condições para permanecer nela e acesso à cultura, ao esporte e ao lazer.',
  },
  {
    titulo: 'Profissionalização e proteção no trabalho',
    artigos: 'Arts. 60 a 69',
    texto:
      'Pela Constituição, é proibido qualquer trabalho antes dos 16 anos, salvo como aprendiz a partir dos 14. Trabalho noturno, perigoso ou insalubre é proibido antes dos 18.',
  },
]

export const atribuicoes = [
  'Atender crianças e adolescentes com direitos ameaçados ou violados e aplicar medidas de proteção (art. 136, I).',
  'Atender e aconselhar pais ou responsáveis (art. 136, II).',
  'Requisitar serviços públicos de saúde, educação, assistência social, previdência, trabalho e segurança (art. 136, III).',
  'Comunicar ao Ministério Público fatos que constituam infração administrativa ou penal contra os direitos da criança ou do adolescente (art. 136, IV).',
  'Encaminhar à Justiça os casos de sua competência (art. 136, V).',
  'Requisitar certidões de nascimento e de óbito quando necessário (art. 136, VIII).',
  'Assessorar o Poder Executivo local na proposta orçamentária para programas de atendimento (art. 136, IX).',
  'Representar ao Ministério Público para ações de perda ou suspensão do poder familiar, quando esgotadas as possibilidades de manter a criança na família (art. 136, XI).',
]

export const naoFaz = [
  {
    titulo: 'Não é polícia',
    texto: 'Não prende, não investiga crimes e não faz rondas. Em situação de violência acontecendo agora, ligue 190.',
  },
  {
    titulo: 'Não é Justiça',
    texto: 'Não julga, não decide guarda, pensão ou visitas e não aplica medidas socioeducativas — isso é papel do Juiz da Infância e Juventude.',
  },
  {
    titulo: 'Não executa serviços',
    texto: 'Não faz atendimento psicológico ou médico: ele requisita esses serviços da rede pública e acompanha.',
  },
  {
    titulo: 'Não é "ameaça"',
    texto: 'Dizer a uma criança que "o Conselho vai te levar" afasta quem mais precisa de ajuda. O Conselho existe para proteger.',
  },
]

export const medidasProtecao = [
  'Encaminhamento aos pais ou responsável, mediante termo de responsabilidade',
  'Orientação, apoio e acompanhamento temporários',
  'Matrícula e frequência obrigatórias em escola',
  'Inclusão em serviços e programas de proteção, apoio e promoção da família',
  'Requisição de tratamento médico, psicológico ou psiquiátrico',
  'Inclusão em programa de auxílio e tratamento para dependência de álcool e drogas',
  'Acolhimento institucional (medida provisória e excepcional)',
]

export const medidasSocioeducativas = [
  { nome: 'Advertência', texto: 'Admoestação verbal, reduzida a termo e assinada.' },
  { nome: 'Obrigação de reparar o dano', texto: 'Restituir a coisa, ressarcir o prejuízo ou compensar a vítima.' },
  { nome: 'Prestação de serviços à comunidade', texto: 'Tarefas gratuitas de interesse geral, por até 6 meses.' },
  { nome: 'Liberdade assistida', texto: 'Acompanhamento por orientador, por no mínimo 6 meses.' },
  { nome: 'Semiliberdade', texto: 'Permanência em unidade com possibilidade de atividades externas.' },
  { nome: 'Internação', texto: 'Privação de liberdade, excepcional e breve, por no máximo 3 anos.' },
]

export const quandoAcionar = [
  'Violência física, psicológica ou sexual, ou suspeita dela',
  'Negligência: falta de cuidados com alimentação, saúde, higiene ou segurança',
  'Abandono ou criança sozinha por longos períodos sem um adulto responsável',
  'Trabalho infantil ou exploração sexual',
  'Evasão escolar ou faltas repetidas sem justificativa',
  'Criança ou adolescente em situação de rua',
  'Falta de vaga em escola, creche ou atendimento de saúde negado',
  'Uso de álcool ou drogas por criança ou adolescente',
]

export const passosAcionar = [
  {
    titulo: 'Identifique a situação',
    texto: 'Não é preciso ter certeza nem provas. A suspeita já é motivo suficiente para comunicar (art. 13 do ECA).',
  },
  {
    titulo: 'Escolha o canal',
    texto: 'Vá à sede do Conselho, ligue no telefone ou no plantão. Se preferir não se identificar, use o Disque 100.',
  },
  {
    titulo: 'Conte o que sabe',
    texto: 'Nome e idade da criança (se souber), endereço ou ponto de referência, o que aconteceu, quando e quem pode estar envolvido.',
  },
  {
    titulo: 'O Conselho verifica',
    texto: 'Os conselheiros apuram a situação, ouvem a família e aplicam as medidas de proteção necessárias, sempre com sigilo.',
  },
]

export const faq = [
  {
    pergunta: 'Quem faz parte do Conselho Tutelar?',
    resposta:
      'Cada município tem pelo menos um Conselho Tutelar, com 5 conselheiros escolhidos pela população local para mandato de 4 anos (art. 132 do ECA). A escolha é unificada em todo o país e acontece no primeiro domingo de outubro do ano seguinte à eleição presidencial.',
  },
  {
    pergunta: 'Posso denunciar sem me identificar?',
    resposta:
      'Sim. O Disque 100 aceita denúncias anônimas, 24 horas por dia, de forma gratuita. O Conselho Tutelar também mantém sigilo sobre quem comunica.',
  },
  {
    pergunta: 'Professores e médicos são obrigados a comunicar?',
    resposta:
      'Sim. Médicos, professores e responsáveis por estabelecimentos de saúde, ensino fundamental, pré-escola ou creche que deixarem de comunicar casos de suspeita ou confirmação de maus-tratos cometem infração administrativa (art. 245 do ECA).',
  },
  {
    pergunta: 'O Conselho Tutelar pode tirar a criança da família?',
    resposta:
      'O afastamento do convívio familiar é excepcional e, em regra, decidido pela Justiça. Quando entende que ele é necessário, o Conselho comunica imediatamente o Ministério Público (art. 136, parágrafo único). Em urgências, a criança pode ser acolhida de forma emergencial, com comunicação ao juiz em até 24 horas (art. 93). A falta de recursos materiais não justifica, por si só, a perda do poder familiar (art. 23).',
  },
  {
    pergunta: 'Os pais podem bater para educar?',
    resposta:
      'Não. Desde 2014 (Lei 13.010, conhecida como Lei Menino Bernardo), o ECA garante à criança e ao adolescente o direito de serem educados sem castigo físico ou tratamento cruel ou degradante (art. 18-A).',
  },
  {
    pergunta: 'A partir de que idade é adolescente?',
    resposta:
      'Para o ECA, criança é a pessoa até 12 anos incompletos, e adolescente é quem tem entre 12 e 18 anos (art. 2º).',
  },
  {
    pergunta: 'Como posso ajudar sem ser conselheiro?',
    resposta:
      'Participando das campanhas, doando itens do mural, divulgando os canais de ajuda e votando na escolha dos conselheiros tutelares. Proteger crianças é dever da família, da comunidade, da sociedade e do poder público (art. 4º).',
  },
]

export const quiz = [
  {
    pergunta: 'Até que idade uma pessoa é considerada criança pelo ECA?',
    opcoes: ['Até 10 anos', 'Até 12 anos incompletos', 'Até 14 anos', 'Até 16 anos'],
    correta: 1,
    explicacao: 'Art. 2º: criança é a pessoa até 12 anos incompletos; adolescente, entre 12 e 18 anos.',
  },
  {
    pergunta: 'Preciso ter provas para comunicar um caso ao Conselho Tutelar?',
    opcoes: ['Sim, sempre', 'Só se for violência física', 'Não, a suspeita já basta', 'Só com testemunhas'],
    correta: 2,
    explicacao: 'Art. 13: casos de suspeita ou confirmação de maus-tratos devem ser comunicados ao Conselho Tutelar.',
  },
  {
    pergunta: 'Quem aplica as medidas socioeducativas a um adolescente?',
    opcoes: ['O Conselho Tutelar', 'A escola', 'A polícia', 'O Juiz da Infância e Juventude'],
    correta: 3,
    explicacao: 'Medidas socioeducativas são aplicadas pela autoridade judiciária. O Conselho aplica medidas de proteção.',
  },
  {
    pergunta: 'Quantos conselheiros compõem cada Conselho Tutelar?',
    opcoes: ['3', '5', '7', '9'],
    correta: 1,
    explicacao: 'Art. 132: cada Conselho tem 5 membros escolhidos pela população local para mandato de 4 anos.',
  },
  {
    pergunta: 'A falta de dinheiro da família é motivo para perder a guarda dos filhos?',
    opcoes: ['Sim', 'Não', 'Só se for desemprego', 'Depende do juiz'],
    correta: 1,
    explicacao: 'Art. 23: a falta ou carência de recursos materiais não constitui motivo suficiente para a perda ou suspensão do poder familiar.',
  },
]

export const datasImportantes = [
  { data: '18 de maio', texto: 'Dia Nacional de Combate ao Abuso e à Exploração Sexual de Crianças e Adolescentes' },
  { data: '12 de junho', texto: 'Dia Mundial contra o Trabalho Infantil' },
  { data: '13 de julho', texto: 'Aniversário do ECA (Lei 8.069/1990)' },
  { data: '20 de novembro', texto: 'Dia Universal da Criança (Convenção da ONU, 1989)' },
]
