import { useCallback, useEffect, useState } from 'react'

/** Carrega dados assíncronos com estados de carregamento e erro (heurística 1: visibilidade do status). */
export function useCarregar<T>(carregar: () => Promise<T>, deps: unknown[] = []) {
  const [dados, setDados] = useState<T | null>(null)
  const [erro, setErro] = useState<string | null>(null)
  const [carregando, setCarregando] = useState(true)

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const executar = useCallback(carregar, deps)

  const recarregar = useCallback(async () => {
    setCarregando(true)
    setErro(null)
    try {
      setDados(await executar())
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Erro ao carregar os dados.')
    } finally {
      setCarregando(false)
    }
  }, [executar])

  useEffect(() => {
    void recarregar()
  }, [recarregar])

  return { dados, erro, carregando, recarregar }
}

export function useTitulo(titulo: string) {
  useEffect(() => {
    document.title = `${titulo} · Rede Proteger`
  }, [titulo])
}
