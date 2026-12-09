# Rede Proteger — Especificação de Requisitos

Projeto de Extensão · Análise e Desenvolvimento de Sistemas (UNIASSELVI)
Atividade: *Desenvolvimento de sites ou aplicativos sobre Conselho Tutelar*
ODS 16 — Paz, justiça e instituições eficazes

> Versão 1.0 (rascunho técnico). Este documento corresponde à **Etapa 3 — Especificação de
> Requisitos**. Os requisitos marcados com **[validar]** devem ser confirmados nos encontros
> presenciais com os conselheiros tutelares (etapas 8 e 9 do cronograma) e ajustados conforme
> o que for levantado nas entrevistas e questionários.

---

## 1. Visão geral

**Problema.** Grande parte da população — inclusive pais, professores e profissionais da rede —
conhece pouco o Estatuto da Criança e do Adolescente (ECA) e não sabe quando nem como acionar o
Conselho Tutelar. Ao mesmo tempo, as ações sociais promovidas ou apoiadas pelo Conselho
(campanhas, palestras, arrecadações) têm baixa adesão por falta de um canal único de divulgação.

**Solução.** Um site responsivo e colaborativo, chamado **Rede Proteger**, que:

1. informa, em linguagem simples, o que é o Conselho Tutelar, o que diz o ECA e como pedir ajuda;
2. divulga campanhas e permite que a comunidade **adira** a elas (voluntário, participante, parceiro);
3. mantém um **mural de doações** (alimentos, higiene, vestuário, material escolar) com metas e progresso;
4. publica uma **agenda** de eventos e capacitações;
5. oferece um **painel administrativo** para a equipe do Conselho gerenciar todo esse conteúdo.

**O que o sistema NÃO é.** O site **não recebe denúncias** de casos individuais. Situações de
violação de direitos são encaminhadas aos canais oficiais (Conselho Tutelar presencial ou por
telefone, Disque 100, Polícia 190). Essa decisão protege dados sensíveis de crianças e
adolescentes e evita que um pedido urgente fique esperando em um formulário.

## 2. Partes interessadas e perfis de usuário

| Perfil | Descrição | Principais objetivos |
|---|---|---|
| Visitante (público em geral) | Pais, responsáveis, jovens, vizinhos | Entender direitos, saber como pedir ajuda |
| Colaborador | Pessoa que adere a campanhas ou doa | Encontrar ações, inscrever-se, doar |
| Profissional da rede | Professores, saúde, assistência social | Conhecer o dever de comunicar, capacitações |
| Administrador | Conselheiro(a) tutelar / equipe | Publicar campanhas, necessidades, eventos; ver inscrições |

## 3. Requisitos funcionais

| ID | Requisito | Perfil | Prioridade |
|---|---|---|---|
| RF01 | Exibir página inicial com acesso rápido a "Pedir ajuda", campanhas, doações e agenda | Visitante | Alta |
| RF02 | Exibir os canais de emergência (Conselho, Disque 100, 190) em todas as páginas | Visitante | Alta |
| RF03 | Apresentar o Conselho Tutelar: o que é, composição, atribuições, o que **não** faz, endereço e horário | Visitante | Alta |
| RF04 | Apresentar os direitos fundamentais do ECA, medidas de proteção e medidas socioeducativas, com referência aos artigos | Visitante | Alta |
| RF05 | Orientar, passo a passo, quando e como acionar o Conselho Tutelar | Visitante | Alta |
| RF06 | Listar campanhas ativas, com filtro por categoria | Visitante | Alta |
| RF07 | Permitir adesão a uma campanha (nome, e-mail, telefone opcional, tipo de adesão, mensagem, consentimento LGPD) | Colaborador | Alta |
| RF08 | Exibir número de adesões e vagas restantes por campanha, sem expor dados pessoais | Visitante | Média |
| RF09 | Listar necessidades de doação com categoria, urgência, meta, progresso e ponto de entrega | Visitante | Alta |
| RF10 | Permitir registrar uma promessa de doação (nome, contato, quantidade, observação, consentimento) | Colaborador | Alta |
| RF11 | Listar eventos futuros por data, com filtro por público-alvo | Visitante | Média |
| RF12 | Exibir perguntas frequentes e mitos/verdades sobre o Conselho Tutelar | Visitante | Média |
| RF13 | Oferecer quiz educativo sobre o ECA com correção e explicação | Visitante | Baixa |
| RF14 | Autenticar administradores (e-mail e senha) | Administrador | Alta |
| RF15 | Cadastrar, editar, ativar/desativar e excluir campanhas | Administrador | Alta |
| RF16 | Visualizar e exportar (CSV) as adesões de cada campanha | Administrador | Alta |
| RF17 | Cadastrar, editar, ativar/desativar e excluir necessidades de doação | Administrador | Alta |
| RF18 | Visualizar doações prometidas e marcá-las como recebidas ou canceladas | Administrador | Alta |
| RF19 | Cadastrar, editar e excluir eventos da agenda | Administrador | Média |
| RF20 | Funcionar em **modo demonstração** (dados no navegador) quando o banco não estiver configurado | Todos | Média |

## 4. Requisitos não funcionais

| ID | Categoria | Requisito |
|---|---|---|
| RNF01 | Usabilidade | Linguagem simples, frases curtas, sem jargão jurídico sem explicação (heurísticas 2 e 4 de Nielsen) |
| RNF02 | Acessibilidade | Seguir WCAG 2.1 nível AA: contraste mínimo 4.5:1, navegação por teclado, foco visível, `alt`/rótulos, link "pular para o conteúdo" |
| RNF03 | Acessibilidade | Controles para aumentar/diminuir fonte e alto contraste |
| RNF04 | Responsividade | Layout utilizável de 320 px (celular) a 1440 px (desktop) |
| RNF05 | Desempenho | Página inicial carregada em menos de 3 s em 4G; bundle JS inicial < 250 kB gzip |
| RNF06 | Segurança | Políticas RLS no banco: público só lê conteúdo ativo e só insere adesões/doações; dados pessoais visíveis apenas a administradores |
| RNF07 | Privacidade (LGPD) | Coleta mínima de dados, consentimento explícito, finalidade informada na página de privacidade; nenhum dado de criança/adolescente é coletado |
| RNF08 | Segurança | Botão "Saída rápida" que troca a página por um site neutro, para quem acessa em situação de risco |
| RNF09 | Manutenibilidade | Código em TypeScript, componentes React reutilizáveis, conteúdo institucional centralizado em arquivos de dados |
| RNF10 | Portabilidade | Implantação gratuita como site estático (Vercel/Netlify) + Supabase (plano gratuito) |
| RNF11 | Versionamento | Código versionado em repositório Git (GitHub) |
| RNF12 | Confiabilidade | Validação dos formulários no navegador **e** no banco (restrições `check`) |

## 5. Regras de negócio

- **RN01** — Só aparecem ao público campanhas, necessidades e eventos marcados como ativos.
- **RN02** — Uma campanha com vagas limitadas não aceita novas adesões quando as vagas acabam.
- **RN03** — O progresso de uma necessidade considera apenas doações **recebidas**; doações
  prometidas aparecem separadas.
- **RN04** — Toda adesão ou doação exige consentimento para uso dos dados de contato.
- **RN05** — Eventos com data passada saem da lista de próximos eventos automaticamente.
- **RN06** — O site não registra relatos de violência; sempre redireciona aos canais oficiais.

## 6. Modelo de dados

Arquivo: [`supabase/schema.sql`](../supabase/schema.sql)

```
campanhas 1───N adesoes          necessidades 1───N doacoes
eventos                          administradores (→ auth.users)
```

| Tabela | Campos principais |
|---|---|
| campanhas | titulo, resumo, descricao, categoria, data_inicio, data_fim, local, vagas, ativa |
| adesoes | campanha_id, nome, email, telefone, tipo, mensagem, consentimento |
| necessidades | item, categoria, meta, unidade, urgencia, ponto_entrega, ativa |
| doacoes | necessidade_id, nome, contato, quantidade, observacao, status, consentimento |
| eventos | titulo, descricao, publico, inicio, local, ativo |
| administradores | user_id |

As funções `totais_adesoes()` e `totais_doacoes()` devolvem apenas contagens, permitindo
mostrar o progresso ao público sem expor quem se inscreveu ou doou.

## 7. Mapa do site

```
/                 Início
/conselho         O Conselho Tutelar
/eca              Direitos (ECA)
/pedir-ajuda      Como acionar o Conselho
/campanhas        Campanhas + adesão
/doacoes          Mural de doações
/agenda           Agenda de eventos
/duvidas          Perguntas frequentes + quiz
/privacidade      Política de privacidade
/admin            Painel administrativo (login)
```

## 8. Rastreabilidade com as heurísticas de Nielsen

| Heurística | Onde aparece |
|---|---|
| 1. Visibilidade do status | Barras de progresso das doações, vagas restantes, mensagens de sucesso/erro nos formulários |
| 2. Correspondência com o mundo real | Linguagem cotidiana, ícones e exemplos concretos ("quando procurar o Conselho") |
| 3. Controle e liberdade | Botão "Saída rápida", fechar modais com Esc, voltar sem perder a navegação |
| 4. Consistência e padrões | Mesmo cartão, botão e cores em todas as seções |
| 5. Prevenção de erros | Validação em tempo real, campos obrigatórios marcados, vagas esgotadas bloqueiam o envio |
| 6. Reconhecer em vez de lembrar | Canais de emergência sempre visíveis; menu fixo |
| 7. Flexibilidade e eficiência | Filtros por categoria/público; atalhos da página inicial |
| 8. Estética minimalista | Uma ação principal por cartão; conteúdo jurídico resumido com link para o texto integral |
| 9. Ajudar a reconhecer e corrigir erros | Mensagens de erro em português, junto ao campo |
| 10. Ajuda e documentação | Páginas "Pedir ajuda" e "Dúvidas" |

## 9. Pendências para os encontros presenciais **[validar]**

- Endereço, telefones, horário de atendimento e plantão do Conselho parceiro.
- Quais campanhas e necessidades reais devem ser publicadas primeiro.
- Quem serão os administradores e como será a rotina de atualização do conteúdo.
- Pontos de entrega de doações autorizados.
- Termo de autorização da instituição para uso do nome e das informações.
