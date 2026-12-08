
export function validarEmail(email) {
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const valor = email.trim()

  return emailValido.test(valor) && valor.length <= 255
}

export function validarTelefone(telefone) {
  const valor = telefone.trim()
  const numeros = valor.replace(/\D/g, '')

  return (
    /^\+?[\d\s()-]+$/.test(valor) &&
    numeros.length >= 10 &&
    numeros.length <= 15 &&
    valor.length <= 20
  )
}

export function validarSenha(senha) {
  const bytes = new TextEncoder().encode(senha).length

  return (
    senha.trim().length > 0 &&
    senha.length >= 8 &&
    bytes <= 72
  )
}

export function validarNome(nome) {
  const valor = nome.trim()

  return valor.length > 0 && valor.length <= 150
}
