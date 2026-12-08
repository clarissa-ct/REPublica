
import { Link } from 'react-router-dom'

import {
  BedDouble,
  MapPin,
  Pencil,
  Trash2,
  RefreshCw,
  CheckCircle,
  Circle,
  Contact,
  LoaderCircle
} from 'lucide-react'

const formatadorMoeda = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
})

export default function VagaAdminCard({
  vaga,
  nomeRepublica,
  onAlterarSituacao,
  onExcluir,
  processando = false
}) {
  const disponivel = vaga.situacao === 'disponivel'

  const novaSituacao = disponivel
    ? 'ocupada'
    : 'disponivel'

  const caracteristicas = vaga.caracteristicas || []

  const quantidade = Number(vaga.quantidade)

  const valorFormatado = formatadorMoeda.format(
    Number(vaga.valor)
  )

  const titulo =
    vaga.republica_nome ||
    nomeRepublica ||
    `República #${vaga.republica_id}`

  return (
    <article
      className="admin-card"
      aria-busy={processando}
    >
      <div className="admin-vaga-header">
        <div className="admin-card-header">
          <div
            className="admin-card-icon"
            aria-hidden="true"
          >
            <BedDouble size={24} />
          </div>

          <div>
            <h2 className="admin-card-title">
              {titulo}
            </h2>

            <div className="admin-card-localizacao">
              <MapPin size={16} aria-hidden="true" />

              <span>
                {vaga.bairro}
                {vaga.endereco &&
                  ` — ${vaga.endereco}`}
              </span>
            </div>
          </div>
        </div>

        <span
          className={`admin-vaga-situacao ${
            disponivel
              ? 'admin-vaga-disponivel'
              : 'admin-vaga-ocupada'
          }`}
        >
          {disponivel ? (
            <CheckCircle size={14} aria-hidden="true" />
          ) : (
            <Circle size={14} aria-hidden="true" />
          )}

          {disponivel ? 'Disponível' : 'Ocupada'}
        </span>
      </div>

      <div className="admin-vaga-informacoes">
        <strong className="admin-vaga-valor">
          {valorFormatado}
        </strong>

        <span className="admin-vaga-quantidade">
          <BedDouble size={18} aria-hidden="true" />

          {quantidade === 1
            ? '1 vaga cadastrada'
            : `${quantidade} vagas cadastradas`}
        </span>
      </div>

      <p className="admin-card-descricao">
        {vaga.descricao}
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

      {vaga.contato && (
        <div className="admin-vaga-contato">
          <Contact size={18} aria-hidden="true" />

          <span>
            Contato: {vaga.contato}
          </span>
        </div>
      )}

      <div className="admin-card-acoes">
        <button
          type="button"
          className={`admin-button ${
            disponivel
              ? 'admin-button-warning'
              : 'admin-button-success'
          }`}
          disabled={processando || !onAlterarSituacao}
          onClick={() =>
            onAlterarSituacao(vaga.id, novaSituacao)
          }
        >
          {processando ? (
            <LoaderCircle
              size={16}
              className="admin-loading-icon"
              aria-hidden="true"
            />
          ) : (
            <RefreshCw size={16} aria-hidden="true" />
          )}

          {disponivel
            ? 'Marcar como ocupada'
            : 'Marcar como disponível'}
        </button>

        {!processando && (
          <Link
            to={`/painel/vagas/${vaga.id}/editar`}
            className="admin-button admin-button-outline"
            aria-label={`Editar anúncio de ${titulo}`}
          >
            <Pencil size={16} aria-hidden="true" />
            Editar
          </Link>
        )}

        <button
          type="button"
          className="admin-button admin-button-danger"
          disabled={processando || !onExcluir}
          onClick={() => onExcluir(vaga)}
          aria-label={`Excluir anúncio de ${titulo}`}
        >
          <Trash2 size={16} aria-hidden="true" />
          Excluir
        </button>
      </div>
    </article>
  )
}
