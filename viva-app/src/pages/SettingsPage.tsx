import { PageHeader } from '../components/PageHeader'
import './SettingsPage.css'

const settingsGroups = [
  {
    title: 'Conta',
    items: ['Editar perfil', 'Alterar senha', 'Notificações'],
  },
  {
    title: 'Preferências',
    items: ['Idioma', 'Tema', 'Privacidade'],
  },
  {
    title: 'Suporte',
    items: ['Ajuda e FAQ', 'Termos de uso', 'Política de privacidade'],
  },
]

export function SettingsPage() {
  return (
    <div className="page settings-page">
      <PageHeader title="Configurações" />

      {settingsGroups.map((group) => (
        <div key={group.title} className="settings-group">
          <h2>{group.title}</h2>
          <div className="card settings-list">
            {group.items.map((item) => (
              <button key={item} className="settings-item">
                <span>{item}</span>
                <span>›</span>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
