
import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

export default function PasswordInput({
  label,
  id,
  ...props
}) {
  const [visivel, setVisivel] = useState(false)

  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>

      <div className="password-field">
        <input
          {...props}
          id={id}
          type={visivel ? 'text' : 'password'}
        />

        <button
          type="button"
          className="password-toggle"
          onClick={() => setVisivel(!visivel)}
          aria-label={
            visivel ? 'Ocultar senha' : 'Mostrar senha'
          }
        >
          {visivel ? (
            <EyeOff size={20} aria-hidden="true" />
          ) : (
            <Eye size={20} aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  )
}
