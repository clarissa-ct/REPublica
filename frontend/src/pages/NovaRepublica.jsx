
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

import { republicaService } from '../services/republicaService'
import RepublicaForm from '../components/RepublicaForm/RepublicaForm'

import '../styles/admin.css'

export default function NovaRepublica() {
  const navigate = useNavigate()

  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState('')

  async function handleSalvar(dados) {
    if (enviando) return

    setEnviando(true)
    setErro('')

    try {
      await republicaService.cadastrar(dados)

      navigate('/painel/republicas', {
        replace: true
      })
    } catch (error) {
      setErro(
        error.message ||
        'Não foi possível cadastrar a república.'
      )
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="container admin-page">
      <Link
        to="/painel/republicas"
        className="admin-voltar"
      >
        <ArrowLeft size={18} aria-hidden="true" />
        Voltar para minhas repúblicas
      </Link>

      <header className="admin-header">
        <div>
          <h1 className="admin-title">
            Nova república
          </h1>

          <p className="admin-description">
            Preencha as informações da sua
            moradia estudantil.
          </p>
        </div>
      </header>

      <RepublicaForm
        onSalvar={handleSalvar}
        enviando={enviando}
        erro={erro}
        textoBotao="Cadastrar república"
      />
    </div>
  )
}
