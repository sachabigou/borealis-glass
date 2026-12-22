import { THEMES_AREA } from '@hermes/plugin-sdk'

const NIGHT_SKY = '__NIGHT_SKY__'
const DAWN_SKY = '__DAWN_SKY__'

const dawn = {
  background: '#f1f5f6',
  foreground: '#07161c',
  card: '#ffffff',
  cardForeground: '#07161c',
  muted: '#e3ebed',
  mutedForeground: '#4c6169',
  popover: '#ffffff',
  popoverForeground: '#07161c',
  primary: '#0b7558',
  primaryForeground: '#ffffff',
  secondary: '#dfe9ea',
  secondaryForeground: '#1f3a42',
  accent: '#dcefe9',
  accentForeground: '#07161c',
  border: '#cbd8db',
  input: '#bccdd1',
  ring: '#0b7558',
  midground: '#0b7558',
  midgroundForeground: '#ffffff',
  composerRing: '#5d4cc2',
  destructive: '#b3264f',
  destructiveForeground: '#ffffff',
  sidebarBackground: '#e8eff1',
  sidebarBorder: '#cbd8db',
  userBubble: '#e2f1ec',
  userBubbleBorder: '#bcd9cf'
}

const night = {
  background: '#0a1218',
  foreground: '#e2edec',
  card: '#101c24',
  cardForeground: '#e2edec',
  muted: '#14222b',
  mutedForeground: '#93a9ac',
  popover: '#13212a',
  popoverForeground: '#e2edec',
  primary: '#5fe0ae',
  primaryForeground: '#04231a',
  secondary: '#182a33',
  secondaryForeground: '#cfe0df',
  accent: '#17343a',
  accentForeground: '#e2edec',
  border: '#21343d',
  input: '#2b424c',
  ring: '#5fe0ae',
  midground: '#5fe0ae',
  midgroundForeground: '#04231a',
  composerRing: '#a493ff',
  destructive: '#f27a9b',
  destructiveForeground: '#2b0612',
  sidebarBackground: '#0c161d',
  sidebarBorder: '#1c2e37',
  userBubble: '#16303a',
  userBubbleBorder: '#26464f'
}

const dawnTerminal = {
  foreground: '#07161c',
  cursor: '#5d4cc2',
  selectionBackground: '#0b755833',
  black: '#07161c',
  red: '#b3264f',
  green: '#0b7558',
  yellow: '#7d5a00',
  blue: '#1f63b0',
  magenta: '#5d4cc2',
  cyan: '#0a6f80',
  white: '#4c6169',
  brightBlack: '#5a6f77',
  brightRed: '#c22c5a',
  brightGreen: '#0c7d5e',
  brightYellow: '#8a6400',
  brightBlue: '#2a6fbe',
  brightMagenta: '#6c5bd0',
  brightCyan: '#0b7a8c',
  brightWhite: '#07161c'
}

const nightTerminal = {
  foreground: '#e2edec',
  cursor: '#5fe0ae',
  selectionBackground: '#5fe0ae33',
  black: '#22353e',
  red: '#f27a9b',
  green: '#5fe0ae',
  yellow: '#f0cb84',
  blue: '#7db8ff',
  magenta: '#a493ff',
  cyan: '#5fd2dc',
  white: '#c8d8d8',
  brightBlack: '#7d9499',
  brightRed: '#ff9db6',
  brightGreen: '#8df0c8',
  brightYellow: '#ffdfa6',
  brightBlue: '#a5ceff',
  brightMagenta: '#c2b6ff',
  brightCyan: '#8fe6ed',
  brightWhite: '#ffffff'
}

const customCSS = `
:root[data-hermes-theme^='borealis-glass'] {
  --borealis-sky: url('${DAWN_SKY}');
}

:root.dark[data-hermes-theme^='borealis-glass'] {
  --borealis-sky: url('${NIGHT_SKY}');
}

:root[data-hermes-theme^='borealis-glass'][data-shell='portal'][data-custom-skin] {
  --artwork-image: var(--borealis-sky);
  --artwork-x: -5;
  --artwork-y: -5;
  --artwork-w: 1280;
  --artwork-h: 880;
  --portal-text-secondary: color-mix(in srgb, var(--ui-base) 84%, transparent);
  --portal-text-tertiary: color-mix(in srgb, var(--ui-base) 78%, transparent);
  --portal-text-quaternary: color-mix(in srgb, var(--ui-base) 72%, transparent);
  --portal-surface-stage-veil: color-mix(in srgb, var(--theme-background-seed) 15%, transparent);
  --portal-surface-stage-veil-conversation: color-mix(in srgb, var(--theme-background-seed) 55%, transparent);
  --portal-sidebar-panel-background: color-mix(in srgb, var(--ui-bg-sidebar) 45%, transparent);
}

:root[data-hermes-theme^='borealis-glass'][data-shell='portal']:not([data-portal-accent]) {
  --portal-raw-accent: ${dawn.primary};
  --portal-raw-accent-on: ${dawn.primaryForeground};
  --portal-raw-accent-ink-light: ${dawn.primary};
  --portal-raw-accent-ink-dark: ${night.primary};
  --portal-spectrum-red: ${nightTerminal.magenta};
  --portal-spectrum-yellow: ${nightTerminal.red};
}

:root.dark[data-hermes-theme^='borealis-glass'][data-shell='portal']:not([data-portal-accent]) {
  --portal-raw-accent: ${night.primary};
  --portal-raw-accent-on: ${night.primaryForeground};
}

:root[data-hermes-theme^='borealis-glass'][data-shell='portal'] [data-slot='composer-dock'][data-redesigned-composer]:not([data-popped-out])::before {
  background-image: none;
}

:root[data-hermes-theme^='borealis-glass'][data-hermes-glass] body::before {
  position: fixed;
  z-index: -1;
  inset: 0;
  background: var(--borealis-sky) center / cover no-repeat;
  content: '';
  pointer-events: none;
}
`

export default {
  id: 'borealis-glass',
  name: 'Borealis Glass',
  description: 'A still aurora for Hermes, by night and at dawn.',
  register(ctx) {
    ctx.register({
      id: 'theme',
      area: THEMES_AREA,
      data: {
        name: 'borealis-glass',
        label: 'Borealis Glass',
        description: 'A still aurora, by night and at dawn',
        colors: dawn,
        darkColors: night,
        terminal: dawnTerminal,
        darkTerminal: nightTerminal,
        customCSS
      }
    })
  }
}
