import { useState } from 'react'
import { FormAdesao, FormDoacao } from '../components/Formularios'
import { Icone } from '../components/Icone'
import { Carregando, Erro, Modal, PaginaTopo, Progresso, Vazio } from '../components/Ui'
import { listarCampanhas, listarEventos, listarNecessidades, totaisAdesoes, totaisDoacoes } from '../lib/api'
import { formatarHora, formatarSemana, partesData, periodo } from '../lib/formato'
import { useCarregar, useTitulo } from '../lib/hooks'
import {
  rotulos,
  type Campanha,
  type CategoriaCampanha,
  type CategoriaNecessidade,
  type Necessidade,
  type PublicoEvento,
} from '../lib/types'

function Filtros<T extends string>({
  opcoes,
  valor,
  aoMudar,
  rotulo,
}: {
  opcoes: Record<T, string>
  valor: T | 'todas'
  aoMudar: (v: T | 'todas') => void
  rotulo: string
}) {
  return (
    <div className="filtros" role="group" aria-label={rotulo}>
      <button className="filtro" aria-pressed={valor === 'todas'} onClick={() => aoMudar('todas')}>
        Todas
      </button>
      {(Object.keys(opcoes) as T[]).map((k) => (
        <button key={k} className="filtro" aria-pressed={valor === k} onClick={() => aoMudar(k)}>
          {opcoes[k]}
        </button>
      ))}
    </div>
  )
}

// ============================================================ Campanhas
export function Campanhas() {
  useTitulo('Campanhas')
  const [filtro, setFiltro] = useState<CategoriaCampanha | 'todas'>('todas')
  const [selecionada, setSelecionada] = useState<Campanha | null>(null)
  const { dados, erro, carregando, recarregar } = useCarregar(async () => {
    const [campanhas, totais] = await Promise.all([listarCampanhas(), totaisAdesoes()])
    return { campanhas, totais }
  })

  const lista = dados?.campanhas.filter((c) => filtro === 'todas' || c.categoria === filtro) ?? []

  return (
    <>
      <PaginaTopo sobretitulo="Participe" titulo="Campanhas e ações sociais">
        Escolha uma ação, inscreva-se como voluntário(a), participante ou instituição parceira e ajude a levar informação e
        proteção para mais crianças e famílias.
      </PaginaTopo>
      <section className="secao">
        <div className="container">
          <Filtros opcoes={rotulos.categoriaCampanha} valor={filtro} aoMudar={setFiltro} rotulo="Filtrar por categoria" />
          {carregando && <Carregando />}
          {erro && <Erro mensagem={erro} tentarNovamente={recarregar} />}
          {dados && lista.length === 0 && <Vazio>Nenhuma campanha aberta nesta categoria no momento.</Vazio>}
          <div className="grade grade--3">
            {dados &&
              lista.map((c) => {
                const inscritos = dados.totais[c.id] ?? 0
                const restantes = c.vagas === null ? null : Math.max(0, c.vagas - inscritos)
                const esgotada = restantes === 0
                return (
                  <article key={c.id} className="cartao">
                    <div className="etiquetas">
                      <span className="etiqueta">{rotulos.categoriaCampanha[c.categoria]}</span>
                      {restantes !== null && restantes > 0 && restantes <= 5 && (
                        <span className="etiqueta etiqueta--terracota">Últimas vagas</span>
                      )}
                    </div>
                    <h3>{c.titulo}</h3>
                    <p>{c.resumo}</p>
                    {c.descricao && <p className="texto-pequeno">{c.descricao}</p>}
                    <div className="meta">
                      <span>
                        <Icone nome="calendario" tamanho={16} /> {periodo(c.data_inicio, c.data_fim)}
                      </span>
                      <span>
                        <Icone nome="local" tamanho={16} /> {c.local}
                      </span>
                    </div>
                    <div className="cartao__rodape">
                      <span className="texto-pequeno">
                        <Icone nome="pessoas" tamanho={16} /> {inscritos} inscrito{inscritos === 1 ? '' : 's'}
                        {restantes !== null && ` · ${restantes} vaga${restantes === 1 ? '' : 's'}`}
                      </span>
                      <button className="botao botao--primario botao--pequeno" disabled={esgotada} onClick={() => setSelecionada(c)}>
                        {esgotada ? 'Vagas esgotadas' : 'Quero participar'}
                      </button>
                    </div>
                  </article>
                )
              })}
          </div>
        </div>
      </section>
      <Modal aberto={!!selecionada} aoFechar={() => setSelecionada(null)} titulo={selecionada ? `Inscrição: ${selecionada.titulo}` : ''}>
        {selecionada && <FormAdesao campanha={selecionada} aoConcluir={recarregar} aoFechar={() => setSelecionada(null)} />}
      </Modal>
    </>
  )
}

// ============================================================ Doações
const ordemUrgencia = { alta: 0, media: 1, baixa: 2 }

export function Doacoes() {
  useTitulo('Mural de doações')
  const [filtro, setFiltro] = useState<CategoriaNecessidade | 'todas'>('todas')
  const [selecionada, setSelecionada] = useState<Necessidade | null>(null)
  const { dados, erro, carregando, recarregar } = useCarregar(async () => {
    const [necessidades, totais] = await Promise.all([listarNecessidades(), totaisDoacoes()])
    return { necessidades, totais }
  })

  const lista =
    dados?.necessidades
      .filter((n) => filtro === 'todas' || n.categoria === filtro)
      .sort((a, b) => ordemUrgencia[a.urgencia] - ordemUrgencia[b.urgencia]) ?? []

  return (
    <>
      <PaginaTopo sobretitulo="Doe" titulo="Mural de doações">
        Itens de alimentação, higiene, vestuário e material escolar para famílias acompanhadas pela rede de proteção. Registre
        sua doação e leve ao ponto de entrega indicado.
      </PaginaTopo>
      <section className="secao">
        <div className="container">
          <Filtros opcoes={rotulos.categoriaNecessidade} valor={filtro} aoMudar={setFiltro} rotulo="Filtrar por tipo de item" />
          {carregando && <Carregando />}
          {erro && <Erro mensagem={erro} tentarNovamente={recarregar} />}
          {dados && lista.length === 0 && <Vazio>Nenhuma necessidade cadastrada nesta categoria.</Vazio>}
          <div className="grade grade--3">
            {dados &&
              lista.map((n) => {
                const t = dados.totais[n.id] ?? { prometido: 0, recebido: 0 }
                return (
                  <article key={n.id} className="cartao">
                    <div className="etiquetas">
                      <span className="etiqueta">{rotulos.categoriaNecessidade[n.categoria]}</span>
                      <span className={`etiqueta ${n.urgencia === 'alta' ? 'etiqueta--terracota' : n.urgencia === 'media' ? 'etiqueta--ambar' : 'etiqueta--cinza'}`}>
                        Urgência {rotulos.urgencia[n.urgencia].toLowerCase()}
                      </span>
                    </div>
                    <h3>{n.item}</h3>
                    <p className="texto-pequeno">
                      Meta: {n.meta} {n.unidade}
                    </p>
                    <Progresso meta={n.meta} recebido={t.recebido} prometido={t.prometido} unidade={n.unidade} />
                    <div className="meta">
                      <span>
                        <Icone nome="local" tamanho={16} /> {n.ponto_entrega}
                      </span>
                    </div>
                    <div className="cartao__rodape">
                      <button className="botao botao--destaque botao--pequeno" onClick={() => setSelecionada(n)}>
                        <Icone nome="presente" tamanho={16} /> Quero doar
                      </button>
                    </div>
                  </article>
                )
              })}
          </div>
        </div>
      </section>
      <Modal aberto={!!selecionada} aoFechar={() => setSelecionada(null)} titulo={selecionada ? `Doar: ${selecionada.item}` : ''}>
        {selecionada && <FormDoacao necessidade={selecionada} aoConcluir={recarregar} aoFechar={() => setSelecionada(null)} />}
      </Modal>
    </>
  )
}

// ============================================================ Agenda
export function Agenda() {
  useTitulo('Agenda')
  const [filtro, setFiltro] = useState<PublicoEvento | 'todas'>('todas')
  const { dados, erro, carregando, recarregar } = useCarregar(() => listarEventos())
  const lista = dados?.filter((e) => filtro === 'todas' || e.publico === filtro) ?? []

  return (
    <>
      <PaginaTopo sobretitulo="Agenda" titulo="Próximos eventos">
        Palestras, capacitações para profissionais, rodas de conversa com famílias e ações nas escolas. A participação é
        gratuita.
      </PaginaTopo>
      <section className="secao">
        <div className="container">
          <Filtros opcoes={rotulos.publicoEvento} valor={filtro} aoMudar={setFiltro} rotulo="Filtrar por público" />
          {carregando && <Carregando />}
          {erro && <Erro mensagem={erro} tentarNovamente={recarregar} />}
          {dados && lista.length === 0 && <Vazio>Nenhum evento agendado para este público.</Vazio>}
          <div className="agenda">
            {lista.map((e) => {
              const { dia, mes } = partesData(e.inicio)
              return (
                <article key={e.id} className="evento">
                  <div className="evento__data" aria-hidden="true">
                    <div className="evento__dia">{dia}</div>
                    <div className="evento__mes">{mes}</div>
                  </div>
                  <div>
                    <span className="etiqueta etiqueta--cinza">{rotulos.publicoEvento[e.publico]}</span>
                    <h3 style={{ marginTop: '0.4rem' }}>{e.titulo}</h3>
                    <div className="meta">
                      <span>
                        <Icone nome="calendario" tamanho={16} /> {formatarSemana(e.inicio)}, {dia} de {mes}
                      </span>
                      <span>
                        <Icone nome="relogio" tamanho={16} /> {formatarHora(e.inicio)}
                      </span>
                      <span>
                        <Icone nome="local" tamanho={16} /> {e.local}
                      </span>
                    </div>
                    <p>{e.descricao}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
