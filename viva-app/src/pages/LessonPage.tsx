import { useNavigate } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { PicoAvatar } from '../components/PicoAvatar'
import { quizOptions } from '../data/mockData'
import './LessonPage.css'

export function LessonPage() {
  const navigate = useNavigate()

  return (
    <div className="page lesson-page">
      <div className="lesson-breadcrumb desktop-only">
        Trilhas &gt; Foco &gt; Lição 4
      </div>

      <div className="lesson-top">
        <PageHeader showBack />
        <div className="lesson-meta">
          <span className="lesson-meta__text">Lição 3 de 12</span>
          <div className="lesson-meta__progress">
            <div className="progress-fill" style={{ width: '25%', background: 'var(--green-primary)' }} />
          </div>
          <div className="lesson-meta__lives">
            <Heart size={18} fill="#E74C3C" color="#E74C3C" />
            <span>5</span>
          </div>
        </div>
      </div>

      {/* Desktop hero */}
      <div className="card lesson-hero desktop-only">
        <div className="lesson-hero__content">
          <span className="lesson-hero__xp">+25 XP</span>
          <h1>Lição 4: O poder da atenção plena</h1>
          <p className="subtitle">Aprenda técnicas para manter o foco e a concentração no dia a dia.</p>
        </div>
        <PicoAvatar size="large" />
      </div>

      <div className="lesson-content">
        <h1 className="mobile-only">Entendendo seu foco</h1>
        <p className="lesson-question">Qual dessas ações te deixa mais focado?</p>

        <div className="quiz-options">
          {quizOptions.map((option) => (
            <button
              key={option.id}
              className={`quiz-option ${option.selected ? 'quiz-option--selected' : ''}`}
            >
              <span className="quiz-option__icon">{option.icon}</span>
              <span className="quiz-option__text">{option.text}</span>
              {option.selected && <span className="quiz-option__check">✓</span>}
            </button>
          ))}
        </div>

        <div className="lesson-feedback">
          <PicoAvatar size="small" />
          <div className="lesson-feedback__bubble">
            Muito bem! 🥳 Ambiente importa demais!
          </div>
        </div>
      </div>

      <div className="lesson-footer">
        <button className="btn btn-outline btn-sm desktop-only">← Lição anterior</button>
        <div className="lesson-footer__progress desktop-only">
          <div className="progress-track"><div className="progress-fill" style={{ width: '40%' }} /></div>
          <span>4/10</span>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/home')}>
          Continuar
        </button>
      </div>
    </div>
  )
}
