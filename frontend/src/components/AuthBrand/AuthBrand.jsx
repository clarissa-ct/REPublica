import {
  House,
  Users,
  LayoutDashboard
} from 'lucide-react'

export default function AuthBrand() {
  return (
    <aside className="auth-brand">

      <img
        src="/images/logo.svg"
        alt="REPublica"
        className="auth-brand-logo"
      />

      <div className="auth-brand-content">

        <span className="auth-brand-label">
          Moradia estudantil
        </span>

        <h2 className="auth-brand-title">
          Mais que um lugar,
          <span> uma nova fase.</span>
        </h2>

        <p className="auth-brand-description">
          Conectamos estudantes e repúblicas para
          tornar a busca por moradia mais simples.
        </p>

        <div className="auth-benefits">

          <div className="auth-benefit">
            <House size={24} aria-hidden="true" />
            <span>Divulgue suas vagas</span>
          </div>

          <div className="auth-benefit">
            <Users size={24} aria-hidden="true" />
            <span>Conecte-se com estudantes</span>
          </div>

          <div className="auth-benefit">
            <LayoutDashboard
              size={24}
              aria-hidden="true"
            />
            <span>Gerencie suas publicações</span>
          </div>

        </div>
      </div>

      <p className="auth-brand-footer">
        Moradia estudantil em João Monlevade, MG.
      </p>

    </aside>
  )
}
