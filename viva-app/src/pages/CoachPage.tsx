import { Info, Send } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { PicoAvatar } from '../components/PicoAvatar'
import { coachMessages, quickReplies } from '../data/mockData'
import './CoachPage.css'

export function CoachPage() {
  return (
    <div className="page coach-page">
      <PageHeader
        showBack
        title="Seu coach IA"
        subtitle="Sempre aqui por você 💚"
        right={
          <button className="btn-icon" aria-label="Informações">
            <Info size={20} />
          </button>
        }
      />

      <div className="coach-chat">
        {coachMessages.map((msg) => (
          <div key={msg.id} className={`chat-row chat-row--${msg.from}`}>
            {msg.from === 'pico' && <PicoAvatar size="small" />}
            <div className={`chat-bubble chat-bubble--${msg.from === 'pico' ? 'pico' : 'user'}`}>
              {msg.text}
            </div>
          </div>
        ))}

        <div className="quick-replies">
          {quickReplies.map((reply) => (
            <button key={reply} className="quick-reply">
              {reply}
            </button>
          ))}
        </div>
      </div>

      <div className="chat-input-row">
        <input className="chat-input" placeholder="Fale com o coach..." />
        <button className="send-btn" aria-label="Enviar">
          <Send size={18} />
        </button>
      </div>
    </div>
  )
}
