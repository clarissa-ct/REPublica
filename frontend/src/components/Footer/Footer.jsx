
import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <img
              src="/images/logo.svg"
              alt="REPublica"
              className="footer-brand-logo"
            />
          </Link>

          <p>
            Conectando estudantes a oportunidades
            de moradia.
          </p>
        </div>

        <div className="footer-links">
          <h2>Navegação</h2>
          <Link to="/">Início</Link>
          <Link to="/login">Entrar</Link>
          <Link to="/cadastro">Cadastrar</Link>
          
          <Link to="/privacidade">
            Política de Privacidade
          </Link>
        </div>

        <div className="footer-about">
          <h2>Sobre o projeto</h2>
          <p>
            Projeto acadêmico desenvolvido para
            a disciplina de Sistemas Web.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>
            © {new Date().getFullYear()} República Conecta.
            Projeto acadêmico.
          </p>
        </div>
      </div>
    </footer>
  )
}
