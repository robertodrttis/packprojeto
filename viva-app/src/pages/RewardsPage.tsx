import { Coins } from 'lucide-react'
import { user, rewards } from '../data/mockData'
import './RewardsPage.css'

export function RewardsPage() {
  return (
    <div className="page rewards-page">
      <header className="rewards-header">
        <div>
          <h1>Sistema de Recompensas</h1>
          <p className="subtitle">Troque suas moedas por prêmios incríveis</p>
        </div>
        <div className="rewards-balance">
          <Coins size={20} color="#F9CA24" />
          <span>{user.coins}</span>
        </div>
      </header>

      <div className="rewards-grid">
        {rewards.map((reward) => (
          <div key={reward.id} className="reward-card card">
            <span className="reward-card__emoji">{reward.emoji}</span>
            <h3>{reward.title}</h3>
            <button className="btn btn-primary btn-sm reward-card__btn">
              <Coins size={14} /> {reward.cost}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
