const caminhos = {
  escudo: 'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z M9 12l2 2 4-4',
  livro: 'M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5z M4 19a2 2 0 012-2h13',
  telefone:
    'M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2',
  calendario: 'M4 6a2 2 0 012-2h12a2 2 0 012 2v13a2 2 0 01-2 2H6a2 2 0 01-2-2V6z M4 10h16 M8 2v4 M16 2v4',
  presente: 'M3 8h18v4H3z M5 12v9h14v-9 M12 8v13 M12 8S10.5 3 8 3a2.5 2.5 0 000 5h4zm0 0s1.5-5 4-5a2.5 2.5 0 010 5h-4z',
  pessoas: 'M9 11a4 4 0 100-8 4 4 0 000 8z M2 21v-1a6 6 0 0112 0v1 M16 3.1a4 4 0 010 7.8 M22 21v-1a6 6 0 00-4-5.6',
  local: 'M12 21s-7-6.2-7-12a7 7 0 0114 0c0 5.8-7 12-7 12z M12 11.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  relogio: 'M12 21a9 9 0 100-18 9 9 0 000 18z M12 7v5l3 2',
  ajuda: 'M12 21a9 9 0 100-18 9 9 0 000 18z M9.5 9a2.5 2.5 0 015 .5c0 1.5-2.5 2-2.5 3.5 M12 17h.01',
  megafone: 'M3 11v3a1 1 0 001 1h2l5 4V6L6 10H4a1 1 0 00-1 1z M15 8a5 5 0 010 8 M18 5a9 9 0 010 14',
  coracao: 'M12 20s-8-4.8-8-10.6A4.6 4.6 0 0112 6.6a4.6 4.6 0 018 2.8C20 15.2 12 20 12 20z',
  balanca: 'M12 3v18 M5 21h14 M4 7h16 M7 7l-3 7a3 3 0 006 0L7 7z M17 7l-3 7a3 3 0 006 0l-3-7z',
  menu: 'M4 7h16 M4 12h16 M4 17h16',
  fechar: 'M6 6l12 12 M18 6L6 18',
  seta: 'M5 12h14 M13 6l6 6-6 6',
  email: 'M4 6h16v12H4z M4 7l8 6 8-6',
  alerta: 'M12 3l10 18H2L12 3z M12 10v4 M12 17h.01',
} as const

export type NomeIcone = keyof typeof caminhos

export function Icone({ nome, tamanho = 20, titulo }: { nome: NomeIcone; tamanho?: number; titulo?: string }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={titulo ? undefined : true}
      role={titulo ? 'img' : undefined}
    >
      {titulo && <title>{titulo}</title>}
      <path d={caminhos[nome]} />
    </svg>
  )
}
