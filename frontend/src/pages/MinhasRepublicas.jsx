
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import {
  ArrowLeft,
  House,
  Plus,
  LoaderCircle,
  CircleAlert,
  RefreshCw
} from 'lucide-react'

import { republicaService } from '../services/republicaService'
import RepublicaCard from '../components/RepublicaCard/RepublicaCard'

import '../styles/admin.css'

export default function MinhasRepublicas() {
  const [republicas, setRepublicas] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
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
          setErro(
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
    setErro('')
    setRepublicas([])
    setTentativa(anterior => anterior + 1)
  }

  return (
    <div className="container admin-page">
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
            Minhas repúblicas
          </h1>

          <p className="admin-description">
            Cadastre, consulte e edite suas
            repúblicas estudantis.
          </p>
        </div>

        <Link
          to="/painel/republicas/nova"
          className="admin-button admin-button-primary"
        >
          <Plus size={18} aria-hidden="true" />
          Nova república
        </Link>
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
      ) : erro ? (
        <div className="admin-estado admin-estado-erro">
          <CircleAlert size={40} aria-hidden="true" />

          <div role="alert">
            <h2>Não foi possível carregar as repúblicas</h2>
            <p>{erro}</p>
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
            Cadastre sua primeira república para
            começar a anunciar vagas.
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
        <section aria-label="Repúblicas cadastradas">
          <p className="admin-contador">
            {republicas.length === 1
              ? '1 república cadastrada'
              : `${republicas.length} repúblicas cadastradas`}
          </p>

          <div className="admin-lista admin-lista-republicas">
            {republicas.map(republica => (
              <RepublicaCard
                key={republica.id}
                republica={republica}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
