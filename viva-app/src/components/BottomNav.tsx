import { Link, useLocation } from 'react-router-dom'
import { Home, Target, TrendingUp, User } from 'lucide-react'

const navItems = [
  { path: '/home', label: 'Jornada', icon: Home },
  { path: '/missoes', label: 'Missões', icon: Target },
  { path: '/progresso', label: 'Progresso', icon: TrendingUp },
  { path: '/perfil', label: 'Perfil', icon: User },
]

export function BottomNav() {
  const location = useLocation()

  return (
    <nav className="bottom-nav">
      {navItems.map(({ path, label, icon: Icon }) => (
        <Link
          key={path}
          to={path}
          className={`nav-item ${location.pathname === path ? 'active' : ''}`}
        >
          <Icon strokeWidth={location.pathname === path ? 2.5 : 2} />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  )
}
