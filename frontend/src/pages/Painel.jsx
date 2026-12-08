
import { useAuth } from '../hooks/useAuth'

export default function Painel() {
  const { usuario } = useAuth()

  return (
    <main className="container page-content">
      <h1>Painel do responsável</h1>
      <p>Bem-vindo(a), {usuario?.nome}!</p>
    </main>
  )
}
