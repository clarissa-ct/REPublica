
import { Routes, Route } from 'react-router-dom'

import MainLayout from '../layouts/MainLayout'
import PrivateRoute from './PrivateRoute'

import Home from '../pages/Home'
import Login from '../pages/Login'
import Cadastro from '../pages/Cadastro'
import Painel from '../pages/Painel'
import NotFound from '../pages/NotFound'
import VagaDetalhes from '../pages/VagaDetalhes'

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
        </Route>

        {/* Página não encontrada */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
