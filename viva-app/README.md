# VIVA! — App de Autodesenvolvimento

Frontend mockado do app **VIVA!** com mascote **Pico**, construído em React + TypeScript + Vite.

Layout **responsivo**: mobile (navegação inferior) e desktop (sidebar + grids).

## Como rodar

```bash
cd viva-app
npm install
npm run dev
```

## Breakpoint

- **Mobile** (< 1024px): bottom nav, layout em coluna única
- **Desktop** (≥ 1024px): sidebar navy, topbar com stats, grids multi-coluna

## Telas

| Rota | Mobile | Desktop |
|------|--------|---------|
| `/` | Boas-vindas com fundo do deserto | Split: deserto + login |
| `/foco` | Seleção de foco 3x3 | Grid ampliado |
| `/home` | Dashboard mobile | Dashboard com cards em grid |
| `/trilhas` | Categorias de lição | Grid 3x2 de trilhas |
| `/licao` | Quiz interativo | Hero + quiz + navegação |
| `/missoes` | Lista de missões | 2 colunas + sidebar |
| `/desafios` | Lista de desafios | 2 colunas + banner |
| `/recompensas` | Grid de prêmios | Grid 3 colunas |
| `/progresso` | Gráfico + áreas | Idem (via bottom nav) |
| `/perfil` | Perfil compacto | Stats + conquistas |
| `/loja` | Grid 2 colunas | Grid 4 colunas |
| `/coach` | Chat com Pico | Chat centralizado |
| `/trilha` | Timeline de hábitos | Timeline ampliada |
| `/sequencia` | Detalhe streak | Detalhe streak |
| `/level-up` | Tela fullscreen | Tela fullscreen |

## Navegação

**Mobile (bottom nav):** Jornada · Missões · Progresso · Perfil

**Desktop (sidebar):** Início · Trilhas · Missões · Desafios · Recompensas · Perfil · Loja · Configurações

## Assets

- `src/assets/mascote.png` — Pico
- `src/assets/desert-bg.png` — Fundo da tela de login/boas-vindas
