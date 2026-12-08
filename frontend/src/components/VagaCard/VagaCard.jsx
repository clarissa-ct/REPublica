
import { Link } from 'react-router-dom'
import { House, MapPin, ArrowRight } from 'lucide-react'

function formatarValor(valor) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(Number(valor))
}

export default function VagaCard({ vaga }) {
  const caracteristicas = Array.isArray(vaga.caracteristicas)
    ? vaga.caracteristicas
    : []

  const quantidade = Number(vaga.quantidade)

  return (
    <article className="vaga-card">
      <div className="vaga-card-cover">
        <House size={56} aria-hidden="true" />
      </div>

      <div className="vaga-card-content">
        <div className="vaga-card-header">
          <span className="vaga-status">
            Disponível
          </span>

          <span className="vaga-quantidade">
            {quantidade} {quantidade === 1 ? 'vaga' : 'vagas'}
          </span>
        </div>

        <h3 className="vaga-nome">
          {vaga.republica_nome}
        </h3>

        <p className="vaga-localizacao">
          <MapPin size={16} aria-hidden="true" />
          {vaga.bairro}
        </p>

        <p className="vaga-valor">
          {formatarValor(vaga.valor)}
        </p>

        {vaga.descricao && (
          <p className="vaga-descricao">
            {vaga.descricao}
          </p>
        )}

        {caracteristicas.length > 0 && (
          <div className="vaga-caracteristicas">
            {caracteristicas.slice(0, 4).map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="vaga-tag"
              >
                {item}
              </span>
            ))}

            {caracteristicas.length > 4 && (
              <span className="vaga-tag">
                +{caracteristicas.length - 4}
              </span>
            )}
          </div>
        )}

        <Link
          to={`/vagas/${vaga.id}`}
          className="vaga-details-button"
          aria-label={`Ver detalhes da vaga em ${vaga.republica_nome}`}
        >
          Ver detalhes
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
