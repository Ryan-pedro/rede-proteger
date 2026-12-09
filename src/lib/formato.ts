const fmtData = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })
const fmtDiaMes = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short' })
const fmtHora = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' })
const fmtSemana = new Intl.DateTimeFormat('pt-BR', { weekday: 'long' })

/** Converte 'YYYY-MM-DD' em Date local (evita o deslocamento de fuso do construtor). */
export function dataLocal(iso: string): Date {
  if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    const [a, m, d] = iso.split('-').map(Number)
    return new Date(a, m - 1, d)
  }
  return new Date(iso)
}

export const formatarData = (iso: string) => fmtData.format(dataLocal(iso))
export const formatarDiaMes = (iso: string) => fmtDiaMes.format(dataLocal(iso)).replace('.', '')
export const formatarHora = (iso: string) => fmtHora.format(new Date(iso))
export const formatarSemana = (iso: string) => fmtSemana.format(new Date(iso))

export function periodo(inicio: string, fim: string | null): string {
  if (!fim || fim === inicio) return formatarData(inicio)
  return `${formatarDiaMes(inicio)} a ${formatarData(fim)}`
}

/** Valor para <input type="datetime-local"> a partir de ISO. */
export function paraInputDataHora(iso: string): string {
  const d = new Date(iso)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export function baixarCsv(nome: string, linhas: Record<string, string | number>[]) {
  if (linhas.length === 0) return
  const colunas = Object.keys(linhas[0])
  const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`
  const csv = [colunas.join(';'), ...linhas.map((l) => colunas.map((c) => esc(l[c] ?? '')).join(';'))].join('\r\n')
  const url = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = nome
  a.click()
  URL.revokeObjectURL(url)
}

export const emailValido = (v: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim())

export function partesData(iso: string): { dia: string; mes: string } {
  const d = dataLocal(iso)
  return {
    dia: String(d.getDate()).padStart(2, '0'),
    mes: new Intl.DateTimeFormat('pt-BR', { month: 'short' }).format(d).replace('.', ''),
  }
}
