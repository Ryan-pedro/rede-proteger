import { useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { criarAdesao, criarDoacao } from '../lib/api'
import { emailValido } from '../lib/formato'
import { rotulos, type Campanha, type Necessidade, type TipoAdesao } from '../lib/types'
import { Erro } from './Ui'

type Erros = Record<string, string>

function Sucesso({ titulo, children, aoFechar }: { titulo: string; children: ReactNode; aoFechar: () => void }) {
  return (
    <div className="formulario" role="status">
      <div className="alerta alerta--sucesso">
        <div>
          <p>
            <strong>{titulo}</strong>
          </p>
          <p>{children}</p>
        </div>
      </div>
      <button className="botao botao--primario" onClick={aoFechar} autoFocus>
        Fechar
      </button>
    </div>
  )
}

function Consentimento({ marcado, aoMudar, erro }: { marcado: boolean; aoMudar: (v: boolean) => void; erro?: string }) {
  return (
    <div className="campo">
      <label className="consentimento">
        <input type="checkbox" checked={marcado} onChange={(e) => aoMudar(e.target.checked)} aria-invalid={!!erro} />
        <span>
          Autorizo o uso dos meus dados de contato exclusivamente para a organização desta ação, conforme a{' '}
          <Link to="/privacidade" target="_blank">
            política de privacidade
          </Link>
          . <span className="obrigatorio">*</span>
        </span>
      </label>
      {erro && <span className="campo__erro">{erro}</span>}
    </div>
  )
}

export function FormAdesao({ campanha, aoConcluir, aoFechar }: { campanha: Campanha; aoConcluir: () => void; aoFechar: () => void }) {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [tipo, setTipo] = useState<TipoAdesao>('voluntario')
  const [mensagem, setMensagem] = useState('')
  const [consentimento, setConsentimento] = useState(false)
  const [erros, setErros] = useState<Erros>({})
  const [erroEnvio, setErroEnvio] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)
  const [concluido, setConcluido] = useState(false)

  function validar(): Erros {
    const e: Erros = {}
    if (nome.trim().length < 2) e.nome = 'Informe seu nome.'
    if (!emailValido(email)) e.email = 'Informe um e-mail válido, como nome@exemplo.com.'
    if (!consentimento) e.consentimento = 'É preciso autorizar o uso dos dados para concluir a inscrição.'
    return e
  }

  async function enviar(ev: FormEvent) {
    ev.preventDefault()
    const e = validar()
    setErros(e)
    if (Object.keys(e).length) return
    setEnviando(true)
    setErroEnvio(null)
    try {
      await criarAdesao({
        campanha_id: campanha.id,
        nome: nome.trim(),
        email: email.trim(),
        telefone: telefone.trim(),
        tipo,
        mensagem: mensagem.trim(),
        consentimento,
      })
      setConcluido(true)
      aoConcluir()
    } catch (err) {
      setErroEnvio(err instanceof Error ? err.message : 'Não foi possível enviar.')
    } finally {
      setEnviando(false)
    }
  }

  if (concluido)
    return (
      <Sucesso titulo="Inscrição recebida!" aoFechar={aoFechar}>
        Obrigado por apoiar a campanha “{campanha.titulo}”. A equipe do Conselho vai entrar em contato pelo e-mail informado
        com os próximos passos.
      </Sucesso>
    )

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      <p className="texto-pequeno">
        Campos com <span className="obrigatorio">*</span> são obrigatórios.
      </p>
      <div className="campo">
        <label htmlFor="ad-nome">
          Nome completo <span className="obrigatorio">*</span>
        </label>
        <input id="ad-nome" value={nome} onChange={(e) => setNome(e.target.value)} autoComplete="name" aria-invalid={!!erros.nome} aria-describedby="ad-nome-erro" maxLength={120} />
        {erros.nome && <span id="ad-nome-erro" className="campo__erro">{erros.nome}</span>}
      </div>
      <div className="campo-linha">
        <div className="campo">
          <label htmlFor="ad-email">
            E-mail <span className="obrigatorio">*</span>
          </label>
          <input id="ad-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" aria-invalid={!!erros.email} aria-describedby="ad-email-erro" />
          {erros.email && <span id="ad-email-erro" className="campo__erro">{erros.email}</span>}
        </div>
        <div className="campo">
          <label htmlFor="ad-tel">
            Telefone / WhatsApp <span className="dica">(opcional)</span>
          </label>
          <input id="ad-tel" type="tel" value={telefone} onChange={(e) => setTelefone(e.target.value)} autoComplete="tel" maxLength={20} />
        </div>
      </div>
      <fieldset className="campo opcoes-radio">
        <legend>Como você quer participar?</legend>
        {(Object.keys(rotulos.tipoAdesao) as TipoAdesao[]).map((t) => (
          <label key={t} className="opcao-radio">
            <input type="radio" name="tipo" value={t} checked={tipo === t} onChange={() => setTipo(t)} />
            {rotulos.tipoAdesao[t]}
          </label>
        ))}
      </fieldset>
      <div className="campo">
        <label htmlFor="ad-msg">
          Mensagem <span className="dica">(opcional — disponibilidade, habilidades…)</span>
        </label>
        <textarea id="ad-msg" value={mensagem} onChange={(e) => setMensagem(e.target.value)} maxLength={500} />
      </div>
      <Consentimento marcado={consentimento} aoMudar={setConsentimento} erro={erros.consentimento} />
      {erroEnvio && <Erro mensagem={erroEnvio} />}
      <button className="botao botao--primario" type="submit" disabled={enviando}>
        {enviando ? 'Enviando…' : 'Confirmar inscrição'}
      </button>
    </form>
  )
}

export function FormDoacao({
  necessidade,
  aoConcluir,
  aoFechar,
}: {
  necessidade: Necessidade
  aoConcluir: () => void
  aoFechar: () => void
}) {
  const [nome, setNome] = useState('')
  const [contato, setContato] = useState('')
  const [quantidade, setQuantidade] = useState('1')
  const [observacao, setObservacao] = useState('')
  const [consentimento, setConsentimento] = useState(false)
  const [erros, setErros] = useState<Erros>({})
  const [erroEnvio, setErroEnvio] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)
  const [concluido, setConcluido] = useState(false)

  function validar(): Erros {
    const e: Erros = {}
    const q = Number(quantidade)
    if (nome.trim().length < 2) e.nome = 'Informe seu nome ou o nome da instituição.'
    if (contato.trim().length < 5) e.contato = 'Informe um telefone ou e-mail para combinarmos a entrega.'
    if (!Number.isInteger(q) || q < 1 || q > 10000) e.quantidade = 'Informe uma quantidade entre 1 e 10.000.'
    if (!consentimento) e.consentimento = 'É preciso autorizar o uso dos dados para registrar a doação.'
    return e
  }

  async function enviar(ev: FormEvent) {
    ev.preventDefault()
    const e = validar()
    setErros(e)
    if (Object.keys(e).length) return
    setEnviando(true)
    setErroEnvio(null)
    try {
      await criarDoacao({
        necessidade_id: necessidade.id,
        nome: nome.trim(),
        contato: contato.trim(),
        quantidade: Number(quantidade),
        observacao: observacao.trim(),
        consentimento,
      })
      setConcluido(true)
      aoConcluir()
    } catch (err) {
      setErroEnvio(err instanceof Error ? err.message : 'Não foi possível enviar.')
    } finally {
      setEnviando(false)
    }
  }

  if (concluido)
    return (
      <Sucesso titulo="Doação registrada. Muito obrigado!" aoFechar={aoFechar}>
        Leve {quantidade} {necessidade.unidade} de “{necessidade.item}” até: <strong>{necessidade.ponto_entrega}</strong>. Quando a
        equipe confirmar o recebimento, o progresso do mural será atualizado.
      </Sucesso>
    )

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      <div className="alerta">
        <p>
          <strong>Ponto de entrega:</strong> {necessidade.ponto_entrega}
        </p>
      </div>
      <div className="campo">
        <label htmlFor="do-nome">
          Seu nome ou instituição <span className="obrigatorio">*</span>
        </label>
        <input id="do-nome" value={nome} onChange={(e) => setNome(e.target.value)} autoComplete="name" aria-invalid={!!erros.nome} maxLength={120} />
        {erros.nome && <span className="campo__erro">{erros.nome}</span>}
      </div>
      <div className="campo-linha">
        <div className="campo">
          <label htmlFor="do-contato">
            Telefone ou e-mail <span className="obrigatorio">*</span>
          </label>
          <input id="do-contato" value={contato} onChange={(e) => setContato(e.target.value)} aria-invalid={!!erros.contato} maxLength={120} />
          {erros.contato && <span className="campo__erro">{erros.contato}</span>}
        </div>
        <div className="campo">
          <label htmlFor="do-qtd">
            Quantidade ({necessidade.unidade}) <span className="obrigatorio">*</span>
          </label>
          <input id="do-qtd" type="number" min={1} max={10000} inputMode="numeric" value={quantidade} onChange={(e) => setQuantidade(e.target.value)} aria-invalid={!!erros.quantidade} />
          {erros.quantidade && <span className="campo__erro">{erros.quantidade}</span>}
        </div>
      </div>
      <div className="campo">
        <label htmlFor="do-obs">
          Observação <span className="dica">(opcional — dia previsto da entrega, tamanhos…)</span>
        </label>
        <textarea id="do-obs" value={observacao} onChange={(e) => setObservacao(e.target.value)} maxLength={500} />
      </div>
      <Consentimento marcado={consentimento} aoMudar={setConsentimento} erro={erros.consentimento} />
      {erroEnvio && <Erro mensagem={erroEnvio} />}
      <button className="botao botao--destaque" type="submit" disabled={enviando}>
        {enviando ? 'Registrando…' : 'Quero doar'}
      </button>
    </form>
  )
}
