
import { useState } from 'react'
import {
  Link,
  Navigate,
  useLocation,
  useNavigate,
} from 'react-router-dom'

import { LogIn } from 'lucide-react'

import { useAuth } from '../hooks/useAuth'
import Input from '../components/Form/Input'
import PasswordInput from '../components/Form/PasswordInput'
import FormMessage from '../components/Form/FormMessage'

import AuthBrand from '../components/AuthBrand/AuthBrand'

import '../styles/auth.css'

export default function Login() {
  const { login, autenticado, carregando } = useAuth()

  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  const mensagem = location.state?.mensagem

  const destino = location.state?.from
    ? (
        location.state.from.pathname +
        (location.state.from.search || '') +
        (location.state.from.hash || '')
      )
    : '/painel'

  async function handleSubmit(event) {
    event.preventDefault()

    if (enviando || carregando) return

    setErro('')

    if (!email.trim() || !senha.trim()) {
      setErro('E-mail e senha são obrigatórios.')
      return
    }

    if (
      email.trim().length > 255 ||
      new TextEncoder().encode(senha).length > 72
    ) {
      setErro('Dados de acesso inválidos.')
      return
    }

    setEnviando(true)

    try {
      await login({
        email: email.trim().toLowerCase(),
        senha,
      })

      navigate(destino, { replace: true })
    } catch (error) {
      setErro(error.message)
    } finally {
      setEnviando(false)
    }
  }

  if (!carregando && autenticado) {
    return <Navigate to={destino} replace />
  }

  return (
    <main className="auth-page">
      <div className="auth-layout">

        <AuthBrand />

      <section className="auth-card">
        <div className="auth-icon">
          <LogIn size={28} aria-hidden="true" />
        </div>

        <h1 className="auth-title">
          Bem-vindo de volta!
        </h1>

        <p className="auth-description">
          Acesse sua conta de responsável.
        </p>

        <form
          className="auth-form"
          onSubmit={handleSubmit}
        >
          {!erro && (
            <FormMessage
              mensagem={mensagem}
              tipo="success"
            />
          )}

          <FormMessage mensagem={erro} />

          <Input
            id="email"
            name="email"
            label="E-mail"
            type="email"
            placeholder="Digite seu e-mail"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            maxLength={255}
            required
          />

          <PasswordInput
            id="senha"
            name="senha"
            label="Senha"
            placeholder="Digite sua senha"
            value={senha}
            onChange={(event) => setSenha(event.target.value)}
            autoComplete="current-password"
            required
          />

          <button
            type="submit"
            className="auth-submit"
            disabled={enviando || carregando}
          >
            {enviando ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <p className="auth-footer">
          Ainda não possui conta?{' '}
          <Link to="/cadastro">Cadastre-se</Link>
        </p>
      </section>
      </div>  
    </main>
  )
}
