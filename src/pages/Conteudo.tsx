import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Icone } from '../components/Icone'
import { PaginaTopo } from '../components/Ui'
import { conselho, emergencias } from '../data/conselho'
import {
  ECA_URL,
  atribuicoes,
  direitos,
  faq,
  medidasProtecao,
  medidasSocioeducativas,
  naoFaz,
  passosAcionar,
  quandoAcionar,
  quiz,
} from '../data/conteudo'
import { useTitulo } from '../lib/hooks'

// ============================================================ O Conselho
export function OConselho() {
  useTitulo('O Conselho Tutelar')
  return (
    <>
      <PaginaTopo sobretitulo="Quem somos" titulo="O que é o Conselho Tutelar">
        Órgão permanente e autônomo, não jurisdicional, encarregado pela sociedade de zelar pelo cumprimento dos direitos da
        criança e do adolescente (art. 131 do ECA).
      </PaginaTopo>

      <section className="secao">
        <div className="container duas-colunas">
          <div>
            <h2>Como funciona</h2>
            <p>
              Todo município brasileiro deve ter pelo menos um Conselho Tutelar, formado por <strong>5 conselheiros</strong>{' '}
              escolhidos pela própria comunidade, para um mandato de <strong>4 anos</strong> (art. 132).
            </p>
            <p>
              O Conselho é a porta de entrada da rede de proteção: recebe as comunicações de violação de direitos, verifica cada
              situação e aciona os serviços de saúde, educação e assistência social, o Ministério Público e a Justiça quando
              necessário.
            </p>
            <p>
              A escolha dos conselheiros é unificada em todo o Brasil e acontece no primeiro domingo de outubro do ano seguinte
              à eleição presidencial. <strong>Qualquer eleitor do município pode votar.</strong>
            </p>
          </div>
          <div className="cartao">
            <span className="cartao__icone">
              <Icone nome="local" />
            </span>
            <h3>{conselho.nome}</h3>
            <div className="meta" style={{ flexDirection: 'column' }}>
              <span>
                <Icone nome="local" tamanho={16} /> {conselho.endereco} · CEP {conselho.cep}
              </span>
              <span>
                <Icone nome="relogio" tamanho={16} /> {conselho.horario}
              </span>
              <span>
                <Icone nome="telefone" tamanho={16} /> <a href={`tel:${conselho.telefoneLink}`}>{conselho.telefone}</a>
              </span>
              <span>
                <Icone nome="alerta" tamanho={16} /> {conselho.horarioPlantao}:{' '}
                <a href={`tel:${conselho.plantaoLink}`}>{conselho.plantao}</a>
              </span>
              <span>
                <Icone nome="email" tamanho={16} /> <a href={`mailto:${conselho.email}`}>{conselho.email}</a>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="secao secao--clara" aria-labelledby="atribuicoes">
        <div className="container">
          <div className="secao__topo">
            <span className="sobretitulo">Art. 136 do ECA</span>
            <h2 id="atribuicoes">O que o Conselho Tutelar faz</h2>
          </div>
          <ul className="lista-check grade grade--2">
            {atribuicoes.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="secao" aria-labelledby="nao-faz">
        <div className="container">
          <div className="secao__topo">
            <span className="sobretitulo">Mitos comuns</span>
            <h2 id="nao-faz">O que o Conselho Tutelar não é</h2>
          </div>
          <div className="grade grade--4">
            {naoFaz.map((n) => (
              <div key={n.titulo} className="cartao">
                <span className="cartao__icone cartao__icone--terracota">
                  <Icone nome="fechar" />
                </span>
                <h3>{n.titulo}</h3>
                <p>{n.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

// ============================================================ ECA
export function Direitos() {
  useTitulo('Direitos (ECA)')
  return (
    <>
      <PaginaTopo sobretitulo="Lei nº 8.069/1990" titulo="Estatuto da Criança e do Adolescente">
        Desde 1990, o ECA garante que crianças e adolescentes são sujeitos de direitos, com prioridade absoluta. Criança é quem
        tem até 12 anos incompletos; adolescente, de 12 a 18 anos.
      </PaginaTopo>

      <section className="secao">
        <div className="container">
          <div className="secao__topo">
            <span className="sobretitulo">Proteção integral</span>
            <h2>Direitos fundamentais</h2>
            <p>
              É dever da família, da comunidade, da sociedade em geral e do poder público assegurar esses direitos com absoluta
              prioridade (art. 4º).
            </p>
          </div>
          <div className="grade grade--3">
            {direitos.map((d) => (
              <article key={d.titulo} className="cartao">
                <span className="etiqueta etiqueta--ambar">{d.artigos}</span>
                <h3>{d.titulo}</h3>
                <p>{d.texto}</p>
              </article>
            ))}
            <article className="cartao" style={{ background: 'var(--verde-800)', color: '#fff', borderColor: 'var(--verde-800)' }}>
              <span className="cartao__icone">
                <Icone nome="balanca" />
              </span>
              <h3 style={{ color: '#fff' }}>Nenhuma forma de violência</h3>
              <p style={{ color: '#cfe3dd' }}>
                Nenhuma criança ou adolescente será objeto de negligência, discriminação, exploração, violência, crueldade e
                opressão (art. 5º).
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="secao secao--clara">
        <div className="container duas-colunas">
          <div>
            <span className="sobretitulo">Art. 101</span>
            <h2>Medidas de proteção</h2>
            <p className="texto-pequeno">
              Aplicadas quando direitos são ameaçados ou violados — por ação ou omissão da sociedade ou do Estado, por falta ou
              abuso dos pais ou responsáveis, ou em razão da conduta da própria criança ou adolescente (art. 98).
            </p>
            <ul className="lista-check">
              {medidasProtecao.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
          <div>
            <span className="sobretitulo">Art. 112</span>
            <h2>Medidas socioeducativas</h2>
            <p className="texto-pequeno">
              Aplicadas pela Justiça ao adolescente autor de ato infracional, considerando sua capacidade de cumpri-las, as
              circunstâncias e a gravidade da infração. Têm caráter pedagógico.
            </p>
            <div className="acordeao">
              {medidasSocioeducativas.map((m) => (
                <details key={m.nome}>
                  <summary>{m.nome}</summary>
                  <div>{m.texto}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="secao">
        <div className="container">
          <div className="chamada">
            <div>
              <h2>Leia a lei completa</h2>
              <p>O texto integral e atualizado do ECA está disponível no portal da Presidência da República.</p>
            </div>
            <a className="botao botao--primario" href={ECA_URL} target="_blank" rel="noreferrer">
              Abrir o ECA <Icone nome="seta" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

// ============================================================ Pedir ajuda
export function PedirAjuda() {
  useTitulo('Como pedir ajuda')
  return (
    <>
      <PaginaTopo sobretitulo="Pedir ajuda" titulo="Como acionar o Conselho Tutelar">
        Se uma criança ou adolescente está em perigo, não espere. Toda suspeita deve ser comunicada — você não precisa ter
        provas.
      </PaginaTopo>

      <section className="secao">
        <div className="container">
          <div className="alerta alerta--erro" style={{ marginBottom: '1.5rem' }}>
            <Icone nome="alerta" />
            <p>
              <strong>Risco imediato à vida ou violência acontecendo agora? Ligue 190.</strong> Este site não recebe denúncias:
              use os canais abaixo, que atendem na hora.
            </p>
          </div>
          <div className="emergencia-grade">
            <a className="emergencia-cartao emergencia-cartao--principal" href={`tel:${conselho.plantaoLink}`}>
              <span className="emergencia-cartao__nome">Conselho Tutelar — plantão</span>
              <span className="emergencia-cartao__numero">{conselho.plantao}</span>
              <span className="emergencia-cartao__desc">{conselho.horarioPlantao}</span>
            </a>
            {emergencias.map((e) => (
              <a key={e.numero} className="emergencia-cartao" href={e.link}>
                <span className="emergencia-cartao__nome">{e.nome}</span>
                <span className="emergencia-cartao__numero">{e.numero}</span>
                <span className="emergencia-cartao__desc">{e.descricao}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="secao secao--clara">
        <div className="container">
          <div className="secao__topo">
            <span className="sobretitulo">Passo a passo</span>
            <h2>O que fazer</h2>
          </div>
          <ol className="passos">
            {passosAcionar.map((p) => (
              <li key={p.titulo}>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="secao">
        <div className="container duas-colunas">
          <div>
            <span className="sobretitulo">Sinais de alerta</span>
            <h2>Quando procurar o Conselho</h2>
            <ul className="lista-check lista-alerta">
              {quandoAcionar.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </div>
          <div className="grade">
            <div className="cartao">
              <span className="cartao__icone cartao__icone--ambar">
                <Icone nome="escudo" />
              </span>
              <h3>Seu sigilo é protegido</h3>
              <p>
                O Conselho mantém sigilo sobre quem comunica. Se preferir não se identificar de forma alguma, use o Disque 100,
                que aceita denúncias anônimas.
              </p>
            </div>
            <div className="cartao">
              <span className="cartao__icone">
                <Icone nome="pessoas" />
              </span>
              <h3>É criança ou adolescente?</h3>
              <p>
                Você também pode pedir ajuda. Procure um adulto de confiança, um professor ou vá direto ao Conselho Tutelar.
                Ninguém pode te castigar por pedir proteção.
              </p>
            </div>
            <div className="cartao">
              <span className="cartao__icone cartao__icone--terracota">
                <Icone nome="livro" />
              </span>
              <h3>Profissional da educação ou saúde?</h3>
              <p>
                A comunicação de suspeita de maus-tratos é obrigatória para médicos, professores e responsáveis por escolas e
                unidades de saúde (art. 245).
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

// ============================================================ Dúvidas + quiz
function Quiz() {
  const [indice, setIndice] = useState(0)
  const [escolha, setEscolha] = useState<number | null>(null)
  const [acertos, setAcertos] = useState(0)
  const fim = indice >= quiz.length
  const q = quiz[indice]

  function responder(i: number) {
    if (escolha !== null) return
    setEscolha(i)
    if (i === q.correta) setAcertos((a) => a + 1)
  }

  function proxima() {
    setEscolha(null)
    setIndice((i) => i + 1)
  }

  if (fim)
    return (
      <div className="quiz centro" role="status">
        <h3>
          Você acertou {acertos} de {quiz.length}!
        </h3>
        <p>
          {acertos === quiz.length
            ? 'Excelente! Compartilhe o que aprendeu com sua família e amigos.'
            : 'Cada resposta é uma chance de aprender. Que tal ler a página sobre o ECA e tentar de novo?'}
        </p>
        <button
          className="botao botao--primario"
          onClick={() => {
            setIndice(0)
            setAcertos(0)
          }}
        >
          Jogar novamente
        </button>
      </div>
    )

  return (
    <div className="quiz">
      <span className="quiz__progresso">
        Pergunta {indice + 1} de {quiz.length}
      </span>
      <h3 style={{ marginTop: '0.5rem' }}>{q.pergunta}</h3>
      <div className="quiz__opcoes" role="group" aria-label="Opções de resposta">
        {q.opcoes.map((op, i) => {
          let classe = 'quiz__opcao'
          if (escolha !== null && i === q.correta) classe += ' quiz__opcao--certa'
          else if (escolha === i) classe += ' quiz__opcao--errada'
          return (
            <button key={op} className={classe} onClick={() => responder(i)} disabled={escolha !== null}>
              {op}
            </button>
          )
        })}
      </div>
      {escolha !== null && (
        <div aria-live="polite">
          <div className={`alerta ${escolha === q.correta ? 'alerta--sucesso' : 'alerta--aviso'}`}>
            <p>
              <strong>{escolha === q.correta ? 'Correto! ' : 'Não foi dessa vez. '}</strong>
              {q.explicacao}
            </p>
          </div>
          <button className="botao botao--primario mt-2" onClick={proxima} autoFocus>
            {indice + 1 < quiz.length ? 'Próxima pergunta' : 'Ver resultado'}
          </button>
        </div>
      )}
    </div>
  )
}

export function Duvidas() {
  useTitulo('Dúvidas frequentes')
  return (
    <>
      <PaginaTopo sobretitulo="Dúvidas" titulo="Perguntas frequentes">
        Respostas diretas para as dúvidas mais comuns sobre o Conselho Tutelar e o ECA.
      </PaginaTopo>
      <section className="secao">
        <div className="container duas-colunas">
          <div className="acordeao">
            {faq.map((f) => (
              <details key={f.pergunta}>
                <summary>{f.pergunta}</summary>
                <div>{f.resposta}</div>
              </details>
            ))}
          </div>
          <div>
            <span className="sobretitulo">Teste seus conhecimentos</span>
            <h2>Quiz do ECA</h2>
            <Quiz />
          </div>
        </div>
      </section>
    </>
  )
}

// ============================================================ Privacidade
export function Privacidade() {
  useTitulo('Privacidade')
  return (
    <>
      <PaginaTopo sobretitulo="LGPD · Lei 13.709/2018" titulo="Política de privacidade" />
      <section className="secao">
        <div className="container prosa">
          <h2>Quais dados coletamos</h2>
          <p>
            Apenas os dados que você informa ao se inscrever em uma campanha (nome, e-mail, telefone opcional, forma de
            participação e mensagem) ou ao registrar uma doação (nome, contato, quantidade e observação).
          </p>
          <p>
            <strong>Não coletamos dados de crianças e adolescentes</strong> nem recebemos relatos de casos por este site. Para
            comunicar uma situação de risco, use os canais oficiais da página <Link to="/pedir-ajuda">Pedir ajuda</Link>.
          </p>
          <h2>Para que usamos</h2>
          <p>
            Exclusivamente para organizar a ação em que você se inscreveu ou combinar a entrega da sua doação. Seus dados não
            são vendidos, compartilhados com terceiros nem exibidos publicamente — o site mostra apenas totais.
          </p>
          <h2>Quem tem acesso</h2>
          <p>Somente a equipe do {conselho.nome} autorizada a administrar o site, com acesso protegido por login.</p>
          <h2>Seus direitos</h2>
          <p>
            Você pode pedir a qualquer momento a consulta, correção ou exclusão dos seus dados pelo e-mail{' '}
            <a href={`mailto:${conselho.email}`}>{conselho.email}</a>.
          </p>
        </div>
      </section>
    </>
  )
}

export function NaoEncontrada() {
  useTitulo('Página não encontrada')
  return (
    <section className="secao">
      <div className="container centro">
        <h1>Página não encontrada</h1>
        <p>O endereço pode ter mudado. Use o menu ou volte para o início.</p>
        <Link to="/" className="botao botao--primario">
          Voltar ao início
        </Link>
      </div>
    </section>
  )
}
