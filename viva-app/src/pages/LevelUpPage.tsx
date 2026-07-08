import { useNavigate } from 'react-router-dom'
import { PicoAvatar } from '../components/PicoAvatar'
import { user, levelRewards } from '../data/mockData'
import './LevelUpPage.css'

export function LevelUpPage() {
  const navigate = useNavigate()

  return (
    <div className="level-up-page">
      <h1 className="level-up-title">Nível up!</h1>

      <div className="level-up-pico animate-in">
        <PicoAvatar size="hero" />
      </div>

      <div className="badge-hex">{user.level}</div>

      <p className="level-up-text">
        Você alcançou o nível {user.level}.
        <br />
        Persistência é o que te leva longe!
      </p>

      <div className="level-rewards">
        {levelRewards.map((reward) => (
          <div key={reward.label} className="level-reward">
            <span className="level-reward__icon">{reward.icon}</span>
            <span className="level-reward__label">{reward.label}</span>
          </div>
        ))}
      </div>

      <button className="btn btn-primary level-up-btn" onClick={() => navigate('/home')}>
        Compartilhar
      </button>
    </div>
  )
}
