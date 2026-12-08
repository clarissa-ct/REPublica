
export default function IndicadorCard({
  icone: Icone,
  valor,
  titulo,
  cor = 'azul'
}) {
  return (
    <article className="indicador-card">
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
