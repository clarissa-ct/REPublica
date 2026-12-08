
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function PainelAcaoCard({
  icone: Icone,
  titulo,
  descricao,
  destino,
  textoAcao = 'Acessar'
}) {
  return (
    <Link
      to={destino}
      className="painel-acao-card"
    >
      <div
        className="painel-acao-icon"
        aria-hidden="true"
      >
        <Icone size={24} />
      </div>

      <h3>{titulo}</h3>

      <p>{descricao}</p>

      <span className="painel-acao-link">
        {textoAcao}
        <ArrowRight size={16} aria-hidden="true" />
      </span>
    </Link>
  )
}
