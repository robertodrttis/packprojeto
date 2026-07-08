import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { PicoAvatar } from '../components/PicoAvatar'
import desertBg from '../assets/desert-bg.png'
import packLogin from '../assets/packlogin.png'
import './WelcomePage.css'

export function WelcomePage() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    navigate('/home')
  }

  return (
    <div className="login-page" style={{ backgroundImage: `url(${desertBg})` }}>
      <header className="login-page__header">
        <img src={packLogin} alt="Pico, mascote do PACK" className="pico-img pico-img--small" />
        <span className="login-page__brand">PACK</span>
      </header>

      <div className="login-page__body">
        <div className="login-page__left">
          <div className="login-page__copy">
            <h1 className="login-page__title login-page__title--desktop">
              <span>Sua Jornada começa com</span>
              <span>só mais um <span className="login-page__highlight">passinho.</span></span>
            </h1>
            <h1 className="login-page__title login-page__title--mobile">
              <span>Sua Jornada{'\u00A0'}começa</span>
              <span>com só mais{'\u00A0'}um</span>
              <span><span className="login-page__highlight">passinho</span></span>
            </h1>
            <p className="login-page__subtitle">
              <span>Aprenda, evolua e{'\u00A0'}conquiste</span>
              <span>recompensas{'\u00A0'}incríveis!</span>
            </p>
            <button type="button" className="login-page__social-btn">
              Acompanhe as{'\u00A0'}redes sociais
            </button>
          </div>
          <div className="login-page__mascot">
            <PicoAvatar size="hero" />
          </div>
        </div>

        <div className="login-card">
          <div className="login-card__header">
            <h2>Bem-vindo de volta!</h2>
            <p className="login-card__desc">Acesse sua conta para continuar</p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="email">E-mail</label>
              <input
                id="email"
                type="email"
                className="form-input"
                placeholder="seu@email.com"
                defaultValue="jose@viva.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Senha</label>
              <div className="login-card__password">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  className="form-input"
                  placeholder="••••••••"
                  defaultValue="123456"
                />
                <button
                  type="button"
                  className="login-card__eye"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="login-card__forgot">
              <a href="#" className="form-link">Esqueci minha senha</a>
            </div>

            <button type="submit" className="btn btn-navy login-card__submit">
              Entrar
            </button>
          </form>

          <div className="login-card__divider">
            <span>ou continue com</span>
          </div>

          <div className="login-card__social">
            <button type="button" className="social-btn" aria-label="Google">
              <svg viewBox="0 0 24 24" width="20" height="20">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
            </button>
            <button type="button" className="social-btn" aria-label="Facebook">
              <svg viewBox="0 0 24 24" width="20" height="20">
                <path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </button>
            <button type="button" className="social-btn" aria-label="Apple">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
            </button>
          </div>

          <p className="login-card__signup">
            Ainda não tem conta?{' '}
            <button type="button" className="login-card__signup-link" onClick={() => navigate('/foco')}>
              Criar conta
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
