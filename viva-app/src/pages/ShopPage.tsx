import { useState } from 'react'
import { Coins } from 'lucide-react'
import { user, shopItems } from '../data/mockData'
import './ShopPage.css'

const tabs = ['Itens', 'Pets', 'Temas', 'Avatares']

export function ShopPage() {
  const [activeTab, setActiveTab] = useState('Itens')

  const filtered = shopItems.filter((item) => {
    if (activeTab === 'Itens') return item.category === 'itens'
    if (activeTab === 'Pets') return item.category === 'pets'
    if (activeTab === 'Temas') return item.category === 'temas'
    return item.category === 'itens'
  })

  return (
    <div className="page shop-page">
      <header className="shop-header">
        <div>
          <h1>Loja VIVA!</h1>
          <p className="subtitle">Personalize sua jornada</p>
        </div>
        <div className="shop-balance">
          <Coins size={20} color="#F9CA24" />
          <span>{user.coins}</span>
        </div>
      </header>

      <div className="shop-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`shop-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="shop-grid">
        {filtered.map((item) => (
          <div key={item.id} className="card shop-card">
            <span className="shop-card__emoji">{item.emoji}</span>
            <h3>{item.title}</h3>
            <button className="btn btn-primary btn-sm shop-card__btn">
              <Coins size={14} /> {item.cost}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
