import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Carregando } from './components/Ui'
import Inicio from './pages/Inicio'
import { Direitos, Duvidas, NaoEncontrada, OConselho, PedirAjuda, Privacidade } from './pages/Conteudo'
import { Agenda, Campanhas, Doacoes } from './pages/Participacao'

const Admin = lazy(() => import('./pages/Admin'))

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Inicio />} />
          <Route path="conselho" element={<OConselho />} />
          <Route path="eca" element={<Direitos />} />
          <Route path="pedir-ajuda" element={<PedirAjuda />} />
          <Route path="campanhas" element={<Campanhas />} />
          <Route path="doacoes" element={<Doacoes />} />
          <Route path="agenda" element={<Agenda />} />
          <Route path="duvidas" element={<Duvidas />} />
          <Route path="privacidade" element={<Privacidade />} />
          <Route
            path="admin"
            element={
              <Suspense fallback={<Carregando />}>
                <Admin />
              </Suspense>
            }
          />
          <Route path="*" element={<NaoEncontrada />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
