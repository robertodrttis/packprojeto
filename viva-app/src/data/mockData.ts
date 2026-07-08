export const user = {
  name: 'José',
  level: 18,
  xp: 2450,
  xpMax: 3000,
  streak: 12,
  bestStreak: 21,
  achievements: 48,
  points: 430,
  coins: 850,
  todayProgress: 70,
}

export const focusOptions = [
  { id: 'foco', label: 'Foco', icon: '🎯', color: '#4A90D9' },
  { id: 'disciplina', label: 'Disciplina', icon: '⚡', color: '#F5A623' },
  { id: 'emocoes', label: 'Inteligência emocional', icon: '❤️', color: '#E74C3C' },
  { id: 'conversar', label: 'Conversar melhor', icon: '💬', color: '#5B9BD5' },
  { id: 'autoestima', label: 'Autoestima', icon: '👑', color: '#F9CA24' },
  { id: 'habitos', label: 'Criar hábitos', icon: '🌱', color: '#2D8A4E' },
  { id: 'pornografia', label: 'Parar pornografia', icon: '🚫', color: '#C0392B' },
  { id: 'procrastinacao', label: 'Parar procrastinação', icon: '⏳', color: '#E67E22' },
  { id: 'ansiedade', label: 'Vencer ansiedade', icon: '✅', color: '#27AE60' },
]

export const progressAreas = [
  { name: 'Foco', level: 8, percent: 80, color: '#4A90D9' },
  { name: 'Disciplina', level: 6, percent: 60, color: '#2D8A4E' },
  { name: 'Emoções', level: 7, percent: 50, color: '#E74C3C' },
  { name: 'Hábitos', level: 5, percent: 40, color: '#8B6914' },
]

export const evolutionAreas = [
  { name: 'Foco', percent: 72, color: '#4A90D9', icon: '🎯' },
  { name: 'Disciplina', percent: 58, color: '#2D8A4E', icon: '⚡' },
  { name: 'Emoções', percent: 65, color: '#E74C3C', icon: '❤️' },
  { name: 'Hábitos', percent: 40, color: '#8B6914', icon: '🌱' },
  { name: 'Autoestima', percent: 60, color: '#F9CA24', icon: '👑' },
]

export const dailyMissions = [
  { id: 1, title: 'Medite por 5 minutos', icon: '🧘', progress: 0, total: 1, xp: 10, done: false },
  { id: 2, title: 'Beba 2L de água', icon: '💧', progress: 1, total: 2, xp: 10, done: false },
  { id: 3, title: 'Sem redes sociais até 12h', icon: '📵', progress: 1, total: 1, xp: 15, done: true },
  { id: 4, title: 'Complete 1 lição', icon: '📖', progress: 1, total: 1, xp: 20, done: true },
  { id: 5, title: 'Escreva no diário', icon: '✍️', progress: 0, total: 1, xp: 10, done: false },
]

export const habitTrail = [
  { id: 1, title: 'Sono de qualidade', subtitle: 'Dormir 7-8h por noite', status: 'completed' as const, color: '#2D8A4E' },
  { id: 2, title: 'Exercício físico', subtitle: '3x por semana', status: 'active' as const, color: '#F5A623' },
  { id: 3, title: 'Leitura diária', subtitle: '10 min por dia', status: 'locked' as const, color: '#9B59B6' },
  { id: 4, title: 'Alimentação consciente', subtitle: 'Comer com atenção', status: 'locked' as const, color: '#4A90D9' },
  { id: 5, title: 'Gratidão diária', subtitle: 'Escreva 3 coisas', status: 'locked' as const, color: '#9B59B6' },
]

export const learningTrails = [
  { id: 'foco', title: 'Foco', subtitle: 'Produtividade e concentração', percent: 80, bg: '#2D8A4E', icon: '🎯' },
  { id: 'disciplina', title: 'Disciplina', subtitle: 'Consistência e rotina', percent: 60, bg: '#F5A623', icon: '⚡' },
  { id: 'emocoes', title: 'Inteligência Emocional', subtitle: 'Gestão das emoções', percent: 50, bg: '#E74C3C', icon: '❤️' },
  { id: 'autoestima', title: 'Autoestima', subtitle: 'Confiança e valor pessoal', percent: 45, bg: '#F9CA24', icon: '👑' },
  { id: 'procrastinacao', title: 'Procrastinação', subtitle: 'Vencer a procrastinação', percent: 30, bg: '#E67E22', icon: '⏳' },
  { id: 'vicios', title: 'Vícios', subtitle: 'Superar dependências', percent: 20, bg: '#9B59B6', icon: '🚫' },
]

export const lessonCategories = [
  { id: 'foco', title: 'Foco & Produtividade', icon: '🎯', bg: '#2D8A4E' },
  { id: 'emocoes', title: 'Inteligência Emocional', icon: '❤️', bg: '#E74C3C' },
  { id: 'relacionamentos', title: 'Relacionamentos', icon: '💬', bg: '#4A90D9' },
  { id: 'autocuidado', title: 'Autocuidado', icon: '🌟', bg: '#F5A623' },
]

export const quizOptions = [
  { id: 1, text: 'Trabalhar em um ambiente organizado', icon: '💡', selected: true },
  { id: 2, text: 'Ouvir música instrumental', icon: '🎧', selected: false },
  { id: 3, text: 'Deixar o celular por perto', icon: '📱', selected: false },
]

export const coachMessages = [
  { id: 1, from: 'user' as const, text: 'Meio desmotivado...' },
  {
    id: 2,
    from: 'pico' as const,
    text: 'Entendo... isso acontece! Que tal focar em uma pequena vitória hoje? Qual seria um passo pequeno que você pode dar agora?',
  },
]

export const quickReplies = ['Estudar 20 minutos', 'Organizar meu quarto', 'Fazer um treino leve']

export const weekDays = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D']
export const weekXp = [120, 180, 90, 210, 350, 280, 420]

export const levelRewards = [
  { icon: '🔥', label: '+100 XP' },
  { icon: '🛡️', label: 'Novo visual' },
  { icon: '🎨', label: 'Tema exclusivo' },
]

export const rewards = [
  { id: 1, title: 'Dia na praia', cost: 500, emoji: '🏖️' },
  { id: 2, title: 'Ingresso de cinema', cost: 300, emoji: '🎬' },
  { id: 3, title: 'Ingresso de show', cost: 800, emoji: '🎵' },
  { id: 4, title: 'Vale-presente', cost: 600, emoji: '🎁' },
  { id: 5, title: 'Fone Bluetooth', cost: 1200, emoji: '🎧' },
  { id: 6, title: 'Experiência VIP', cost: 2000, emoji: '⭐' },
]

export const challenges = [
  { id: 1, title: '7 dias de foco', progress: 3, total: 7, xp: 100, active: true },
  { id: 2, title: '5 dias sem redes sociais', progress: 2, total: 5, xp: 75, active: true },
  { id: 3, title: '30 dias de meditação', progress: 10, total: 30, xp: 300, active: true },
  { id: 4, title: 'Leitura semanal', progress: 7, total: 7, xp: 50, active: false },
]

export const shopItems = [
  { id: 1, title: 'Mochila', cost: 200, emoji: '🎒', category: 'itens' },
  { id: 2, title: 'Chapéu', cost: 150, emoji: '🎩', category: 'itens' },
  { id: 3, title: 'Óculos', cost: 100, emoji: '🕶️', category: 'itens' },
  { id: 4, title: 'Asas', cost: 500, emoji: '🪽', category: 'itens' },
  { id: 5, title: 'Pet Cacto', cost: 300, emoji: '🌵', category: 'pets' },
  { id: 6, title: 'Tema Deserto', cost: 250, emoji: '🏜️', category: 'temas' },
]

export const profileStats = [
  { label: 'Lições completas', value: 34 },
  { label: 'Tempo de estudo', value: '12h 30m' },
  { label: 'Missões concluídas', value: 128 },
  { label: 'Desafios completos', value: 5 },
]
