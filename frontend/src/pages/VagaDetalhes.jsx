
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import {
  House,
  ArrowLeft,
  MapPin,
  FileText,
  ListChecks,
  ClipboardList,
  Phone,
  LoaderCircle,
  CircleAlert,
  RefreshCw,
} from 'lucide-react'

import { vagaService } from '../services/vagaService'

import '../styles/home.css'
import '../styles/vagaDetalhes.css'

function formatarValor(valor) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(Number(valor))
}

function SecaoDetalhes({ titulo, icone, conteudo }) {
  if (!conteudo || (
    Array.isArray(conteudo) && conteudo.length === 0
  )) {
    return null
  }

  return (
    <section className="detalhes-card">
      <h2>
        {icone}
        {titulo}
      </h2>

      {Array.isArray(conteudo) ? (
        <ul className="detalhes-lista">
          {conteudo.map((item, index) => (
            <li key={`${item}-${index}`}>
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p>{conteudo}</p>
      )}
    </section>
  )
}

export default function VagaDetalhes() {
  const { id } = useParams()

  return <DetalhesConteudo key={id} id={id} />
}

function DetalhesConteudo({ id }) {
  const [vaga, setVaga] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [statusErro, setStatusErro] = useState(null)
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    let ativo = true

    async function carregarVaga() {
      try {
        const resposta =
          await vagaService.buscarPublicaPorId(id)

        if (ativo) {
          setVaga(resposta.vaga)
        }
      } catch (error) {
        if (ativo) {
          setErro(
            error.message ||
              'Não foi possível carregar a vaga.'
          )

          setStatusErro(error.status)
        }
      } finally {
        if (ativo) {
          setCarregando(false)
        }
      }
    }

    carregarVaga()

    return () => {
      ativo = false
    }
  }, [id, tentativa])

  function tentarNovamente() {
    setCarregando(true)
    setErro('')
    setStatusErro(null)
    setTentativa((anterior) => anterior + 1)
  }

  return (
    <main className="container detalhes-page">
      <Link to="/" className="detalhes-voltar">
        <ArrowLeft size={20} aria-hidden="true" />
        Voltar para as vagas
      </Link>

      {carregando ? (
        <div className="results-state" role="status">
          <LoaderCircle
            size={48}
            className="state-icon loading-icon"
            aria-hidden="true"
          />

          <h3>Carregando detalhes...</h3>

          <p>Buscando informações da vaga.</p>
        </div>
      ) : erro || !vaga ? (
        <div className="results-state">
          <CircleAlert
            size={48}
            className="state-error-icon"
            aria-hidden="true"
          />

          <h3>
            {statusErro === 404
              ? 'Vaga indisponível'
              : 'Não foi possível carregar a vaga'}
          </h3>

          <p role="alert">
            {erro || 'Vaga não encontrada.'}
          </p>

          {statusErro !== 404 && statusErro !== 400 && (
            <button
              type="button"
              className="search-button"
              onClick={tentarNovamente}
            >
              <RefreshCw size={18} aria-hidden="true" />
              Tentar novamente
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="detalhes-cover">
            <House size={88} aria-hidden="true" />
          </div>

          <header className="detalhes-header">
            <div>
              <span className="vaga-status">
                Disponível
              </span>
            </div>

            <h1>{vaga.republica_nome}</h1>

            <p className="detalhes-localizacao">
              <MapPin size={20} aria-hidden="true" />
              {vaga.bairro}
              {vaga.endereco && ` — ${vaga.endereco}`}
            </p>
            {vaga.updated_at && (
              <p className="detalhes-atualizacao">
                Atualizado em{' '}
                {new Date(vaga.updated_at).toLocaleDateString('pt-BR')}
              </p>
            )}
          </header>

        <div className="detalhes-layout">
          <div className="detalhes-conteudo">
            <SecaoDetalhes
              titulo="Sobre a vaga"
              icone={<FileText size={22} aria-hidden="true" />}
              conteudo={vaga.descricao}
            />

            <SecaoDetalhes
              titulo="Sobre a república"
              icone={<House size={22} aria-hidden="true" />}
              conteudo={vaga.republica_descricao}
            />

            <SecaoDetalhes
              titulo="Características da vaga"
              icone={<ListChecks size={22} aria-hidden="true" />}
              conteudo={vaga.caracteristicas}
            />

            <SecaoDetalhes
              titulo="Características da república"
              icone={<ListChecks size={22} aria-hidden="true" />}
              conteudo={vaga.republica_caracteristicas}
            />

            <SecaoDetalhes
              titulo="Regras da vaga"
              icone={<ClipboardList size={22} aria-hidden="true" />}
              conteudo={vaga.regras}
            />

            <SecaoDetalhes
              titulo="Regras da república"
              icone={<ClipboardList size={22} aria-hidden="true" />}
              conteudo={vaga.republica_regras}
            />
          </div>
            <aside className="detalhes-resumo">

              <div className="detalhes-card detalhes-resumo-card">

                <p className="detalhes-resumo-label">
                  Valor da vaga
                </p>

                <strong className="detalhes-valor">
                  {formatarValor(vaga.valor)}
                </strong>

                <div className="detalhes-divisor" />

                <p className="detalhes-resumo-label">
                  Disponibilidade
                </p>

                <strong className="detalhes-quantidade">
                  {vaga.quantidade}{' '}
                  {Number(vaga.quantidade) === 1
                    ? 'vaga'
                    : 'vagas'}
                </strong>
                  
                <div className="detalhes-divisor" />
                  
                <div className="detalhes-contato">
                  
                  <h2>
                    <Phone size={20} aria-hidden="true" />
                    Contato
                  </h2>
                  
                  <p className="detalhes-contato-descricao">
                    Entre em contato com o responsável
                    para saber mais sobre a vaga.
                  </p>
                  
                  <strong className="detalhes-contato-valor">
                    {vaga.contato || 'Contato não informado.'}
                  </strong>
                  
                  {vaga.contato && (
                    <a
                      className="detalhes-contato-button"
                      href={
                        vaga.contato.includes('@')
                          ? `mailto:${vaga.contato}`
                          : `tel:${vaga.contato.replace(/[^\d+]/g, '')}`
                      }
                    >
                      <Phone size={18} aria-hidden="true" />
                      Entrar em contato
                    </a>
                  )}

                </div>
                
              </div>
                
              <p className="detalhes-aviso">
                O REPublica facilita a divulgação de vagas.
                As negociações são realizadas diretamente
                entre os interessados.
              </p>
                
            </aside>
                
          </div>

        </>
      )}
    </main>
  )
}
