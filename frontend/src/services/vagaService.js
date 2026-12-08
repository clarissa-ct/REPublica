
import { api } from './api'

export const vagaService = {
  listar() {
    return api('/vagas')
  },

  buscarPorId(id) {
    return api(`/vagas/${id}`)
  },

  cadastrar(dados) {
    return api('/vagas', {
      method: 'POST',
      body: dados,
    })
  },

  atualizar(id, dados) {
    return api(`/vagas/${id}`, {
      method: 'PUT',
      body: dados,
    })
  },

  alterarSituacao(id, situacao) {
    return api(`/vagas/${id}/situacao`, {
      method: 'PATCH',
      body: { situacao },
    })
  },

  excluir(id) {
    return api(`/vagas/${id}`, {
      method: 'DELETE',
    })
  },

  listarPublicas(filtros = {}) {
    const params = new URLSearchParams()

    Object.entries(filtros).forEach(([chave, valor]) => {
      if (valor === '' || valor === null || valor === undefined) {
        return
      }

      if (Array.isArray(valor)) {
        valor.forEach((item) => params.append(chave, item))
      } else {
        params.set(chave, valor)
      }
    })

    const query = params.toString()

    return api(`/publico/vagas${query ? `?${query}` : ''}`)
  },

  buscarPublicaPorId(id) {
    return api(`/publico/vagas/${id}`)
  },
}
