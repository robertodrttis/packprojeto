import { useNavigate } from 'react-router-dom'
import { Bell, ChevronRight, Flame } from 'lucide-react'
import { PicoAvatar } from '../components/PicoAvatar'
import { ProgressBar, ProgressRow } from '../components/ProgressBar'
import { user, progressAreas, dailyMissions } from '../data/mockData'
import './HomePage.css'

export function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="page home-page">
      {/* Mobile header */}
      <header className="home-header mobile-only">
        <div />
        <button className="btn-icon" aria-label="Notificações">
          <Bell size={22} />
        </button>
      </header>

      <div className="home-greeting">
        <h1>Olá, {user.name}! 👋</h1>
        <p className="subtitle">Pronto para mais um passo incrível hoje?</p>
      </div>

      <div className="desktop-grid desktop-grid--home">
        {/* Progress card - desktop large */}
        <div className="card home-progress-card">
          <h2>Seu progresso de hoje</h2>
          <div className="home-progress-card__body">
            <div className="home-progress-ring">
              <svg viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#e8dfd3" strokeWidth="8" />
                <circle
                  cx="50" cy="50" r="42" fill="none"
                  stroke="var(--green-primary)" strokeWidth="8"
                  strokeDasharray={`${user.todayProgress * 2.64} 264`}
                  strokeLinecap="round"
                  transform="rotate(-90 50 50)"
                />
              </svg>
              <span className="home-progress-ring__value">{user.todayProgress}%</span>
            </div>
            <div>
              <strong>Foco e Disciplina</strong>
              <p className="subtitle">Continue sua trilha de aprendizado</p>
              <button className="btn btn-primary btn-sm" style={{ marginTop: 12 }} onClick={() => navigate('/trilhas')}>
                Continuar trilha
              </button>
            </div>
          </div>
        </div>

        {/* Streak card */}
        <div className="card home-streak-card" onClick={() => navigate('/sequencia')}>
          <Flame size={32} color="#F5A623" />
          <span className="home-streak-card__days">{user.streak}</span>
          <span className="home-streak-card__label">dias de sequência</span>
          <div className="mobile-only" style={{ marginTop: 8 }}>
            <span className="subtitle">Melhor: {user.bestStreak} dias</span>
          </div>
          <PicoAvatar size="small" />
        </div>

        {/* Tips card - desktop only */}
        <div className="card home-tips-card desktop-only">
          <PicoAvatar size="small" />
          <div>
            <strong>Dica do Pico</strong>
            <p className="subtitle">Pequenas ações todos os dias criam grandes transformações!</p>
          </div>
        </div>

        {/* Mobile streak card */}
        <div className="card streak-card mobile-only" onClick={() => navigate('/sequencia')}>
          <div className="streak-card__content">
            <span className="streak-card__label">Sequência atual</span>
            <span className="streak-card__days">{user.streak} dias</span>
            <span className="streak-card__best">Melhor: {user.bestStreak} dias</span>
          </div>
          <PicoAvatar size="medium" />
        </div>

        {/* Today's mission - mobile */}
        <div className="mobile-only">
          <div className="section-header">
            <h2>Sua missão de hoje</h2>
          </div>
          <div className="card mission-card" onClick={() => navigate('/licao')}>
            <div className="mission-card__header">
              <span className="mission-card__icon">🎯</span>
              <div>
                <strong>Foco</strong>
                <p className="subtitle">Complete 3 blocos de foco</p>
              </div>
              <ChevronRight size={20} color="var(--brown-muted)" />
            </div>
            <div className="mission-card__progress">
              <ProgressBar percent={33} color="#4A90D9" />
              <span className="mission-card__count">1/3</span>
            </div>
          </div>
        </div>

        {/* Missions list */}
        <div className="card home-missions-card desktop-span-2">
          <div className="section-header">
            <h2>Missões do dia</h2>
            <button className="link-btn" onClick={() => navigate('/missoes')}>Ver todas</button>
          </div>
          <div className="home-missions-list">
            {dailyMissions.slice(0, 3).map((m) => (
              <div key={m.id} className={`home-mission-item ${m.done ? 'done' : ''}`}>
                <span>{m.icon}</span>
                <span className="home-mission-item__title">{m.title}</span>
                <span className="home-mission-item__xp">+{m.xp} XP</span>
                {m.done && <span className="home-mission-item__check">✓</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Next reward - desktop */}
        <div className="card home-reward-card desktop-only">
          <span style={{ fontSize: '2rem' }}>🎁</span>
          <strong>Próxima recompensa</strong>
          <p className="subtitle">Faltam 150 moedas</p>
          <ProgressBar percent={85} color="#F9CA24" />
          <button className="btn btn-primary btn-sm" style={{ marginTop: 12 }} onClick={() => navigate('/recompensas')}>
            Ver recompensas
          </button>
        </div>

        {/* Mobile progress */}
        <div className="mobile-only">
          <div className="section-header">
            <h2>Seu progresso</h2>
            <button className="link-btn" onClick={() => navigate('/progresso')}>Ver tudo &gt;</button>
          </div>
          <div className="card">
            {progressAreas.map((area) => (
              <ProgressRow key={area.name} {...area} />
            ))}
          </div>
        </div>

        {/* Mobile quick links */}
        <div className="home-quick-links mobile-only">
          <button className="link-btn" onClick={() => navigate('/trilhas')}>Trilhas →</button>
          <button className="link-btn" onClick={() => navigate('/coach')}>Coach IA →</button>
          <button className="link-btn" onClick={() => navigate('/trilha')}>Hábitos →</button>
          <button className="link-btn" onClick={() => navigate('/level-up')}>Level up →</button>
        </div>
      </div>
    </div>
  )
}
