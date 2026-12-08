
import { Link } from 'react-router-dom'
import { House, MapPin, Pencil } from 'lucide-react'

export default function RepublicaCard({ republica }) {
  const caracteristicas = republica.caracteristicas || []

  return (
    <article className="admin-card">
      <div className="admin-card-header">
        <div
          className="admin-card-icon"
          aria-hidden="true"
        >
          <House size={24} />
        </div>

        <div>
          <h2 className="admin-card-title">
            {republica.nome}
          </h2>

          <div className="admin-card-localizacao">
            <MapPin size={16} aria-hidden="true" />

            <span>
              {republica.bairro}
              {republica.endereco &&
                ` — ${republica.endereco}`}
            </span>
          </div>
        </div>
      </div>

      <p className="admin-card-descricao">
        {republica.descricao}
      </p>

      {caracteristicas.length > 0 && (
        <div className="admin-caracteristicas">
          {caracteristicas.map(caracteristica => (
            <span
              key={caracteristica}
              className="admin-caracteristica"
            >
              {caracteristica}
            </span>
          ))}
        </div>
      )}

      <div className="admin-card-acoes">
        <Link
          to={`/painel/republicas/${republica.id}/editar`}
          className="admin-button admin-button-outline"
          aria-label={`Editar ${republica.nome}`}
        >
          <Pencil size={16} aria-hidden="true" />
          Editar república
        </Link>
      </div>
    </article>
  )
}
