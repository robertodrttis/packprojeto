import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface PageHeaderProps {
  title?: string
  subtitle?: string
  showBack?: boolean
  onBack?: () => void
  right?: React.ReactNode
  center?: boolean
}

export function PageHeader({ title, subtitle, showBack, onBack, right, center }: PageHeaderProps) {
  const navigate = useNavigate()

  const handleBack = () => {
    if (onBack) onBack()
    else navigate(-1)
  }

  if (center && title) {
    return (
      <header className="page-header page-header--between">
        {showBack ? (
          <button className="back-btn" onClick={handleBack} aria-label="Voltar">
            <ArrowLeft size={20} />
          </button>
        ) : (
          <div style={{ width: 36 }} />
        )}
        <div className="page-header__title" style={{ textAlign: 'center' }}>
          <h2>{title}</h2>
          {subtitle && <p className="subtitle">{subtitle}</p>}
        </div>
        {right ?? <div style={{ width: 36 }} />}
      </header>
    )
  }

  return (
    <header className="page-header page-header--between">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1 }}>
        {showBack && (
          <button className="back-btn" onClick={handleBack} aria-label="Voltar">
            <ArrowLeft size={20} />
          </button>
        )}
        <div>
          {title && <h2>{title}</h2>}
          {subtitle && <p className="subtitle">{subtitle}</p>}
        </div>
      </div>
      {right}
    </header>
  )
}
