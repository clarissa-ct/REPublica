
import { Link } from 'react-router-dom'

export default function Login() {
  return (
    <main className="container page-content">
      <h1>Login</h1>
      <p>Acesse sua conta de responsável.</p>

      <Link to="/">Voltar para o início</Link>
    </main>
  )
}
