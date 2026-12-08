
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import {
  ArrowLeft,
  House,
  Plus,
  LoaderCircle,
  CircleAlert,
  RefreshCw
} from 'lucide-react'

import { vagaService } from '../services/vagaService'
import { republicaService } from '../services/republicaService'

import VagaForm from '../components/VagaForm/VagaForm'

import '../styles/admin.css'

export default function NovaVaga() {
  const navigate = useNavigate()

  const [republicas, setRepublicas] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erroConsulta, setErroConsulta] = useState('')
  const [erroSalvar, setErroSalvar] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    let ativo = true

    async function carregarRepublicas() {
      try {
        const dados = await republicaService.listar()

        if (ativo) {
          setRepublicas(dados.republicas)
        }
      } catch (error) {
        if (ativo) {
          setErroConsulta(
            error.message ||
            'Não foi possível carregar as repúblicas.'
          )
        }
      } finally {
        if (ativo) {
          setCarregando(false)
        }
      }
    }

    carregarRepublicas()

    return () => {
      ativo = false
    }
  }, [tentativa])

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
      await vagaService.cadastrar(dados)

      navigate('/painel/vagas', {
        replace: true
      })
    } catch (error) {
      setErroSalvar(
        error.message ||
        'Não foi possível cadastrar a vaga.'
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
            Nova vaga
          </h1>

          <p className="admin-description">
            Preencha as informações para publicar
            um novo anúncio de vaga.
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

          <p>Carregando suas repúblicas...</p>
        </div>
      ) : erroConsulta ? (
        <div className="admin-estado admin-estado-erro">
          <CircleAlert size={40} aria-hidden="true" />

          <div role="alert">
            <h2>Não foi possível carregar as repúblicas</h2>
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
      ) : republicas.length === 0 ? (
        <div className="admin-estado">
          <House size={40} aria-hidden="true" />

          <h2>Nenhuma república cadastrada</h2>

          <p>
            Antes de anunciar uma vaga, você precisa
            cadastrar pelo menos uma república.
          </p>

          <Link
            to="/painel/republicas/nova"
            className="admin-button admin-button-primary"
          >
            <Plus size={18} aria-hidden="true" />
            Cadastrar república
          </Link>
        </div>
      ) : (
        <VagaForm
          republicas={republicas}
          onSalvar={handleSalvar}
          enviando={enviando}
          erro={erroSalvar}
          textoBotao="Cadastrar vaga"
        />
      )}
    </div>
  )
}
