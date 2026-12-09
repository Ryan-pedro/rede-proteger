import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { conselho } from '../data/conselho'
import { Icone } from './Icone'

const links = [
  { para: '/conselho', texto: 'O Conselho' },
  { para: '/eca', texto: 'Direitos (ECA)' },
  { para: '/campanhas', texto: 'Campanhas' },
  { para: '/doacoes', texto: 'Doações' },
  { para: '/agenda', texto: 'Agenda' },
  { para: '/duvidas', texto: 'Dúvidas' },
]

export function Marca() {
  return (
    <svg className="marca__icone" viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="18" fill="var(--verde-800)" />
      <path
        d="M32 50s-16-9.6-16-21.3C16 22.7 20.4 18 26 18c2.9 0 4.8 1.3 6 3 1.2-1.7 3.1-3 6-3 5.6 0 10 4.7 10 10.7C48 40.4 32 50 32 50z"
        fill="var(--ambar-500)"
      />
      <circle cx="32" cy="31" r="5" fill="var(--verde-800)" />
    </svg>
  )
}

function saidaRapida() {
  // Substitui a entrada do histórico para dificultar o retorno com o botão "voltar".
  window.location.replace('https://www.google.com/search?q=previs%C3%A3o+do+tempo')
}

function BarraEmergencia() {
  const [fonte, setFonte] = useState(() => Number(localStorage.getItem('rp-fonte') ?? 0))
  const [contraste, setContraste] = useState(() => localStorage.getItem('rp-contraste') === 'alto')

  useEffect(() => {
    document.documentElement.dataset.fonte = String(fonte)
    localStorage.setItem('rp-fonte', String(fonte))
  }, [fonte])

  useEffect(() => {
    if (contraste) document.documentElement.dataset.contraste = 'alto'
    else delete document.documentElement.dataset.contraste
    localStorage.setItem('rp-contraste', contraste ? 'alto' : 'normal')
  }, [contraste])

  return (
    <div className="barra-emergencia">
      <div className="container">
        <div className="barra-emergencia__numeros">
          <span className="barra-emergencia__rotulo">Precisa de ajuda agora?</span>
          <a href={`tel:${conselho.plantaoLink}`}>Conselho Tutelar {conselho.plantao}</a>
          <a href="tel:100">Disque 100</a>
          <a href="tel:190">Polícia 190</a>
        </div>
        <div className="barra-emergencia__ferramentas">
          <button className="ferramenta" onClick={() => setFonte((f) => Math.max(0, f - 1))} aria-label="Diminuir fonte">
            A−
          </button>
          <button className="ferramenta" onClick={() => setFonte((f) => Math.min(2, f + 1))} aria-label="Aumentar fonte">
            A+
          </button>
          <button className="ferramenta" onClick={() => setContraste((c) => !c)} aria-pressed={contraste}>
            Contraste
          </button>
          <button
            className="ferramenta ferramenta--saida"
            onClick={saidaRapida}
            title="Sai deste site imediatamente e abre uma página neutra"
          >
            Saída rápida ✕
          </button>
        </div>
      </div>
    </div>
  )
}

function Cabecalho() {
  const [aberto, setAberto] = useState(false)
  const local = useLocation()
  useEffect(() => setAberto(false), [local.pathname])

  return (
    <header className="cabecalho">
      <div className="container">
        <Link to="/" className="marca" aria-label="Rede Proteger — página inicial">
          <Marca />
          <span>
            <span className="marca__nome">Rede Proteger</span>
            <span className="marca__sub">{conselho.nome}</span>
          </span>
        </Link>
        <button
          className="menu-botao"
          aria-expanded={aberto}
          aria-controls="menu-principal"
          onClick={() => setAberto((a) => !a)}
        >
          <Icone nome={aberto ? 'fechar' : 'menu'} /> Menu
        </button>
        <nav id="menu-principal" className={`menu${aberto ? ' aberto' : ''}`} aria-label="Menu principal">
          <ul>
            {links.map((l) => (
              <li key={l.para}>
                <NavLink to={l.para} className={({ isActive }) => (isActive ? 'ativo' : undefined)}>
                  {l.texto}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink to="/pedir-ajuda" className={({ isActive }) => `menu__ajuda${isActive ? ' ativo' : ''}`}>
                Pedir ajuda
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

function Rodape() {
  return (
    <footer className="rodape">
      <div className="container">
        <div className="rodape__grade">
          <div>
            <Link to="/" className="marca" style={{ color: '#fff', marginBottom: '1rem' }}>
              <Marca />
              <span className="marca__nome">Rede Proteger</span>
            </Link>
            <p>
              Solução colaborativa de divulgação do {conselho.nome} e do Estatuto da Criança e do Adolescente. Proteger é
              dever de todos (art. 4º do ECA).
            </p>
          </div>
          <div>
            <h2>Atendimento</h2>
            <ul>
              <li>{conselho.endereco}</li>
              <li>{conselho.horario}</li>
              <li>
                <a href={`tel:${conselho.telefoneLink}`}>{conselho.telefone}</a>
              </li>
              <li>
                Plantão: <a href={`tel:${conselho.plantaoLink}`}>{conselho.plantao}</a>
              </li>
            </ul>
          </div>
          <div>
            <h2>Participe</h2>
            <ul>
              <li><Link to="/campanhas">Campanhas</Link></li>
              <li><Link to="/doacoes">Mural de doações</Link></li>
              <li><Link to="/agenda">Agenda</Link></li>
              <li><Link to="/duvidas">Teste seus conhecimentos</Link></li>
            </ul>
          </div>
          <div>
            <h2>Informações</h2>
            <ul>
              <li><Link to="/pedir-ajuda">Como pedir ajuda</Link></li>
              <li><Link to="/privacidade">Privacidade (LGPD)</Link></li>
              <li><a href="https://www.planalto.gov.br/ccivil_03/leis/l8069compilado.htm" target="_blank" rel="noreferrer">Texto do ECA ↗</a></li>
              <li><Link to="/admin">Área do Conselho</Link></li>
            </ul>
          </div>
        </div>
        <div className="rodape__base">
          <span>Projeto de extensão · Análise e Desenvolvimento de Sistemas · ODS 16</span>
          <span>Em caso de emergência, ligue 190.</span>
        </div>
      </div>
    </footer>
  )
}

export function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <a href="#conteudo" className="pular">
        Pular para o conteúdo
      </a>
      <BarraEmergencia />
      <Cabecalho />
      <main id="conteudo" tabIndex={-1}>
        <Outlet />
      </main>
      <Rodape />
    </>
  )
}
