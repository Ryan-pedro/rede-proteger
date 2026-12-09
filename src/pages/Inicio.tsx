import { Link } from 'react-router-dom'
import { Icone, type NomeIcone } from '../components/Icone'
import { Carregando } from '../components/Ui'
import { conselho } from '../data/conselho'
import { datasImportantes } from '../data/conteudo'
import { listarCampanhas, listarEventos, listarNecessidades, totaisAdesoes, totaisDoacoes } from '../lib/api'
import { formatarHora, partesData, periodo } from '../lib/formato'
import { useCarregar, useTitulo } from '../lib/hooks'
import { rotulos } from '../lib/types'

const atalhos: { para: string; icone: NomeIcone; cor?: string; titulo: string; texto: string }[] = [
  { para: '/pedir-ajuda', icone: 'telefone', cor: 'terracota', titulo: 'Pedir ajuda', texto: 'Quando e como acionar o Conselho Tutelar, com ou sem se identificar.' },
  { para: '/eca', icone: 'livro', titulo: 'Conhecer o ECA', texto: 'Os direitos de crianças e adolescentes explicados de um jeito simples.' },
  { para: '/campanhas', icone: 'megafone', cor: 'ambar', titulo: 'Participar de campanhas', texto: 'Seja voluntário(a) em ações de prevenção e conscientização.' },
  { para: '/doacoes', icone: 'presente', cor: 'ambar', titulo: 'Doar', texto: 'Alimentos, higiene, roupas e material escolar para famílias acompanhadas.' },
]

function Ilustracao() {
  return (
    <svg viewBox="0 0 400 380" role="img" aria-label="Ilustração: mãos adultas protegendo uma criança, com corações ao redor">
      <circle cx="200" cy="190" r="170" fill="var(--verde-100)" />
      <circle cx="200" cy="190" r="120" fill="var(--ambar-100)" />
      <path d="M70 250c30-30 70-36 96-14l34 30 34-30c26-22 66-16 96 14l-40 70H110z" fill="var(--verde-800)" />
      <circle cx="200" cy="150" r="38" fill="var(--ambar-500)" />
      <path d="M152 262c0-34 22-62 48-62s48 28 48 62z" fill="var(--ambar-500)" />
      <circle cx="187" cy="148" r="4" fill="var(--verde-900)" />
      <circle cx="213" cy="148" r="4" fill="var(--verde-900)" />
      <path d="M188 164c7 6 17 6 24 0" stroke="var(--verde-900)" strokeWidth="4" fill="none" strokeLinecap="round" />
      {[
        [78, 110, 1],
        [318, 90, 1.3],
        [330, 210, 0.8],
        [60, 200, 0.7],
      ].map(([x, y, s], i) => (
        <path
          key={i}
          transform={`translate(${x} ${y}) scale(${s})`}
          d="M0 14S-14 5.6-14-4.6A7.6 7.6 0 010-8.8a7.6 7.6 0 0114 4.2C14 5.6 0 14 0 14z"
          fill="var(--terracota-600)"
          opacity="0.85"
        />
      ))}
    </svg>
  )
}

export default function Inicio() {
  useTitulo('Início')
  const { dados, carregando } = useCarregar(async () => {
    const [campanhas, adesoes, necessidades, doacoes, eventos] = await Promise.all([
      listarCampanhas(),
      totaisAdesoes(),
      listarNecessidades(),
      totaisDoacoes(),
      listarEventos(),
    ])
    const urgentes = necessidades.filter((n) => n.urgencia === 'alta')
    return {
      campanhas,
      eventos,
      urgentes,
      totalAdesoes: Object.values(adesoes).reduce((a, b) => a + b, 0),
      totalRecebido: Object.values(doacoes).reduce((a, b) => a + b.recebido, 0),
    }
  })

  return (
    <>
      <section className="heroi">
        <div className="container heroi__grade">
          <div>
            <span className="sobretitulo">{conselho.nome}</span>
            <h1>
              Proteger crianças e adolescentes é <em>tarefa de todos nós</em>.
            </h1>
            <p className="heroi__texto">
              Conheça os direitos garantidos pelo ECA, saiba quando procurar o Conselho Tutelar e participe das ações da sua
              comunidade.
            </p>
            <div className="heroi__acoes">
              <Link to="/pedir-ajuda" className="botao botao--primario">
                <Icone nome="telefone" /> Como pedir ajuda
              </Link>
              <Link to="/campanhas" className="botao botao--contorno">
                Quero participar <Icone nome="seta" />
              </Link>
            </div>
          </div>
          <div className="heroi__ilustracao">
            <Ilustracao />
          </div>
        </div>
      </section>

      <section className="secao secao--clara" aria-labelledby="atalhos-titulo">
        <div className="container">
          <div className="secao__topo">
            <span className="sobretitulo">Por onde começar</span>
            <h2 id="atalhos-titulo">O que você precisa hoje?</h2>
          </div>
          <div className="grade grade--4">
            {atalhos.map((a) => (
              <Link key={a.para} to={a.para} className="cartao cartao--atalho">
                <span className={`cartao__icone${a.cor ? ` cartao__icone--${a.cor}` : ''}`}>
                  <Icone nome={a.icone} />
                </span>
                <h3>{a.titulo}</h3>
                <p>{a.texto}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="secao secao--verde" aria-labelledby="numeros-titulo">
        <div className="container">
          <div className="secao__topo">
            <span className="sobretitulo">A rede em números</span>
            <h2 id="numeros-titulo">Cada pessoa que participa fortalece a proteção</h2>
          </div>
          {carregando || !dados ? (
            <Carregando />
          ) : (
            <div className="numeros">
              <div>
                <div className="numero__valor">{dados.campanhas.length}</div>
                <div className="numero__rotulo">campanhas abertas</div>
              </div>
              <div>
                <div className="numero__valor">{dados.totalAdesoes}</div>
                <div className="numero__rotulo">pessoas inscritas em ações</div>
              </div>
              <div>
                <div className="numero__valor">{dados.totalRecebido}</div>
                <div className="numero__rotulo">itens doados e entregues</div>
              </div>
              <div>
                <div className="numero__valor">{dados.eventos.length}</div>
                <div className="numero__rotulo">eventos na agenda</div>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="secao" aria-labelledby="destaques-titulo">
        <div className="container">
          <div className="secao__topo">
            <span className="sobretitulo">Acontecendo agora</span>
            <h2 id="destaques-titulo">Campanhas e próximos eventos</h2>
          </div>
          {carregando || !dados ? (
            <Carregando />
          ) : (
            <div className="duas-colunas">
              <div className="grade">
                {dados.campanhas.slice(0, 3).map((c) => (
                  <article key={c.id} className="cartao">
                    <div className="etiquetas">
                      <span className="etiqueta">{rotulos.categoriaCampanha[c.categoria]}</span>
                    </div>
                    <h3>{c.titulo}</h3>
                    <p>{c.resumo}</p>
                    <div className="meta">
                      <span>
                        <Icone nome="calendario" tamanho={16} /> {periodo(c.data_inicio, c.data_fim)}
                      </span>
                    </div>
                  </article>
                ))}
                <Link to="/campanhas" className="botao botao--contorno">
                  Ver todas as campanhas <Icone nome="seta" />
                </Link>
              </div>
              <div className="grade">
                {dados.urgentes.length > 0 && (
                  <div className="alerta alerta--aviso">
                    <Icone nome="alerta" />
                    <div>
                      <p>
                        <strong>Doações urgentes:</strong> {dados.urgentes.map((n) => n.item).join(', ')}.
                      </p>
                      <Link to="/doacoes">Ver o mural de doações →</Link>
                    </div>
                  </div>
                )}
                {dados.eventos.slice(0, 3).map((e) => (
                  <article key={e.id} className="evento">
                    <div className="evento__data">
                      <div className="evento__dia">{partesData(e.inicio).dia}</div>
                      <div className="evento__mes">{partesData(e.inicio).mes}</div>
                    </div>
                    <div>
                      <span className="etiqueta etiqueta--cinza">{rotulos.publicoEvento[e.publico]}</span>
                      <h3 style={{ marginTop: '0.4rem' }}>{e.titulo}</h3>
                      <div className="meta">
                        <span>
                          <Icone nome="relogio" tamanho={16} /> {formatarHora(e.inicio)}
                        </span>
                        <span>
                          <Icone nome="local" tamanho={16} /> {e.local}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
                <Link to="/agenda" className="botao botao--contorno">
                  Ver agenda completa <Icone nome="seta" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="secao secao--clara" aria-labelledby="datas-titulo">
        <div className="container">
          <div className="secao__topo">
            <span className="sobretitulo">Calendário de mobilização</span>
            <h2 id="datas-titulo">Datas para lembrar</h2>
          </div>
          <div className="grade grade--4">
            {datasImportantes.map((d) => (
              <div key={d.data} className="cartao">
                <span className="etiqueta etiqueta--ambar">{d.data}</span>
                <p>{d.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="secao">
        <div className="container">
          <div className="chamada">
            <div>
              <h2>Suspeitou? Comunique.</h2>
              <p>Não é preciso ter certeza nem provas. A denúncia pode ser anônima pelo Disque 100.</p>
            </div>
            <Link to="/pedir-ajuda" className="botao botao--primario">
              Saiba como agir
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
