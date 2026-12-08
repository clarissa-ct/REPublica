
import { api } from './api'

export const republicaService = {
  listar() {
    return api('/republicas')
  },

  buscarPorId(id) {
    return api(`/republicas/${id}`)
  },

  cadastrar(dados) {
    return api('/republicas', {
      method: 'POST',
      body: dados,
    })
  },

  atualizar(id, dados) {
    return api(`/republicas/${id}`, {
      method: 'PUT',
      body: dados,
    })
  },
}
