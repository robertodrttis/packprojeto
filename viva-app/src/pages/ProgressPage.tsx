import { ChevronDown } from 'lucide-react'
import { ProgressBar } from '../components/ProgressBar'
import { user, evolutionAreas, weekDays, weekXp } from '../data/mockData'
import './ProgressPage.css'

export function ProgressPage() {
  const maxXp = Math.max(...weekXp)

  return (
    <div className="page progress-page">
      <header className="progress-header">
        <h1>Progresso geral</h1>
        <button className="period-select">
          Esta semana <ChevronDown size={16} />
        </button>
      </header>

      <div className="card stats-card">
        <div className="stats-card__top">
          <div>
            <span className="stats-card__label">Pontuação total</span>
            <span className="stats-card__xp">{user.xp.toLocaleString('pt-BR')} XP</span>
          </div>
          <span className="stats-card__change">+18% vs semana passada</span>
        </div>
        <div className="week-chart">
          {weekDays.map((day, i) => (
            <div key={`${day}-${i}`} className="week-chart__col">
              <div
                className="week-chart__bar"
                style={{ height: `${(weekXp[i] / maxXp) * 100}%` }}
              />
              <span className="week-chart__day">{day}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="section-header">
        <h2>Áreas de evolução</h2>
      </div>

      <div className="card">
        {evolutionAreas.map((area) => (
          <div key={area.name} className="evolution-row">
            <span className="evolution-row__icon">{area.icon}</span>
            <div className="evolution-row__info">
              <div className="evolution-row__label">
                <span>{area.name}</span>
                <span>{area.percent}%</span>
              </div>
              <ProgressBar percent={area.percent} color={area.color} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
