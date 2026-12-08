
import { useEffect, useState } from 'react'
import { House } from 'lucide-react'

import VagaFiltros from '../components/VagaFiltros/VagaFiltros'
import VagaResultados from '../components/VagaResultados/VagaResultados'

import { vagaService } from '../services/vagaService'

import '../styles/home.css'

export default function Home() {
  const [filtros, setFiltros] = useState({
    ordenacao: 'mais_recente',
  })

  const [vagas, setVagas] = useState([])
  const [total, setTotal] = useState(0)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    let ativo = true

    async function carregarVagas() {
      try {
        const resposta = await vagaService.listarPublicas(
          filtros
        )

        if (ativo) {
          setVagas(resposta.vagas)
          setTotal(resposta.total)
        }
      } catch (error) {
        if (ativo) {
          setErro(
            error.message ||
              'Não foi possível carregar as vagas.'
          )
        }
      } finally {
        if (ativo) {
          setCarregando(false)
        }
      }
    }

    carregarVagas()

    return () => {
      ativo = false
    }
  }, [filtros])

  function handleBuscar(novosFiltros) {
    setCarregando(true)
    setErro('')
    setVagas([])
    setTotal(0)
    setFiltros({ ...novosFiltros })
  }

  function handleTentarNovamente() {
    handleBuscar(filtros)
  }

  return (
    <main>
      <section className="home-hero">
        <div className="hero-content">
          <div className="hero-icon">
            <House size={36} aria-hidden="true" />
          </div>

          <h1 className="hero-title">
            Encontre sua próxima república
          </h1>

          <p className="hero-description">
            O República Conecta aproxima estudantes e
            responsáveis por repúblicas, facilitando a
            busca por oportunidades de moradia estudantil
            de forma simples e rápida.
          </p>
        </div>
      </section>

      <VagaFiltros onBuscar={handleBuscar} />

      <section
        className="container home-results"
        aria-busy={carregando}
      >
        <div className="results-header">
          <div>
            <h2 className="results-title">
              Vagas disponíveis
            </h2>

            {!carregando && !erro && (
              <p className="results-count" role="status">
                {total}{' '}
                {total === 1
                  ? 'anúncio encontrado'
                  : 'anúncios encontrados'}
              </p>
            )}
          </div>
        </div>

        <VagaResultados
          vagas={vagas}
          carregando={carregando}
          erro={erro}
          onTentarNovamente={handleTentarNovamente}
        />
      </section>
    </main>
  )
}
