
import { useEffect, useState } from 'react'
import { AuthContext } from './AuthContext'
import { authService } from '../services/authService'

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erroSessao, setErroSessao] = useState('')

  useEffect(() => {
    let ativo = true

    async function verificarSessao() {
      try {
        const dados = await authService.obterPerfil()

        if (ativo) {
          setUsuario(dados.responsavel)
        }
      } catch (error) {
        if (ativo) {
          setUsuario(null)

          if (error.status !== 401) {
            setErroSessao(
              'Não foi possível verificar a sessão.'
            )
          }
        }
      } finally {
        if (ativo) {
          setCarregando(false)
        }
      }
    }

    verificarSessao()

    return () => {
      ativo = false
    }
  }, [])

  async function login(dados) {
    const resposta = await authService.login(dados)
    setUsuario(resposta.responsavel)
    setErroSessao('')
    return resposta
  }

  async function cadastrar(dados) {
    return authService.cadastrar(dados)
  }

  async function logout() {
    await authService.logout()
    setUsuario(null)
  }

  async function atualizarPerfil(dados) {
    const resposta = await authService.atualizarPerfil(dados)
    setUsuario(resposta.responsavel)
    return resposta
  }

  return (
    <AuthContext.Provider
      value={{
        usuario,
        carregando,
        erroSessao,
        autenticado: Boolean(usuario),
        login,
        cadastrar,
        logout,
        atualizarPerfil,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
