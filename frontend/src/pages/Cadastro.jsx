
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserRoundPlus } from 'lucide-react'

import { useAuth } from '../hooks/useAuth'
import Input from '../components/Form/Input'
import PasswordInput from '../components/Form/PasswordInput'
import FormMessage from '../components/Form/FormMessage'
import AuthBrand from '../components/AuthBrand/AuthBrand'
import {
  validarNome,
  validarEmail,
  validarTelefone,
  validarSenha,
} from '../utils/validacoes'

import '../styles/auth.css'

export default function Cadastro() {
  const { cadastrar } = useAuth()
  const navigate = useNavigate()

  const [dados, setDados] = useState({
    nome: '',
    email: '',
    telefone: '',
    senha: '',
    confirmarSenha: '',
  })

  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target

    setDados((anterior) => ({
      ...anterior,
      [name]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (enviando) return

    setErro('')

    if (!validarNome(dados.nome)) {
      setErro('Informe um nome válido de até 150 caracteres.')
      return
    }

    if (!validarEmail(dados.email)) {
      setErro('Informe um e-mail válido.')
      return
    }

    if (!validarTelefone(dados.telefone)) {
      setErro('Informe um telefone válido.')
      return
    }

    if (!validarSenha(dados.senha)) {
      setErro(
        'A senha deve possuir no mínimo 8 caracteres e no máximo 72 bytes.'
      )
      return
    }

    if (dados.senha !== dados.confirmarSenha) {
      setErro('As senhas não coincidem.')
      return
    }

    setEnviando(true)

    try {
      await cadastrar({
        nome: dados.nome.trim(),
        email: dados.email.trim().toLowerCase(),
        telefone: dados.telefone.trim(),
        senha: dados.senha,
      })

      navigate('/login', {
        replace: true,
        state: {
          mensagem: 'Cadastro realizado com sucesso! Faça seu login.',
        },
      })
    } catch (error) {
      setErro(error.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-layout auth-layout-register">
        <AuthBrand />
      <section className="auth-card">
        <div className="auth-icon">
          <UserRoundPlus size={28} aria-hidden="true" />
        </div>

        <h1 className="auth-title">
          Crie sua conta
        </h1>

        <p className="auth-description">
          Cadastre-se para divulgar vagas em sua república.
        </p>

        <form
          className="auth-form"
          onSubmit={handleSubmit}
        >
          <FormMessage mensagem={erro} />

          <Input
            id="nome"
            name="nome"
            label="Nome completo"
            placeholder="Digite seu nome"
            value={dados.nome}
            onChange={handleChange}
            autoComplete="name"
            maxLength={150}
            required
          />

          <Input
            id="email"
            name="email"
            label="E-mail"
            type="email"
            placeholder="Digite seu e-mail"
            value={dados.email}
            onChange={handleChange}
            autoComplete="email"
            maxLength={255}
            required
          />

          <Input
            id="telefone"
            name="telefone"
            label="Telefone"
            type="tel"
            placeholder="(00) 00000-0000"
            value={dados.telefone}
            onChange={handleChange}
            autoComplete="tel"
            maxLength={20}
            required
          />

          <PasswordInput
            id="senha"
            name="senha"
            label="Senha"
            placeholder="Mínimo de 8 caracteres"
            value={dados.senha}
            onChange={handleChange}
            autoComplete="new-password"
            minLength={8}
            required
          />

          <PasswordInput
            id="confirmarSenha"
            name="confirmarSenha"
            label="Confirmar senha"
            placeholder="Repita sua senha"
            value={dados.confirmarSenha}
            onChange={handleChange}
            autoComplete="new-password"
            required
          />
          <p className="auth-privacy-notice">
            Seus dados pessoais serão utilizados para
            permitir o cadastro, a autenticação e o
            gerenciamento das suas repúblicas e vagas.
            
            Saiba mais em nossa{' '}
            
            <Link
              to="/privacidade"
              target="_blank"
              rel="noopener noreferrer"
            >
              Política de Privacidade
            </Link>.
          </p>
          <button
            type="submit"
            className="auth-submit"
            disabled={enviando}
          >
            {enviando ? 'Cadastrando...' : 'Criar conta'}
          </button>
        </form>

        <p className="auth-footer">
          Já possui uma conta?{' '}
          <Link to="/login">Entrar</Link>
        </p>
      </section>
      </div>
    </main>
  )
}
