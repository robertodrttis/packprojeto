import { NavLink } from 'react-router-dom'
import {
  Home,
  Map,
  Target,
  Trophy,
  Gift,
  User,
  ShoppingBag,
  Settings,
  LogOut,
  Sun,
} from 'lucide-react'
import './Sidebar.css'

const mainNav = [
  { path: '/home', label: 'Início', icon: Home },
  { path: '/trilhas', label: 'Trilhas', icon: Map },
  { path: '/missoes', label: 'Missões', icon: Target },
  { path: '/desafios', label: 'Desafios', icon: Trophy },
  { path: '/recompensas', label: 'Recompensas', icon: Gift },
]

const secondaryNav = [
  { path: '/perfil', label: 'Perfil', icon: User },
  { path: '/loja', label: 'Loja', icon: ShoppingBag },
  { path: '/configuracoes', label: 'Configurações', icon: Settings },
]

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__logo">
        <Sun size={22} className="sidebar__logo-icon" />
        <span>VIVA!</span>
      </div>

      <nav className="sidebar__nav">
        {mainNav.map(({ path, label, icon: Icon }) => (
          <NavLink key={path} to={path} className={({ isActive }) => `sidebar__link ${isActive ? 'active' : ''}`}>
            <Icon size={20} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar__divider" />

      <nav className="sidebar__nav sidebar__nav--secondary">
        {secondaryNav.map(({ path, label, icon: Icon }) => (
          <NavLink key={path} to={path} className={({ isActive }) => `sidebar__link ${isActive ? 'active' : ''}`}>
            <Icon size={20} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <button className="sidebar__logout">
        <LogOut size={20} />
        <span>Sair</span>
      </button>
    </aside>
  )
}
