-- Dados de exemplo (opcional). Rode depois de schema.sql.
-- Substitua pelos dados reais levantados com o Conselho Tutelar parceiro.

insert into campanhas (titulo, resumo, descricao, categoria, data_inicio, data_fim, local, vagas) values
  ('Escola que Protege', 'Rodas de conversa em escolas sobre o ECA, bullying e como pedir ajuda.',
   'Voluntários acompanham os conselheiros em rodas de conversa com turmas do 6º ao 9º ano.',
   'educacao', current_date + 5, current_date + 60, 'Escolas municipais', 20),
  ('Inverno Solidário', 'Arrecadação de agasalhos, cobertores e calçados infantis para famílias acompanhadas.',
   'Precisamos de ajuda na triagem das doações aos sábados.',
   'arrecadacao', current_date - 3, current_date + 45, 'Sede do Conselho Tutelar', null),
  ('Faça Bonito: proteja nossas crianças', 'Mobilização contra o abuso e a exploração sexual de crianças e adolescentes.',
   'Panfletagem, caminhada e atividades nas praças para divulgar o Disque 100.',
   'prevencao', current_date + 20, current_date + 21, 'Praça Central', 40);

insert into necessidades (item, categoria, meta, unidade, urgencia, ponto_entrega) values
  ('Cestas básicas', 'alimento', 40, 'cestas', 'alta', 'Sede do Conselho Tutelar'),
  ('Kits de higiene (sabonete, escova, creme dental)', 'higiene', 100, 'kits', 'media', 'CRAS do bairro'),
  ('Agasalhos infantis e juvenis', 'vestuario', 150, 'peças', 'media', 'Sede do Conselho Tutelar'),
  ('Mochilas e cadernos', 'material_escolar', 50, 'kits', 'baixa', 'Secretaria de Educação');

insert into eventos (titulo, descricao, publico, inicio, local) values
  ('Capacitação: o dever de comunicar maus-tratos',
   'Para professores e equipes de saúde: sinais de alerta, arts. 13 e 245 do ECA e o fluxo de encaminhamento.',
   'profissionais', (current_date + 9) + time '14:00', 'Auditório da Secretaria de Educação'),
  ('Roda de conversa: educar sem violência',
   'Conversa com pais e responsáveis sobre limites, diálogo e a Lei Menino Bernardo.',
   'familias', (current_date + 16) + time '19:00', 'Centro comunitário do bairro');
