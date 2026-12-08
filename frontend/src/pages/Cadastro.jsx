
import { Link } from 'react-router-dom'

export default function Cadastro() {
  return (
    <main className="container page-content">
      <h1>Cadastro</h1>
      <p>Crie sua conta de responsável.</p>

      <Link to="/login">Já tenho uma conta</Link>
    </main>
  )
}
