import { PicoAvatar } from '../components/PicoAvatar'
import { ProgressBar } from '../components/ProgressBar'
import { challenges } from '../data/mockData'
import './ChallengesPage.css'

export function ChallengesPage() {
  const active = challenges.filter((c) => c.active)
  const completed = challenges.filter((c) => !c.active)

  return (
    <div className="page challenges-page">
      <header>
        <h1>Desafios</h1>
        <p className="subtitle">Supere seus limites e ganhe recompensas</p>
      </header>

      <div className="challenges-tabs">
        <button className="challenges-tab active">Ativos</button>
        <button className="challenges-tab">Concluídos</button>
      </div>

      <div className="desktop-grid desktop-grid--challenges">
        <div className="challenges-list">
          {active.map((c) => (
            <div key={c.id} className="card challenge-card">
              <div className="challenge-card__header">
                <strong>{c.title}</strong>
                <span className="challenge-card__xp">+{c.xp} XP</span>
              </div>
              <div className="challenge-card__progress">
                <ProgressBar percent={(c.progress / c.total) * 100} color="var(--green-primary)" />
                <span>{c.progress}/{c.total} dias</span>
              </div>
            </div>
          ))}

          {completed.map((c) => (
            <div key={c.id} className="card challenge-card challenge-card--done">
              <div className="challenge-card__header">
                <strong>{c.title}</strong>
                <span className="challenge-card__done">✓ Concluído</span>
              </div>
            </div>
          ))}
        </div>

        <div className="card challenges-banner desktop-only">
          <PicoAvatar size="large" />
          <h2>Continue firme!</h2>
          <p className="subtitle">Você é mais forte do que imagina.</p>
        </div>
      </div>
    </div>
  )
}
