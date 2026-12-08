
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <main>
      <h1>República Conecta</h1>
      <p>Encontre sua próxima moradia estudantil.</p>

      <nav>
        <Link to="/login">Entrar</Link>
        {' | '}
        <Link to="/cadastro">Cadastrar</Link>
        {' | '}
        <Link to="/painel">Painel do responsável</Link>
      </nav>
    </main>
  )
}
