interface ProgressBarProps {
  percent: number
  color?: string
  height?: number
}

export function ProgressBar({ percent, color = '#2D8A4E', height = 8 }: ProgressBarProps) {
  return (
    <div className="progress-track" style={{ height }}>
      <div className="progress-fill" style={{ width: `${percent}%`, background: color }} />
    </div>
  )
}

interface ProgressRowProps {
  name: string
  level?: number
  percent: number
  color: string
}

export function ProgressRow({ name, level, percent, color }: ProgressRowProps) {
  return (
    <div className="progress-row">
      <div className="progress-row__info">
        <div className="progress-row__label">
          <span>{name}</span>
          {level !== undefined && <span className="progress-row__level">Nível {level}</span>}
        </div>
        <ProgressBar percent={percent} color={color} />
      </div>
      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--brown-muted)', minWidth: 36 }}>
        {percent}%
      </span>
    </div>
  )
}
