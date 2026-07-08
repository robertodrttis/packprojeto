import { useNavigate } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { PicoAvatar } from '../components/PicoAvatar'
import { ProgressBar } from '../components/ProgressBar'
import { learningTrails, lessonCategories } from '../data/mockData'
import './TrailsPage.css'

export function TrailsPage() {
  const navigate = useNavigate()

  return (
    <div className="page trails-page">
      <header className="trails-header">
        <div>
          <h1 className="desktop-only">Trilhas de Aprendizado</h1>
          <h1 className="mobile-only">Escolha sua lição</h1>
          <p className="subtitle mobile-only">O que você quer aprender?</p>
        </div>
        <button className="trails-filter desktop-only">
          Todas as trilhas <ChevronDown size={16} />
        </button>
      </header>

      {/* Desktop: grid of trail cards */}
      <div className="trails-grid desktop-only">
        {learningTrails.map((trail) => (
          <button
            key={trail.id}
            className="trail-card"
            style={{ background: trail.bg }}
            onClick={() => navigate('/licao')}
          >
            <div className="trail-card__content">
              <span className="trail-card__icon">{trail.icon}</span>
              <h3>{trail.title}</h3>
              <p>{trail.subtitle}</p>
              <ProgressBar percent={trail.percent} color="rgba(255,255,255,0.9)" height={6} />
              <span className="trail-card__percent">{trail.percent}%</span>
            </div>
            <PicoAvatar size="small" />
          </button>
        ))}
      </div>

      {/* Mobile: category cards */}
      <div className="lesson-categories mobile-only">
        {lessonCategories.map((cat) => (
          <button
            key={cat.id}
            className="lesson-category"
            style={{ background: cat.bg }}
            onClick={() => navigate('/licao')}
          >
            <span className="lesson-category__icon">{cat.icon}</span>
            <span className="lesson-category__title">{cat.title}</span>
            <span className="lesson-category__cactus">🌵</span>
          </button>
        ))}
      </div>

      <div className="trails-footer mobile-only">
        <PicoAvatar size="large" />
      </div>
    </div>
  )
}
