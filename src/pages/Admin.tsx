import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Carregando, Erro, Modal, PaginaTopo, Vazio } from '../components/Ui'
import * as api from '../lib/api'
import { baixarCsv, formatarData, formatarHora, paraInputDataHora, periodo } from '../lib/formato'
import { useCarregar, useTitulo } from '../lib/hooks'
import { modoDemo } from '../lib/supabase'
import {
  rotulos,
  type Campanha,
  type CampanhaInput,
  type Evento,
  type EventoInput,
  type Necessidade,
  type NecessidadeInput,
  type StatusDoacao,
} from '../lib/types'

// ------------------------------------------------------------------ utilitários de formulário
function Campo({ id, rotulo, children }: { id: string; rotulo: string; children: ReactNode }) {
  return (
    <div className="campo">
      <label htmlFor={id}>{rotulo}</label>
      {children}
    </div>
  )
}

function Selecao<T extends string>({ id, valor, opcoes, aoMudar }: { id: string; valor: T; opcoes: Record<T, string>; aoMudar: (v: T) => void }) {
  return (
    <select id={id} value={valor} onChange={(e) => aoMudar(e.target.value as T)}>
      {(Object.keys(opcoes) as T[]).map((k) => (
        <option key={k} value={k}>
          {opcoes[k]}
        </option>
      ))}
    </select>
  )
}

function useEnvio(acao: () => Promise<void>, aoConcluir: () => void) {
  const [erro, setErro] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)
  async function enviar(e: FormEvent) {
    e.preventDefault()
    setEnviando(true)
    setErro(null)
    try {
      await acao()
      aoConcluir()
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Erro ao salvar.')
    } finally {
      setEnviando(false)
    }
  }
  return { erro, enviando, enviar }
}

async function confirmarExclusao(nome: string, acao: () => Promise<void>, depois: () => void) {
  if (!window.confirm(`Excluir “${nome}”? Esta ação não pode ser desfeita e remove também os registros ligados a ele.`)) return
  try {
    await acao()
    depois()
  } catch (e) {
    window.alert(e instanceof Error ? e.message : 'Erro ao excluir.')
  }
}

// ------------------------------------------------------------------ campanhas
function FormCampanha({ atual, aoConcluir }: { atual?: Campanha; aoConcluir: () => void }) {
  const [f, setF] = useState<CampanhaInput>(
    atual ?? {
      titulo: '',
      resumo: '',
      descricao: '',
      categoria: 'educacao',
      data_inicio: new Date().toISOString().slice(0, 10),
      data_fim: null,
      local: '',
      vagas: null,
      ativa: true,
    },
  )
  const set = <K extends keyof CampanhaInput>(k: K, v: CampanhaInput[K]) => setF((x) => ({ ...x, [k]: v }))
  const { erro, enviando, enviar } = useEnvio(() => api.salvarCampanha(f, atual?.id), aoConcluir)

  return (
    <form className="formulario" onSubmit={enviar}>
      <Campo id="c-titulo" rotulo="Título">
        <input id="c-titulo" required minLength={3} maxLength={120} value={f.titulo} onChange={(e) => set('titulo', e.target.value)} />
      </Campo>
      <Campo id="c-resumo" rotulo="Resumo (aparece no cartão)">
        <input id="c-resumo" required maxLength={280} value={f.resumo} onChange={(e) => set('resumo', e.target.value)} />
      </Campo>
      <Campo id="c-desc" rotulo="Descrição detalhada">
        <textarea id="c-desc" value={f.descricao} onChange={(e) => set('descricao', e.target.value)} />
      </Campo>
      <div className="campo-linha">
        <Campo id="c-cat" rotulo="Categoria">
          <Selecao id="c-cat" valor={f.categoria} opcoes={rotulos.categoriaCampanha} aoMudar={(v) => set('categoria', v)} />
        </Campo>
        <Campo id="c-local" rotulo="Local">
          <input id="c-local" value={f.local} onChange={(e) => set('local', e.target.value)} />
        </Campo>
      </div>
      <div className="campo-linha">
        <Campo id="c-ini" rotulo="Início">
          <input id="c-ini" type="date" required value={f.data_inicio} onChange={(e) => set('data_inicio', e.target.value)} />
        </Campo>
        <Campo id="c-fim" rotulo="Fim (opcional)">
          <input id="c-fim" type="date" min={f.data_inicio} value={f.data_fim ?? ''} onChange={(e) => set('data_fim', e.target.value || null)} />
        </Campo>
        <Campo id="c-vagas" rotulo="Vagas (vazio = ilimitado)">
          <input id="c-vagas" type="number" min={1} value={f.vagas ?? ''} onChange={(e) => set('vagas', e.target.value ? Number(e.target.value) : null)} />
        </Campo>
      </div>
      <label className="consentimento">
        <input type="checkbox" checked={f.ativa} onChange={(e) => set('ativa', e.target.checked)} /> Visível no site
      </label>
      {erro && <Erro mensagem={erro} />}
      <button className="botao botao--primario" disabled={enviando}>
        {enviando ? 'Salvando…' : 'Salvar campanha'}
      </button>
    </form>
  )
}

function AbaCampanhas() {
  const { dados, erro, carregando, recarregar } = useCarregar(async () => {
    const [campanhas, adesoes] = await Promise.all([api.listarCampanhas(true), api.listarAdesoes()])
    return { campanhas, adesoes }
  })
  const [editando, setEditando] = useState<Campanha | 'nova' | null>(null)
  const [vendo, setVendo] = useState<Campanha | null>(null)

  if (carregando && !dados) return <Carregando />
  if (erro) return <Erro mensagem={erro} tentarNovamente={recarregar} />
  if (!dados) return null
  const adesoesDe = (id: string) => dados.adesoes.filter((a) => a.campanha_id === id)

  return (
    <>
      <div className="admin-topo">
        <h2 style={{ margin: 0 }}>Campanhas</h2>
        <button className="botao botao--primario botao--pequeno" onClick={() => setEditando('nova')}>
          + Nova campanha
        </button>
      </div>
      {dados.campanhas.length === 0 ? (
        <Vazio>Nenhuma campanha cadastrada.</Vazio>
      ) : (
        <div className="tabela-wrap">
          <table className="tabela">
            <thead>
              <tr>
                <th>Campanha</th>
                <th>Período</th>
                <th>Inscritos</th>
                <th>Situação</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {dados.campanhas.map((c) => (
                <tr key={c.id}>
                  <td>
                    <strong>{c.titulo}</strong>
                    <br />
                    <span className="texto-pequeno">{rotulos.categoriaCampanha[c.categoria]}</span>
                  </td>
                  <td>{periodo(c.data_inicio, c.data_fim)}</td>
                  <td>
                    {adesoesDe(c.id).length}
                    {c.vagas !== null && ` / ${c.vagas}`}
                  </td>
                  <td>
                    <span className={`etiqueta ${c.ativa ? '' : 'etiqueta--cinza'}`}>{c.ativa ? 'Publicada' : 'Oculta'}</span>
                  </td>
                  <td>
                    <div className="tabela__acoes">
                      <button className="botao botao--contorno botao--pequeno" onClick={() => setVendo(c)}>
                        Inscritos
                      </button>
                      <button className="botao botao--fantasma botao--pequeno" onClick={() => setEditando(c)}>
                        Editar
                      </button>
                      <button
                        className="botao botao--fantasma botao--pequeno"
                        onClick={() => confirmarExclusao(c.titulo, () => api.excluirCampanha(c.id), recarregar)}
                      >
                        Excluir
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal aberto={editando !== null} aoFechar={() => setEditando(null)} titulo={editando === 'nova' ? 'Nova campanha' : 'Editar campanha'}>
        {editando !== null && (
          <FormCampanha
            atual={editando === 'nova' ? undefined : editando}
            aoConcluir={() => {
              setEditando(null)
              void recarregar()
            }}
          />
        )}
      </Modal>

      <Modal aberto={vendo !== null} aoFechar={() => setVendo(null)} titulo={vendo ? `Inscritos: ${vendo.titulo}` : ''}>
        {vendo && (
          <div className="formulario">
            {adesoesDe(vendo.id).length === 0 ? (
              <Vazio>Ninguém se inscreveu ainda.</Vazio>
            ) : (
              <>
                <div className="tabela-wrap">
                  <table className="tabela">
                    <thead>
                      <tr>
                        <th>Nome</th>
                        <th>Contato</th>
                        <th>Tipo</th>
                      </tr>
                    </thead>
                    <tbody>
                      {adesoesDe(vendo.id).map((a) => (
                        <tr key={a.id}>
                          <td>
                            {a.nome}
                            {a.mensagem && <div className="texto-pequeno">“{a.mensagem}”</div>}
                          </td>
                          <td>
                            {a.email}
                            {a.telefone && <div className="texto-pequeno">{a.telefone}</div>}
                          </td>
                          <td>{rotulos.tipoAdesao[a.tipo].replace(/^Quero |^Represento /, '')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <button
                  className="botao botao--contorno"
                  onClick={() =>
                    baixarCsv(
                      `inscritos-${vendo.titulo.toLowerCase().replace(/\W+/g, '-')}.csv`,
                      adesoesDe(vendo.id).map((a) => ({
                        nome: a.nome,
                        email: a.email,
                        telefone: a.telefone,
                        tipo: a.tipo,
                        mensagem: a.mensagem,
                        data: formatarData(a.criado_em),
                      })),
                    )
                  }
                >
                  Baixar planilha (CSV)
                </button>
              </>
            )}
          </div>
        )}
      </Modal>
    </>
  )
}

// ------------------------------------------------------------------ doações
function FormNecessidade({ atual, aoConcluir }: { atual?: Necessidade; aoConcluir: () => void }) {
  const [f, setF] = useState<NecessidadeInput>(
    atual ?? { item: '', categoria: 'alimento', meta: 10, unidade: 'unidades', urgencia: 'media', ponto_entrega: '', ativa: true },
  )
  const set = <K extends keyof NecessidadeInput>(k: K, v: NecessidadeInput[K]) => setF((x) => ({ ...x, [k]: v }))
  const { erro, enviando, enviar } = useEnvio(() => api.salvarNecessidade(f, atual?.id), aoConcluir)

  return (
    <form className="formulario" onSubmit={enviar}>
      <Campo id="n-item" rotulo="Item">
        <input id="n-item" required minLength={2} maxLength={120} value={f.item} onChange={(e) => set('item', e.target.value)} />
      </Campo>
      <div className="campo-linha">
        <Campo id="n-cat" rotulo="Categoria">
          <Selecao id="n-cat" valor={f.categoria} opcoes={rotulos.categoriaNecessidade} aoMudar={(v) => set('categoria', v)} />
        </Campo>
        <Campo id="n-urg" rotulo="Urgência">
          <Selecao id="n-urg" valor={f.urgencia} opcoes={rotulos.urgencia} aoMudar={(v) => set('urgencia', v)} />
        </Campo>
      </div>
      <div className="campo-linha">
        <Campo id="n-meta" rotulo="Meta">
          <input id="n-meta" type="number" min={1} required value={f.meta} onChange={(e) => set('meta', Number(e.target.value))} />
        </Campo>
        <Campo id="n-un" rotulo="Unidade">
          <input id="n-un" required value={f.unidade} onChange={(e) => set('unidade', e.target.value)} placeholder="kits, latas, peças…" />
        </Campo>
      </div>
      <Campo id="n-ponto" rotulo="Ponto de entrega">
        <input id="n-ponto" required value={f.ponto_entrega} onChange={(e) => set('ponto_entrega', e.target.value)} />
      </Campo>
      <label className="consentimento">
        <input type="checkbox" checked={f.ativa} onChange={(e) => set('ativa', e.target.checked)} /> Visível no mural
      </label>
      {erro && <Erro mensagem={erro} />}
      <button className="botao botao--primario" disabled={enviando}>
        {enviando ? 'Salvando…' : 'Salvar necessidade'}
      </button>
    </form>
  )
}

function AbaDoacoes() {
  const { dados, erro, carregando, recarregar } = useCarregar(async () => {
    const [necessidades, doacoes] = await Promise.all([api.listarNecessidades(true), api.listarDoacoes()])
    return { necessidades, doacoes }
  })
  const [editando, setEditando] = useState<Necessidade | 'nova' | null>(null)

  if (carregando && !dados) return <Carregando />
  if (erro) return <Erro mensagem={erro} tentarNovamente={recarregar} />
  if (!dados) return null
  const nomeItem = (id: string) => dados.necessidades.find((n) => n.id === id)?.item ?? '—'
  const recebido = (id: string) =>
    dados.doacoes.filter((d) => d.necessidade_id === id && d.status === 'recebida').reduce((s, d) => s + d.quantidade, 0)

  async function mudarStatus(id: string, status: StatusDoacao) {
    try {
      await api.atualizarStatusDoacao(id, status)
      void recarregar()
    } catch (e) {
      window.alert(e instanceof Error ? e.message : 'Erro ao atualizar.')
    }
  }

  const pendentes = dados.doacoes.filter((d) => d.status === 'prometida')

  return (
    <>
      <div className="admin-topo">
        <h2 style={{ margin: 0 }}>Necessidades do mural</h2>
        <button className="botao botao--primario botao--pequeno" onClick={() => setEditando('nova')}>
          + Nova necessidade
        </button>
      </div>
      <div className="tabela-wrap">
        <table className="tabela">
          <thead>
            <tr>
              <th>Item</th>
              <th>Urgência</th>
              <th>Recebido / meta</th>
              <th>Situação</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {dados.necessidades.map((n) => (
              <tr key={n.id}>
                <td>
                  <strong>{n.item}</strong>
                  <br />
                  <span className="texto-pequeno">{n.ponto_entrega}</span>
                </td>
                <td>{rotulos.urgencia[n.urgencia]}</td>
                <td>
                  {recebido(n.id)} / {n.meta} {n.unidade}
                </td>
                <td>
                  <span className={`etiqueta ${n.ativa ? '' : 'etiqueta--cinza'}`}>{n.ativa ? 'Publicada' : 'Oculta'}</span>
                </td>
                <td>
                  <div className="tabela__acoes">
                    <button className="botao botao--fantasma botao--pequeno" onClick={() => setEditando(n)}>
                      Editar
                    </button>
                    <button
                      className="botao botao--fantasma botao--pequeno"
                      onClick={() => confirmarExclusao(n.item, () => api.excluirNecessidade(n.id), recarregar)}
                    >
                      Excluir
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="admin-topo mt-2">
        <h2 style={{ margin: 0 }}>Doações registradas</h2>
        <span className="etiqueta etiqueta--ambar">{pendentes.length} aguardando entrega</span>
      </div>
      {dados.doacoes.length === 0 ? (
        <Vazio>Nenhuma doação registrada.</Vazio>
      ) : (
        <div className="tabela-wrap">
          <table className="tabela">
            <thead>
              <tr>
                <th>Doador(a)</th>
                <th>Item</th>
                <th>Qtd.</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {dados.doacoes.map((d) => (
                <tr key={d.id}>
                  <td>
                    {d.nome}
                    <div className="texto-pequeno">{d.contato}</div>
                    {d.observacao && <div className="texto-pequeno">“{d.observacao}”</div>}
                  </td>
                  <td>{nomeItem(d.necessidade_id)}</td>
                  <td>{d.quantidade}</td>
                  <td>
                    <span
                      className={`etiqueta ${d.status === 'recebida' ? '' : d.status === 'prometida' ? 'etiqueta--ambar' : 'etiqueta--cinza'}`}
                    >
                      {rotulos.statusDoacao[d.status]}
                    </span>
                  </td>
                  <td>
                    <div className="tabela__acoes">
                      {d.status !== 'recebida' && (
                        <button className="botao botao--primario botao--pequeno" onClick={() => mudarStatus(d.id, 'recebida')}>
                          Marcar recebida
                        </button>
                      )}
                      {d.status === 'prometida' && (
                        <button className="botao botao--fantasma botao--pequeno" onClick={() => mudarStatus(d.id, 'cancelada')}>
                          Cancelar
                        </button>
                      )}
                      {d.status === 'recebida' && (
                        <button className="botao botao--fantasma botao--pequeno" onClick={() => mudarStatus(d.id, 'prometida')}>
                          Desfazer
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal aberto={editando !== null} aoFechar={() => setEditando(null)} titulo={editando === 'nova' ? 'Nova necessidade' : 'Editar necessidade'}>
        {editando !== null && (
          <FormNecessidade
            atual={editando === 'nova' ? undefined : editando}
            aoConcluir={() => {
              setEditando(null)
              void recarregar()
            }}
          />
        )}
      </Modal>
    </>
  )
}

// ------------------------------------------------------------------ eventos
function FormEvento({ atual, aoConcluir }: { atual?: Evento; aoConcluir: () => void }) {
  const [f, setF] = useState<EventoInput>(
    atual ?? { titulo: '', descricao: '', publico: 'comunidade', inicio: new Date().toISOString(), local: '', ativo: true },
  )
  const set = <K extends keyof EventoInput>(k: K, v: EventoInput[K]) => setF((x) => ({ ...x, [k]: v }))
  const { erro, enviando, enviar } = useEnvio(() => api.salvarEvento(f, atual?.id), aoConcluir)

  return (
    <form className="formulario" onSubmit={enviar}>
      <Campo id="e-titulo" rotulo="Título">
        <input id="e-titulo" required minLength={3} maxLength={120} value={f.titulo} onChange={(e) => set('titulo', e.target.value)} />
      </Campo>
      <Campo id="e-desc" rotulo="Descrição">
        <textarea id="e-desc" value={f.descricao} onChange={(e) => set('descricao', e.target.value)} />
      </Campo>
      <div className="campo-linha">
        <Campo id="e-pub" rotulo="Público">
          <Selecao id="e-pub" valor={f.publico} opcoes={rotulos.publicoEvento} aoMudar={(v) => set('publico', v)} />
        </Campo>
        <Campo id="e-ini" rotulo="Data e hora">
          <input
            id="e-ini"
            type="datetime-local"
            required
            value={paraInputDataHora(f.inicio)}
            onChange={(e) => e.target.value && set('inicio', new Date(e.target.value).toISOString())}
          />
        </Campo>
      </div>
      <Campo id="e-local" rotulo="Local">
        <input id="e-local" value={f.local} onChange={(e) => set('local', e.target.value)} />
      </Campo>
      <label className="consentimento">
        <input type="checkbox" checked={f.ativo} onChange={(e) => set('ativo', e.target.checked)} /> Visível na agenda
      </label>
      {erro && <Erro mensagem={erro} />}
      <button className="botao botao--primario" disabled={enviando}>
        {enviando ? 'Salvando…' : 'Salvar evento'}
      </button>
    </form>
  )
}

function AbaEventos() {
  const { dados, erro, carregando, recarregar } = useCarregar(() => api.listarEventos(true))
  const [editando, setEditando] = useState<Evento | 'novo' | null>(null)

  if (carregando && !dados) return <Carregando />
  if (erro) return <Erro mensagem={erro} tentarNovamente={recarregar} />
  if (!dados) return null
  const agora = new Date()

  return (
    <>
      <div className="admin-topo">
        <h2 style={{ margin: 0 }}>Agenda</h2>
        <button className="botao botao--primario botao--pequeno" onClick={() => setEditando('novo')}>
          + Novo evento
        </button>
      </div>
      {dados.length === 0 ? (
        <Vazio>Nenhum evento cadastrado.</Vazio>
      ) : (
        <div className="tabela-wrap">
          <table className="tabela">
            <thead>
              <tr>
                <th>Evento</th>
                <th>Data</th>
                <th>Público</th>
                <th>Situação</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {dados.map((e) => {
                const passado = new Date(e.inicio) < agora
                return (
                  <tr key={e.id}>
                    <td>
                      <strong>{e.titulo}</strong>
                      <br />
                      <span className="texto-pequeno">{e.local}</span>
                    </td>
                    <td>
                      {formatarData(e.inicio)}, {formatarHora(e.inicio)}
                    </td>
                    <td>{rotulos.publicoEvento[e.publico]}</td>
                    <td>
                      <span className={`etiqueta ${e.ativo && !passado ? '' : 'etiqueta--cinza'}`}>
                        {passado ? 'Realizado' : e.ativo ? 'Publicado' : 'Oculto'}
                      </span>
                    </td>
                    <td>
                      <div className="tabela__acoes">
                        <button className="botao botao--fantasma botao--pequeno" onClick={() => setEditando(e)}>
                          Editar
                        </button>
                        <button
                          className="botao botao--fantasma botao--pequeno"
                          onClick={() => confirmarExclusao(e.titulo, () => api.excluirEvento(e.id), recarregar)}
                        >
                          Excluir
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
      <Modal aberto={editando !== null} aoFechar={() => setEditando(null)} titulo={editando === 'novo' ? 'Novo evento' : 'Editar evento'}>
        {editando !== null && (
          <FormEvento
            atual={editando === 'novo' ? undefined : editando}
            aoConcluir={() => {
              setEditando(null)
              void recarregar()
            }}
          />
        )}
      </Modal>
    </>
  )
}

// ------------------------------------------------------------------ login + painel
function Login({ aoEntrar }: { aoEntrar: (s: api.Sessao) => void }) {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)

  async function enviar(e: FormEvent) {
    e.preventDefault()
    setEnviando(true)
    setErro(null)
    try {
      aoEntrar(await api.entrar(email, senha))
    } catch (err) {
      setErro(err instanceof Error ? err.message : 'Não foi possível entrar.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="cartao login">
      <h2>Entrar</h2>
      {modoDemo && (
        <div className="alerta alerta--aviso">
          <p>Modo demonstração: qualquer e-mail e senha dão acesso ao painel. Com o Supabase configurado, só administradores cadastrados entram.</p>
        </div>
      )}
      <form className="formulario" onSubmit={enviar}>
        <div className="campo">
          <label htmlFor="l-email">E-mail</label>
          <input id="l-email" type="email" autoComplete="username" required={!modoDemo} value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="campo">
          <label htmlFor="l-senha">Senha</label>
          <input id="l-senha" type="password" autoComplete="current-password" required={!modoDemo} value={senha} onChange={(e) => setSenha(e.target.value)} />
        </div>
        {erro && <Erro mensagem={erro} />}
        <button className="botao botao--primario" disabled={enviando}>
          {enviando ? 'Entrando…' : 'Entrar'}
        </button>
      </form>
    </div>
  )
}

const abas = [
  { id: 'campanhas', texto: 'Campanhas e inscrições', Componente: AbaCampanhas },
  { id: 'doacoes', texto: 'Doações', Componente: AbaDoacoes },
  { id: 'eventos', texto: 'Agenda', Componente: AbaEventos },
] as const

export default function Admin() {
  useTitulo('Área do Conselho')
  const [sessao, setSessao] = useState<api.Sessao | null | undefined>(undefined)
  const [aba, setAba] = useState<(typeof abas)[number]['id']>('campanhas')

  useEffect(() => {
    api.sessaoAtual().then(setSessao, () => setSessao(null))
  }, [])

  const Atual = abas.find((a) => a.id === aba)!.Componente

  return (
    <>
      <PaginaTopo sobretitulo="Área restrita" titulo="Painel do Conselho">
        Gerencie campanhas, necessidades de doação e eventos publicados no site.
      </PaginaTopo>
      <section className="secao">
        <div className="container">
          {sessao === undefined && <Carregando />}
          {sessao === null && <Login aoEntrar={setSessao} />}
          {sessao && (
            <>
              <div className="admin-topo">
                <span className="texto-pequeno">
                  Conectado como <strong>{sessao.email}</strong>
                </span>
                <div className="tabela__acoes">
                  {modoDemo && (
                    <button
                      className="botao botao--fantasma botao--pequeno"
                      onClick={() => {
                        if (window.confirm('Restaurar os dados de exemplo? Tudo o que foi cadastrado neste navegador será apagado.')) {
                          api.reiniciarDemo()
                          window.location.reload()
                        }
                      }}
                    >
                      Restaurar dados de exemplo
                    </button>
                  )}
                  <button
                    className="botao botao--contorno botao--pequeno"
                    onClick={async () => {
                      await api.sair()
                      setSessao(null)
                    }}
                  >
                    Sair
                  </button>
                </div>
              </div>
              <div className="abas" role="tablist">
                {abas.map((a) => (
                  <button key={a.id} role="tab" className="aba" aria-selected={aba === a.id} onClick={() => setAba(a.id)}>
                    {a.texto}
                  </button>
                ))}
              </div>
              <div role="tabpanel">
                <Atual key={aba} />
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}
