import { Lock, Check, ChevronRight } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { habitTrail } from '../data/mockData'
import './HabitTrailPage.css'

export function HabitTrailPage() {
  return (
    <div className="page">
      <PageHeader
        showBack
        title="Trilha de hábitos"
        subtitle="Construa hábitos, transforme sua vida."
      />

      <div className="habit-trail">
        {habitTrail.map((habit, index) => (
          <div key={habit.id} className={`habit-step habit-step--${habit.status}`}>
            <div className="habit-step__node" style={{ background: habit.color }}>
              {habit.status === 'completed' && <Check size={18} color="white" />}
              {habit.status === 'locked' && <Lock size={14} color="white" />}
            </div>
            <div className="habit-step__card card">
              <strong>{habit.title}</strong>
              <p className="subtitle">{habit.subtitle}</p>
              {habit.status === 'active' && <ChevronRight size={18} className="habit-step__arrow" />}
            </div>
            {index < habitTrail.length - 1 && <div className="habit-step__connector" />}
          </div>
        ))}
      </div>
    </div>
  )
}
