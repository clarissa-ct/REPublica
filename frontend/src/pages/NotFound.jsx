
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main>
      <h1>404</h1>
      <p>Página não encontrada.</p>

      <Link to="/">Voltar para o início</Link>
    </main>
  )
}
