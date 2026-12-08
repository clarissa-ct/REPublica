
import { useState } from 'react'
import { Link } from 'react-router-dom'

import {
  ArrowLeft,
  UserRound,
  Save,
  LoaderCircle,
  CheckCircle,
  CircleAlert,
  Info
} from 'lucide-react'

import { useAuth } from '../hooks/useAuth'

import '../styles/admin.css'
import '../styles/perfil.css'

export default function MeuPerfil() {
  const { usuario, atualizarPerfil } = useAuth()

  const [dados, setDados] = useState(() => ({
    nome: usuario?.nome || '',
    email: usuario?.email || '',
    telefone: usuario?.telefone || ''
  }))

  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState('')
  const [sucesso, setSucesso] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setDados(anterior => ({
      ...anterior,
      [name]: value
    }))

    setErro('')
    setSucesso('')
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (enviando) return

    setErro('')
    setSucesso('')

    const nome = dados.nome.trim()
    const email = dados.email.trim().toLowerCase()
    const telefone = dados.telefone.trim()

    if (!nome || !email || !telefone) {
      setErro('Todos os campos são obrigatórios.')
      return
    }

    if (nome.length > 150) {
      setErro('O nome deve possuir até 150 caracteres.')
      return
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 255
    ) {
      setErro('Informe um e-mail válido.')
      return
    }

    const numerosTelefone = telefone.replace(/\D/g, '')

    if (
      !/^\+?[\d\s()-]+$/.test(telefone) ||
      numerosTelefone.length < 10 ||
      numerosTelefone.length > 15 ||
      telefone.length > 20
    ) {
      setErro('Informe um telefone válido.')
      return
    }

    setEnviando(true)

    try {
      const resposta = await atualizarPerfil({
        nome,
        email,
        telefone
      })

      setDados({
        nome: resposta.responsavel.nome,
        email: resposta.responsavel.email,
        telefone: resposta.responsavel.telefone
      })

      setSucesso(
        resposta.mensagem ||
        'Perfil atualizado com sucesso!'
      )
    } catch (error) {
      setErro(
        error.message ||
        'Não foi possível atualizar o perfil.'
      )
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="container admin-page perfil-page">
      <Link
        to="/painel"
        className="admin-voltar"
      >
        <ArrowLeft size={18} aria-hidden="true" />
        Voltar ao painel
      </Link>

      <header className="admin-header">
        <div>
          <h1 className="admin-title">
            Meu perfil
          </h1>

          <p className="admin-description">
            Consulte e atualize suas informações pessoais.
          </p>
        </div>
      </header>

      {sucesso && (
        <div
          className="admin-mensagem-sucesso"
          role="status"
        >
          <CheckCircle size={20} aria-hidden="true" />
          <span>{sucesso}</span>
        </div>
      )}

      {erro && (
        <div
          className="admin-mensagem-erro"
          role="alert"
        >
          <CircleAlert size={20} aria-hidden="true" />
          <span>{erro}</span>
        </div>
      )}

      <form
        className="admin-form"
        onSubmit={handleSubmit}
        aria-busy={enviando}
        noValidate
      >
        <div className="perfil-identificacao">
          <div
            className="perfil-avatar"
            aria-hidden="true"
          >
            <UserRound size={40} />
          </div>

          <div className="perfil-identificacao-dados">
            <h2 className="perfil-nome">
              {usuario?.nome}
            </h2>

            <p className="perfil-funcao">
              Responsável por repúblicas
            </p>
          </div>
        </div>

        <div>
          <h3 className="perfil-secao-titulo">
            Informações pessoais
          </h3>

          <p className="perfil-secao-descricao">
            Mantenha seus dados atualizados.
            Todos os campos são obrigatórios.
          </p>
        </div>

        <div className="admin-form-group">
          <label htmlFor="nome">
            Nome completo{' '}
            <span className="admin-form-obrigatorio">
              *
            </span>
          </label>

          <input
            id="nome"
            name="nome"
            type="text"
            autoComplete="name"
            value={dados.nome}
            onChange={handleChange}
            maxLength={150}
            disabled={enviando}
            required
          />
        </div>

        <div className="admin-form-group">
          <label htmlFor="email">
            E-mail{' '}
            <span className="admin-form-obrigatorio">
              *
            </span>
          </label>

          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={dados.email}
            onChange={handleChange}
            maxLength={255}
            disabled={enviando}
            aria-describedby="perfil-aviso-email"
            required
          />
        </div>

        <div className="admin-form-group">
          <label htmlFor="telefone">
            Telefone{' '}
            <span className="admin-form-obrigatorio">
              *
            </span>
          </label>

          <input
            id="telefone"
            name="telefone"
            type="tel"
            autoComplete="tel"
            placeholder="(31) 99999-9999"
            value={dados.telefone}
            onChange={handleChange}
            maxLength={20}
            disabled={enviando}
            required
          />
        </div>

        <div
          className="perfil-aviso"
          id="perfil-aviso-email"
        >
          <Info size={20} aria-hidden="true" />

          <span>
            Caso altere seu e-mail, utilize o novo
            endereço nos próximos acessos.
          </span>
        </div>

        <div className="admin-form-acoes">
          <Link
            to="/painel"
            className="admin-button admin-button-outline"
          >
            Cancelar
          </Link>

          <button
            type="submit"
            className="admin-button admin-button-primary"
            disabled={enviando}
          >
            {enviando ? (
              <>
                <LoaderCircle
                  size={18}
                  className="admin-loading-icon"
                  aria-hidden="true"
                />
                Salvando...
              </>
            ) : (
              <>
                <Save size={18} aria-hidden="true" />
                Salvar alterações
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
