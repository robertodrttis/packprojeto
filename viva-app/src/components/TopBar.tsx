import { Bell, Flame, Coins } from 'lucide-react'
import { user } from '../data/mockData'
import './TopBar.css'

export function TopBar() {
  return (
    <header className="topbar">
      <div className="topbar__spacer" />
      <div className="topbar__stats">
        <div className="topbar__stat">
          <Flame size={18} color="#F5A623" />
          <span>{user.streak} dias</span>
        </div>
        <div className="topbar__stat">
          <Coins size={18} color="#F9CA24" />
          <span>{user.coins}</span>
        </div>
        <button className="topbar__icon-btn" aria-label="Notificações">
          <Bell size={20} />
        </button>
        <div className="topbar__avatar">{user.name[0]}</div>
      </div>
    </header>
  )
}
