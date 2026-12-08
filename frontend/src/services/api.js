
const API_URL = '/api'

export async function api(endpoint, options = {}) {
  const { body, headers, ...config } = options

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...config,
    credentials: 'include',
    headers: {
      ...(body !== undefined
        ? { 'Content-Type': 'application/json' }
        : {}),
      ...headers,
    },
    ...(body !== undefined
      ? { body: JSON.stringify(body) }
      : {}),
  })

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    const error = new Error(
      data?.mensagem || 'Erro ao realizar a requisição.'
    )

    error.status = response.status

    throw error
  }

  return data
}
