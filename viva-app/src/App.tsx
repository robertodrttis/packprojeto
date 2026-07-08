import { Routes, Route, Navigate } from 'react-router-dom'
import { AppLayout } from './layouts/AppLayout'
import { WelcomePage } from './pages/WelcomePage'
import { FocusSelectionPage } from './pages/FocusSelectionPage'
import { HomePage } from './pages/HomePage'
import { LessonPage } from './pages/LessonPage'
import { MissionsPage } from './pages/MissionsPage'
import { HabitTrailPage } from './pages/HabitTrailPage'
import { CoachPage } from './pages/CoachPage'
import { ProgressPage } from './pages/ProgressPage'
import { TrailsPage } from './pages/TrailsPage'
import { LevelUpPage } from './pages/LevelUpPage'
import { StreakPage } from './pages/StreakPage'
import { ProfilePage } from './pages/ProfilePage'
import { RewardsPage } from './pages/RewardsPage'
import { ChallengesPage } from './pages/ChallengesPage'
import { ShopPage } from './pages/ShopPage'
import { SettingsPage } from './pages/SettingsPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<WelcomePage />} />
      <Route path="/foco" element={<FocusSelectionPage />} />
      <Route path="/level-up" element={<LevelUpPage />} />

      <Route element={<AppLayout />}>
        <Route path="/home" element={<HomePage />} />
        <Route path="/trilhas" element={<TrailsPage />} />
        <Route path="/licoes" element={<Navigate to="/trilhas" replace />} />
        <Route path="/licao" element={<LessonPage />} />
        <Route path="/missoes" element={<MissionsPage />} />
        <Route path="/trilha" element={<HabitTrailPage />} />
        <Route path="/coach" element={<CoachPage />} />
        <Route path="/progresso" element={<ProgressPage />} />
        <Route path="/recompensas" element={<RewardsPage />} />
        <Route path="/desafios" element={<ChallengesPage />} />
        <Route path="/sequencia" element={<StreakPage />} />
        <Route path="/perfil" element={<ProfilePage />} />
        <Route path="/loja" element={<ShopPage />} />
        <Route path="/configuracoes" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
