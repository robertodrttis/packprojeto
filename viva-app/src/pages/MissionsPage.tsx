import { Calendar, Gift } from 'lucide-react'
import { PicoAvatar } from '../components/PicoAvatar'
import { ProgressBar } from '../components/ProgressBar'
import { dailyMissions } from '../data/mockData'
import './MissionsPage.css'

export function MissionsPage() {
  return (
    <div className="page missions-page">
      <header className="missions-header">
        <div>
          <h1>Missões</h1>
          <p className="subtitle mobile-only">Próxima missão em 08:12:34</p>
          <div className="missions-tabs desktop-only">
            <button className="missions-tab active">Diárias</button>
            <button className="missions-tab">Semanais</button>
            <button className="missions-tab">Conquistas</button>
          </div>
        </div>
        <button className="btn-icon mobile-only" aria-label="Calendário">
          <Calendar size={22} />
        </button>
      </header>

      <div className="desktop-grid desktop-grid--missions">
        <div className="missions-main">
          <div className="card daily-mission-card">
            <div className="daily-mission-card__top">
              <PicoAvatar size="medium" />
              <div>
                <strong>Complete 3 lições hoje</strong>
                <div className="daily-mission-card__progress">
                  <ProgressBar percent={66} color="var(--green-primary)" />
                  <span>2/3</span>
                </div>
              </div>
              <Gift size={24} color="var(--green-primary)" />
            </div>
          </div>

          <div className="missions-list">
            {dailyMissions.map((mission) => (
              <div key={mission.id} className={`mission-item ${mission.done ? 'mission-item--done' : ''}`}>
                <span className="mission-item__icon">{mission.icon}</span>
                <div className="mission-item__info">
                  <span className="mission-item__title">{mission.title}</span>
                  <div className="mission-item__progress">
                    <ProgressBar
                      percent={(mission.progress / mission.total) * 100}
                      color={mission.done ? 'var(--green-primary)' : '#e8dfd3'}
                      height={6}
                    />
                    <span>{mission.progress}/{mission.total}</span>
                  </div>
                </div>
                <span className="mission-item__xp">+{mission.xp} XP</span>
                {mission.done && <span className="mission-item__check">✓</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="missions-sidebar desktop-only">
          <div className="card missions-reward-card">
            <span style={{ fontSize: '3rem' }}>🎁</span>
            <h2>Recompensa diária</h2>
            <p className="subtitle">Complete todas as missões para resgatar</p>
            <button className="btn btn-primary btn-sm">Resgatar</button>
          </div>
          <div className="card missions-stats-card">
            <span style={{ fontSize: '2rem' }}>🏆</span>
            <strong>Missões concluídas</strong>
            <span className="missions-stats-card__value">128</span>
          </div>
        </div>
      </div>
    </div>
  )
}
