
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

import {
  ArrowLeft,
  LoaderCircle,
  CircleAlert,
  RefreshCw
} from 'lucide-react'

import { vagaService } from '../services/vagaService'
import { republicaService } from '../services/republicaService'

import VagaForm from '../components/VagaForm/VagaForm'

import '../styles/admin.css'

export default function EditarVaga() {
  const { id } = useParams()

  return <EditarVagaConteudo key={id} id={id} />
}

function EditarVagaConteudo({ id }) {
  const navigate = useNavigate()

  const [vaga, setVaga] = useState(null)
  const [republicas, setRepublicas] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erroConsulta, setErroConsulta] = useState('')
  const [erroSalvar, setErroSalvar] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    let ativo = true

    async function carregarDados() {
      try {
        const [dadosVaga, dadosRepublicas] =
          await Promise.all([
            vagaService.buscarPorId(id),
            republicaService.listar()
          ])

        if (ativo) {
          setVaga(dadosVaga.vaga)
          setRepublicas(dadosRepublicas.republicas)
        }
      } catch (error) {
        if (ativo) {
          setErroConsulta(
            error.message ||
            'Não foi possível carregar a vaga.'
          )
        }
      } finally {
        if (ativo) {
          setCarregando(false)
        }
      }
    }

    carregarDados()

    return () => {
      ativo = false
    }
  }, [id, tentativa])

  function handleTentarNovamente() {
    setCarregando(true)
    setErroConsulta('')
    setTentativa(anterior => anterior + 1)
  }

  async function handleSalvar(dados) {
    if (enviando) return

    setEnviando(true)
    setErroSalvar('')

    try {
      await vagaService.atualizar(id, dados)

      navigate('/painel/vagas', {
        replace: true
      })
    } catch (error) {
      setErroSalvar(
        error.message ||
        'Não foi possível atualizar a vaga.'
      )
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="container admin-page">
      <Link
        to="/painel/vagas"
        className="admin-voltar"
      >
        <ArrowLeft size={18} aria-hidden="true" />
        Voltar para minhas vagas
      </Link>

      <header className="admin-header">
        <div>
          <h1 className="admin-title">
            Editar vaga
          </h1>

          <p className="admin-description">
            Atualize as informações do seu
            anúncio de vaga.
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

          <p>Carregando informações da vaga...</p>
        </div>
      ) : erroConsulta ? (
        <div className="admin-estado admin-estado-erro">
          <CircleAlert size={40} aria-hidden="true" />

          <div role="alert">
            <h2>Não foi possível carregar a vaga</h2>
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
      ) : vaga ? (
        <VagaForm
          republicas={republicas}
          dadosIniciais={vaga}
          onSalvar={handleSalvar}
          enviando={enviando}
          erro={erroSalvar}
          textoBotao="Salvar alterações"
        />
      ) : (
        <div className="admin-estado">
          <CircleAlert size={40} aria-hidden="true" />

          <h2>Vaga não encontrada</h2>

          <Link
            to="/painel/vagas"
            className="admin-button admin-button-primary"
          >
            Voltar para minhas vagas
          </Link>
        </div>
      )}
    </div>
  )
}
