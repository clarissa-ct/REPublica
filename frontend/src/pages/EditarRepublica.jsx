
import { useEffect, useState } from 'react'

import {
  Link,
  useNavigate,
  useParams
} from 'react-router-dom'

import {
  ArrowLeft,
  LoaderCircle,
  CircleAlert,
  RefreshCw
} from 'lucide-react'

import { republicaService } from '../services/republicaService'
import RepublicaForm from '../components/RepublicaForm/RepublicaForm'

import '../styles/admin.css'

function EditarRepublicaConteudo({ id }) {
  const navigate = useNavigate()

  const [republica, setRepublica] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erroConsulta, setErroConsulta] = useState('')
  const [erroSalvar, setErroSalvar] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    let ativo = true

    async function carregarRepublica() {
      try {
        const dados = await republicaService.buscarPorId(id)

        if (ativo) {
          setRepublica(dados.republica)
        }
      } catch (error) {
        if (ativo) {
          setErroConsulta(
            error.message ||
            'Não foi possível consultar a república.'
          )
        }
      } finally {
        if (ativo) {
          setCarregando(false)
        }
      }
    }

    carregarRepublica()

    return () => {
      ativo = false
    }
  }, [id, tentativa])

  function handleTentarNovamente() {
    setCarregando(true)
    setErroConsulta('')
    setRepublica(null)
    setTentativa(anterior => anterior + 1)
  }

  async function handleSalvar(dados) {
    if (enviando) return

    setEnviando(true)
    setErroSalvar('')

    try {
      await republicaService.atualizar(id, dados)

      navigate('/painel/republicas', {
        replace: true
      })
    } catch (error) {
      setErroSalvar(
        error.message ||
        'Não foi possível atualizar a república.'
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
            Editar república
          </h1>

          <p className="admin-description">
            Atualize as informações da sua
            moradia estudantil.
          </p>
        </div>
      </header>

      {carregando ? (
        <div className="admin-estado" role="status">
          <LoaderCircle
            size={40}
            className="admin-loading-icon"
            aria-hidden="true"
          />

          <p>Carregando informações da república...</p>
        </div>
      ) : erroConsulta ? (
        <div className="admin-estado admin-estado-erro">
          <CircleAlert size={40} aria-hidden="true" />

          <div role="alert">
            <h2>Não foi possível carregar a república</h2>
            <p>{erroConsulta}</p>
          </div>

          <button
            type="button"
            className="admin-button admin-button-primary"
            onClick={handleTentarNovamente}
          >
            <RefreshCw size={16} aria-hidden="true" />
            Tentar novamente
          </button>
        </div>
      ) : republica ? (
        <RepublicaForm
          dadosIniciais={republica}
          onSalvar={handleSalvar}
          enviando={enviando}
          erro={erroSalvar}
          textoBotao="Salvar alterações"
        />
      ) : (
        <div className="admin-estado">
          <h2>República não encontrada</h2>
        </div>
      )}
    </div>
  )
}

export default function EditarRepublica() {
  const { id } = useParams()

  return (
    <EditarRepublicaConteudo
      key={id}
      id={id}
    />
  )
}
