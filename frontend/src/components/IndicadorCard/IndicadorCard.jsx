export default function IndicadorCard({
  icone: Icone,
  valor,
  titulo,
  cor = 'neutro'
}) {
  return (
    <article
      className={`indicador-card indicador-card-${cor}`}
    >
      <div
        className={`indicador-icon indicador-${cor}`}
        aria-hidden="true"
      >
        <Icone size={24} />
      </div>

      <strong className="indicador-valor">
        {valor}
      </strong>

      <span className="indicador-label">
        {titulo}
      </span>
    </article>
  )
}
