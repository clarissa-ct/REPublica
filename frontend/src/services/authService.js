
import { api } from './api'

export const authService = {
  cadastrar(dados) {
    return api('/auth/cadastro', {
      method: 'POST',
      body: dados,
    })
  },

  login(dados) {
    return api('/auth/login', {
      method: 'POST',
      body: dados,
    })
  },

  logout() {
    return api('/auth/logout', {
      method: 'POST',
    })
  },

  obterPerfil() {
    return api('/auth/me')
  },

  atualizarPerfil(dados) {
    return api('/auth/me', {
      method: 'PUT',
      body: dados,
    })
  },
}
