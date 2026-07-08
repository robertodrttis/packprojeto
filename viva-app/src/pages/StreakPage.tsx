import { PageHeader } from '../components/PageHeader'
import { PicoAvatar } from '../components/PicoAvatar'
import { user } from '../data/mockData'
import './StreakPage.css'

const weekDaysFull = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

export function StreakPage() {
  return (
    <div className="page">
      <PageHeader title="Sequência" subtitle="Continue assim!" center />

      <div className="streak-hero">
        <div className="streak-circle">
          <span className="streak-circle__number">{user.streak}</span>
          <span className="streak-circle__label">dias seguidos</span>
        </div>
        <div className="streak-pico">
          <PicoAvatar size="medium" />
        </div>
      </div>

      <div className="streak-week">
        {weekDaysFull.map((day) => (
          <div key={day} className="streak-day streak-day--done">
            <div className="streak-day__circle">✓</div>
            <span>{day}</span>
          </div>
        ))}
      </div>

      <p className="streak-best">Melhor sequência: {user.bestStreak} dias</p>

      <div className="card streak-tip">
        <PicoAvatar size="small" />
        <div>
          <strong>Dica do Pico</strong>
          <p className="subtitle">
            Pequenas ações todos os dias criam grandes transformações!
          </p>
        </div>
      </div>
    </div>
  )
}
