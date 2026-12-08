
import {
  LoaderCircle,
  SearchX,
  CircleAlert,
  RefreshCw,
} from 'lucide-react'

import VagaCard from '../VagaCard/VagaCard'

export default function VagaResultados({
  vagas,
  carregando,
  erro,
  onTentarNovamente,
}) {
  if (carregando) {
    return (
      <div className="results-state" role="status">
        <LoaderCircle
          size={48}
          className="state-icon loading-icon"
          aria-hidden="true"
        />

        <h3>Carregando vagas...</h3>

        <p>
          Estamos buscando oportunidades de moradia
          para você.
        </p>
      </div>
    )
  }

  if (erro) {
    return (
      <div className="results-state">
        <CircleAlert
          size={48}
          className="state-error-icon"
          aria-hidden="true"
        />

        <h3>Não foi possível carregar as vagas</h3>

        <p role="alert">{erro}</p>

        <button
          type="button"
          className="search-button"
          onClick={onTentarNovamente}
        >
          <RefreshCw size={18} aria-hidden="true" />
          Tentar novamente
        </button>
      </div>
    )
  }

  if (vagas.length === 0) {
    return (
      <div className="results-state" role="status">
        <SearchX
          size={48}
          className="state-empty-icon"
          aria-hidden="true"
        />

        <h3>Nenhuma vaga encontrada</h3>

        <p>
          No momento, não encontramos vagas que
          correspondam à sua busca.
        </p>

        <p>
          Experimente alterar ou limpar os filtros
          para encontrar outras oportunidades.
        </p>
      </div>
    )
  }

  return (
    <div className="vagas-grid">
      {vagas.map((vaga) => (
        <VagaCard key={vaga.id} vaga={vaga} />
      ))}
    </div>
  )
}
