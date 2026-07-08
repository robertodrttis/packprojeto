import { Settings, ChevronRight, Flame, Star, Gem } from 'lucide-react'
import { ProgressBar } from '../components/ProgressBar'
import { user, profileStats } from '../data/mockData'
import './ProfilePage.css'

const menuItems = [
  { label: 'Conquistas', icon: '🏆' },
  { label: 'Histórico', icon: '📋' },
  { label: 'Metas', icon: '🎯' },
  { label: 'Configurações', icon: '⚙️' },
  { label: 'Ajuda e suporte', icon: '💬' },
]

const badges = ['🎯', '⚡', '❤️', '🌱', '👑', '🏆', '🔥', '⭐']

export function ProfilePage() {
  const xpPercent = (user.xp / user.xpMax) * 100

  return (
    <div className="page profile-page">
      <header className="profile-header">
        <h1>Meu perfil</h1>
        <button className="btn-icon mobile-only" aria-label="Configurações">
          <Settings size={22} />
        </button>
      </header>

      <div className="profile-top">
        <div className="card profile-info-card">
          <div className="profile-avatar">{user.name[0]}</div>
          <div className="profile-info-card__details">
            <h2>{user.name}</h2>
            <span className="profile-level">Nível {user.level}</span>
            <div className="profile-xp">
              <ProgressBar percent={xpPercent} color="var(--green-primary)" height={6} />
              <span>{user.xp.toLocaleString('pt-BR')} / {user.xpMax.toLocaleString('pt-BR')} XP</span>
            </div>
          </div>
          <button className="btn btn-outline btn-sm desktop-only">Editar</button>
        </div>

        <div className="profile-stats-row">
          <div className="card profile-stat">
            <Flame size={20} color="#F5A623" />
            <span className="profile-stat__value">{user.streak}</span>
            <span className="profile-stat__label">Sequência</span>
          </div>
          <div className="card profile-stat">
            <Star size={20} color="#F9CA24" />
            <span className="profile-stat__value">{user.achievements}</span>
            <span className="profile-stat__label">Conquistas</span>
          </div>
          <div className="card profile-stat">
            <Gem size={20} color="#4A90D9" />
            <span className="profile-stat__value">{user.points}</span>
            <span className="profile-stat__label">Pontos</span>
          </div>
          <div className="card profile-stat desktop-only">
            <Gem size={20} color="#F9CA24" />
            <span className="profile-stat__value">{user.coins}</span>
            <span className="profile-stat__label">Moedas</span>
          </div>
        </div>
      </div>

      <div className="desktop-grid desktop-grid--2col profile-desktop-grid">
        <div className="card profile-stats-grid desktop-only">
          <h2>Estatísticas gerais</h2>
          <div className="profile-stats-items">
            {profileStats.map((s) => (
              <div key={s.label} className="profile-stats-item">
                <span className="profile-stats-item__value">{s.value}</span>
                <span className="profile-stats-item__label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card profile-badges desktop-only">
          <h2>Conquistas</h2>
          <div className="profile-badges__grid">
            {badges.map((b, i) => (
              <span key={i} className="profile-badge">{b}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="profile-menu mobile-only">
        {menuItems.map((item) => (
          <button key={item.label} className="profile-menu__item">
            <span className="profile-menu__icon">{item.icon}</span>
            <span className="profile-menu__label">{item.label}</span>
            <ChevronRight size={18} color="var(--brown-muted)" />
          </button>
        ))}
      </div>
    </div>
  )
}
