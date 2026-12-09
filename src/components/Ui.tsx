import { useEffect, useRef, type ReactNode } from 'react'
import { Icone } from './Icone'

export function Carregando({ texto = 'Carregando…' }: { texto?: string }) {
  return (
    <div className="carregando" role="status">
      {texto}
    </div>
  )
}

export function Erro({ mensagem, tentarNovamente }: { mensagem: string; tentarNovamente?: () => void }) {
  return (
    <div className="alerta alerta--erro" role="alert">
      <Icone nome="alerta" />
      <div>
        <p>{mensagem}</p>
        {tentarNovamente && (
          <button className="botao botao--fantasma botao--pequeno" onClick={tentarNovamente}>
            Tentar novamente
          </button>
        )}
      </div>
    </div>
  )
}

export function Vazio({ children }: { children: ReactNode }) {
  return <div className="vazio">{children}</div>
}

export function PaginaTopo({ sobretitulo, titulo, children }: { sobretitulo: string; titulo: string; children?: ReactNode }) {
  return (
    <header className="pagina-topo">
      <div className="container">
        <span className="sobretitulo">{sobretitulo}</span>
        <h1>{titulo}</h1>
        {children && <p>{children}</p>}
      </div>
    </header>
  )
}

/** Modal acessível baseado em <dialog>: foco preso, fecha com Esc e clique fora. */
export function Modal({
  aberto,
  aoFechar,
  titulo,
  children,
}: {
  aberto: boolean
  aoFechar: () => void
  titulo: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (aberto && !d.open) d.showModal()
    if (!aberto && d.open) d.close()
  }, [aberto])

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="modal-titulo"
      onClose={aoFechar}
      onClick={(e) => {
        if (e.target === ref.current) aoFechar()
      }}
    >
      {aberto && (
        <>
          <div className="modal__topo">
            <h2 id="modal-titulo">{titulo}</h2>
            <button className="modal__fechar" onClick={aoFechar} aria-label="Fechar">
              ×
            </button>
          </div>
          <div className="modal__corpo">{children}</div>
        </>
      )}
    </dialog>
  )
}

export function Progresso({
  meta,
  recebido,
  prometido,
  unidade,
}: {
  meta: number
  recebido: number
  prometido: number
  unidade: string
}) {
  const pctRec = Math.min(100, (recebido / meta) * 100)
  const pctProm = Math.min(100 - pctRec, (prometido / meta) * 100)
  const falta = Math.max(0, meta - recebido - prometido)
  return (
    <div className="progresso">
      <div
        className="progresso__barra"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={meta}
        aria-valuenow={recebido}
        aria-valuetext={`${recebido} de ${meta} ${unidade} recebidos, ${prometido} prometidos`}
      >
        <div className="progresso__recebido" style={{ width: `${pctRec}%` }} />
        <div className="progresso__prometido" style={{ width: `${pctProm}%` }} />
      </div>
      <div className="progresso__legenda">
        <span>
          <span className="ponto" style={{ background: 'var(--verde-700)' }} />
          <strong>{recebido}</strong> recebidos · <span className="ponto" style={{ background: 'var(--ambar-500)' }} />
          {prometido} prometidos
        </span>
        <span>{falta > 0 ? `Faltam ${falta} ${unidade}` : 'Meta alcançada!'}</span>
      </div>
    </div>
  )
}
