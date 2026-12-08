
import { useAuth } from '../hooks/useAuth'

export default function Painel() {
  const { usuario } = useAuth()

  return (
    <main>
      <h1>Painel do responsável</h1>
      <p>Bem-vindo(a), {usuario?.nome}!</p>
    </main>
  )
}
