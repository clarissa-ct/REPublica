
import { Routes, Route } from 'react-router-dom'

import MainLayout from '../layouts/MainLayout'
import PrivateRoute from './PrivateRoute'

import Home from '../pages/Home'
import Login from '../pages/Login'
import Cadastro from '../pages/Cadastro'
import Painel from '../pages/Painel'
import NotFound from '../pages/NotFound'
import VagaDetalhes from '../pages/VagaDetalhes'
import MinhasRepublicas from '../pages/MinhasRepublicas'
import NovaRepublica from '../pages/NovaRepublica'
import EditarRepublica from '../pages/EditarRepublica'
import MinhasVagas from '../pages/MinhasVagas'
import NovaVaga from '../pages/NovaVaga'
import EditarVaga from '../pages/EditarVaga'
import MeuPerfil from '../pages/MeuPerfil'
import Privacidade from '../pages/Privacidade'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* Rotas públicas */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/vagas/:id" element={<VagaDetalhes />} />

        {/* Rotas privadas */}





<Route element={<PrivateRoute />}>
  <Route path="/painel" element={<Painel />} />

  <Route
    path="/painel/republicas"
    element={<MinhasRepublicas />}
  />

  <Route
    path="/painel/republicas/nova"
    element={<NovaRepublica />}
  />

  <Route
    path="/painel/republicas/:id/editar"
    element={<EditarRepublica />}
  />

  <Route
    path="/painel/vagas"
    element={<MinhasVagas />}
  />

  <Route
    path="/painel/vagas/nova"
    element={<NovaVaga />}
  />

  <Route
    path="/painel/vagas/:id/editar"
    element={<EditarVaga />}
  />

  <Route
    path="/painel/perfil"
    element={<MeuPerfil />}
  />

  <Route
  path="/privacidade"
  element={<Privacidade />}
/>
</Route>





        {/* Página não encontrada */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
