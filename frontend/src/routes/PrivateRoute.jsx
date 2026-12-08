
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function PrivateRoute() {
  const { autenticado, carregando, erroSessao } = useAuth()
  const location = useLocation()

  if (carregando) {
    return <p>Verificando autenticação...</p>
  }

  if (erroSessao) {
    return (
      <main>
        <p role="alert">{erroSessao}</p>
        <button onClick={() => window.location.reload()}>
          Tentar novamente
        </button>
      </main>
    )
  }

  if (!autenticado) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    )
  }

  return <Outlet />
}
