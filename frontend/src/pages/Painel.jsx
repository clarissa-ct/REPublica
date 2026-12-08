
import { useEffect, useState } from 'react'

import {
  House,
  ClipboardList,
  BedDouble,
  CheckCircle,
  UserRound,
  LoaderCircle,
  CircleAlert,
  RefreshCw,
  LayoutDashboard,
  Plus
} from 'lucide-react'

import { useAuth } from '../hooks/useAuth'

import { republicaService } from '../services/republicaService'
import { vagaService } from '../services/vagaService'

import IndicadorCard from '../components/IndicadorCard/IndicadorCard'
import PainelAcaoCard from '../components/PainelAcaoCard/PainelAcaoCard'
import { Link } from 'react-router-dom'

import '../styles/painel.css'

export default function Painel() {
  const { usuario } = useAuth()

  const [indicadores, setIndicadores] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    let ativo = true

    async function carregarIndicadores() {
      try {
        const [dadosRepublicas, dadosVagas] =
          await Promise.all([
            republicaService.listar(),
            vagaService.listar()
          ])

        const republicas = dadosRepublicas.republicas
        const vagas = dadosVagas.vagas

        const vagasDisponiveis = vagas
          .filter(vaga => vaga.situacao === 'disponivel')
          .reduce(
            (total, vaga) => total + Number(vaga.quantidade),
            0
          )

        const anunciosOcupados = vagas.filter(
          vaga => vaga.situacao === 'ocupada'
        ).length

        if (ativo) {
          setIndicadores({
            totalRepublicas: republicas.length,
            totalAnuncios: vagas.length,
            vagasDisponiveis,
            anunciosOcupados
          })
        }
      } catch (error) {
        if (ativo) {
          setErro(
            error.message ||
            'Não foi possível carregar os indicadores.'
          )
        }
      } finally {
        if (ativo) {
          setCarregando(false)
        }
      }
    }

    carregarIndicadores()

    return () => {
      ativo = false
    }
  }, [tentativa])

  function handleTentarNovamente() {
  setCarregando(true)
  setErro('')
  setIndicadores(null)
  setTentativa(anterior => anterior + 1)
}

  return (
    <div className="container painel-page">
      <header className="painel-header">
        <div className="painel-header-content">
          <div className="painel-header-label">
            <LayoutDashboard
              size={16}
              aria-hidden="true"
            />
            Área do responsável
          </div>

          <h1 className="painel-title">
            Olá, {usuario?.nome?.trim().split(/\s+/)[0] || 'responsável'}!
          </h1>

          <p className="painel-description">
            Gerencie suas repúblicas e oportunidades
            de moradia em um único lugar.
          </p>

          <div className="painel-header-acoes">

            <Link
              to="/painel/republicas/nova"
              className="painel-button-primary"
            >
              <Plus size={20} aria-hidden="true" />
              Nova república
            </Link>

            <Link
              to="/painel/vagas/nova"
              className="painel-button-outline"
            >
              <Plus size={20} aria-hidden="true" />
              Nova vaga
            </Link>

          </div>

        </div>

        <div
          className="painel-header-decoration"
          aria-hidden="true"
        >
          <House size={150} strokeWidth={0.8} />
        </div>

      </header>

{carregando && (
  <div className="painel-status" role="status">
    <LoaderCircle
      size={22}
      className="painel-loading-icon"
      aria-hidden="true"
    />

    <span>Carregando indicadores...</span>
  </div>
)}

{erro && (
  <div className="painel-status painel-status-erro">
    <CircleAlert size={22} aria-hidden="true" />

    <div className="painel-status-conteudo">
      <div role="alert">
        <strong>
          Não foi possível carregar os indicadores.
        </strong>

        <p>{erro}</p>
      </div>

      <button
        type="button"
        className="painel-retry-button"
        onClick={handleTentarNovamente}
      >
        <RefreshCw size={16} aria-hidden="true" />
        Tentar novamente
      </button>
    </div>
  </div>
)}

    <h2 className="painel-section-title">Visão geral</h2>
      <section
        className="painel-indicadores"
        aria-label="Indicadores do painel"
        aria-busy={carregando}
      >
        <IndicadorCard
          icone={House}
          valor={indicadores?.totalRepublicas ?? '—'}
          titulo="Minhas repúblicas"
          cor="neutro"
        />

        <IndicadorCard
          icone={ClipboardList}
          valor={indicadores?.totalAnuncios ?? '—'}
          titulo="Anúncios cadastrados"
          cor="neutro"
        />

        <IndicadorCard
          icone={BedDouble}
          valor={indicadores?.vagasDisponiveis ?? '—'}
          titulo="Vagas disponíveis"
          cor="verde"
        />

        <IndicadorCard
          icone={CheckCircle}
          valor={indicadores?.anunciosOcupados ?? '—'}
          titulo="Anúncios ocupados"
          cor="cinza"
        />

      </section>

      <section aria-labelledby="gerenciamento-titulo">
        <h2
          id="gerenciamento-titulo"
          className="painel-section-title"
        >
          Gerenciamento
        </h2>

        <div className="painel-acoes">
          <PainelAcaoCard
            icone={House}
            titulo="Minhas repúblicas"
            descricao="Cadastre, consulte e edite suas repúblicas estudantis."
            destino="/painel/republicas"
            textoAcao="Gerenciar repúblicas"
          />

          <PainelAcaoCard
            icone={BedDouble}
            titulo="Minhas vagas"
            descricao="Cadastre e gerencie seus anúncios e disponibilidades."
            destino="/painel/vagas"
            textoAcao="Gerenciar vagas"
          />

          <PainelAcaoCard
            icone={UserRound}
            titulo="Meu perfil"
            descricao="Consulte e atualize suas informações pessoais."
            destino="/painel/perfil"
            textoAcao="Editar perfil"
          />
        </div>
      </section>
    </div>
  )
}
