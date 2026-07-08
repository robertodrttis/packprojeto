import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { PicoAvatar } from '../components/PicoAvatar'
import { focusOptions } from '../data/mockData'
import './FocusSelectionPage.css'

export function FocusSelectionPage() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <div className="focus-page">
      <PageHeader
        showBack
        title="Qual é o seu foco principal?"
        subtitle="Escolha o que você quer desenvolver agora."
        right={<PicoAvatar size="small" />}
      />

      <div className="focus-grid">
        {focusOptions.map((option) => (
          <button
            key={option.id}
            className={`focus-card ${selected === option.id ? 'focus-card--selected' : ''}`}
            onClick={() => setSelected(option.id)}
          >
            <span className="focus-card__icon">{option.icon}</span>
            <span className="focus-card__label">{option.label}</span>
          </button>
        ))}
      </div>

      <button
        className="btn btn-primary"
        style={{ marginTop: 'auto', maxWidth: 400, alignSelf: 'center', width: '100%' }}
        onClick={() => navigate('/home')}
        disabled={!selected}
      >
        Continuar
      </button>
    </div>
  )
}
