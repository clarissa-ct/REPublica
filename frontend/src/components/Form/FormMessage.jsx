
export default function FormMessage({
  mensagem,
  tipo = 'error',
}) {
  if (!mensagem) {
    return null
  }

  return (
    <p
      className={`auth-${tipo}`}
      role={tipo === 'error' ? 'alert' : 'status'}
    >
      {mensagem}
    </p>
  )
}
