
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { House, Menu, X, LogOut, UserRound } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import './Header.css'

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false)
  const [saindo, setSaindo] = useState(false)
  const [erro, setErro] = useState('')

  const { usuario, autenticado, carregando, logout } = useAuth()
  const navigate = useNavigate()

  function fecharMenu() {
    setMenuAberto(false)
  }

  async function handleLogout() {
    setSaindo(true)
    setErro('')

    try {
      await logout()
      fecharMenu()
      navigate('/')
    } catch (error) {
      setErro(error.message)
    } finally {
      setSaindo(false)
    }
  }

  return (
    <header className="header">
      <div className="container header-container">
        <Link
          to="/"
          className="header-logo"
          onClick={fecharMenu}
        >
          <House
            className="brand-icon"
            size={32}
            aria-hidden="true"
          />

          <span className="brand-name">
            <span className="brand-re">RE</span>Publica
          </span>
        </Link>

        <button
          type="button"
          className="header-menu-button"
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuAberto}
          aria-controls="header-navigation"
        >
          {menuAberto ? <X /> : <Menu />}
        </button>

        <nav
          id="header-navigation"
          aria-label="Navegação principal"
          className={`header-nav ${menuAberto ? 'open' : ''}`}
        >
          <NavLink to="/" end onClick={fecharMenu}>
            Início
          </NavLink>

          {!carregando && (
            autenticado ? (
              <>
                <NavLink
                  to="/painel"
                  onClick={fecharMenu}
                >
                  Meu painel
                </NavLink>

                <span className="header-user">
                  <UserRound size={18} aria-hidden="true" />
                  {usuario?.nome}
                </span>

                <button
                  type="button"
                  className="header-logout"
                  onClick={handleLogout}
                  disabled={saindo}
                >
                  <LogOut size={18} aria-hidden="true" />
                  {saindo ? 'Saindo...' : 'Sair'}
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  onClick={fecharMenu}
                >
                  Entrar
                </NavLink>

                <Link
                  to="/cadastro"
                  className="header-register"
                  onClick={fecharMenu}
                >
                  Cadastrar
                </Link>
              </>
            )
          )}
        </nav>
      </div>

      {erro && (
        <p className="container header-error" role="alert">
          {erro}
        </p>
      )}
    </header>
  )
}
