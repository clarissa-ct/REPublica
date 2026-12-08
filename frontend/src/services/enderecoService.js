import { api } from './api'

export const enderecoService = {

  consultarCep(cep) {
    return api(
      `/enderecos/cep/${encodeURIComponent(cep)}`
    )
  }

}
