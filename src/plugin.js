import { THEMES_AREA } from '@hermes/plugin-sdk'

const dawn = {
  background: '#f2eee4',
  foreground: '#141118',
  card: '#faf7f0',
  cardForeground: '#141118',
  muted: '#e9e3d6',
  mutedForeground: '#5f5a60',
  popover: '#faf7f0',
  popoverForeground: '#141118',
  primary: '#0b6f60',
  primaryForeground: '#ffffff',
  secondary: '#e6e0d2',
  secondaryForeground: '#3a353d',
  accent: '#e3e6da',
  accentForeground: '#141118',
  border: '#d9d2c3',
  input: '#cfc7b7',
  ring: '#0b6f60',
  midground: '#0b6f60',
  midgroundForeground: '#ffffff',
  composerRing: '#3c8d80',
  destructive: '#b3264f',
  destructiveForeground: '#ffffff',
  sidebarBackground: '#f2eee4',
  sidebarBorder: '#d9d2c3',
  userBubble: '#faf7f0',
  userBubbleBorder: '#d9d2c3'
}

const night = {
  background: '#09090e',
  foreground: '#ebeaf4',
  card: '#141418',
  cardForeground: '#ebeaf4',
  muted: '#17171c',
  mutedForeground: '#9a99a4',
  popover: '#131318',
  popoverForeground: '#ebeaf4',
  primary: '#70efc4',
  primaryForeground: '#06231a',
  secondary: '#19181e',
  secondaryForeground: '#cfced9',
  accent: '#1a2326',
  accentForeground: '#ebeaf4',
  border: '#26262d',
  input: '#2e2e36',
  ring: '#70efc4',
  midground: '#70efc4',
  midgroundForeground: '#06231a',
  composerRing: '#4c9780',
  destructive: '#ff7f9f',
  destructiveForeground: '#2b0612',
  sidebarBackground: '#09090e',
  sidebarBorder: '#26262d',
  userBubble: '#141418',
  userBubbleBorder: '#2e2e36'
}

const dawnTerminal = {
  foreground: '#141118',
  cursor: '#b52f70',
  selectionBackground: '#0b6f6033',
  black: '#141118',
  red: '#b3264f',
  green: '#0b6f60',
  yellow: '#7d5a00',
  blue: '#1b659c',
  magenta: '#b52f70',
  cyan: '#0a6a7a',
  white: '#5f5a60',
  brightBlack: '#6c666d',
  brightRed: '#bd2b57',
  brightGreen: '#0c7566',
  brightYellow: '#806000',
  brightBlue: '#216ba3',
  brightMagenta: '#6d4fa8',
  brightCyan: '#0b7080',
  brightWhite: '#141118'
}

const nightTerminal = {
  foreground: '#ebeaf4',
  cursor: '#70efc4',
  selectionBackground: '#70efc433',
  black: '#26262d',
  red: '#ff7f9f',
  green: '#70efc4',
  yellow: '#f2d08a',
  blue: '#4fb3e8',
  magenta: '#a892e8',
  cyan: '#6fd6e6',
  white: '#cfced9',
  brightBlack: '#83828d',
  brightRed: '#ffa3ba',
  brightGreen: '#aaf0d4',
  brightYellow: '#ffe3ab',
  brightBlue: '#86cdf5',
  brightMagenta: '#c4b4f5',
  brightCyan: '#9de6f0',
  brightWhite: '#ffffff'
}

const ROOT = ":root[data-hermes-theme^='borealis-glass']"

const details = `
${ROOT} {
  --borealis-line: ${dawn.input};
  --borealis-tab: ${dawn.card};
}

${ROOT}.dark {
  --borealis-line: ${night.input};
  --borealis-tab: ${night.secondary};
}

${ROOT} [data-slot='pane-tab'] {
  --pane-tab-active-accent: transparent;
  --pane-tab-active-bg: var(--borealis-tab);
  font-family: var(--font-mono);
}

${ROOT} [data-slot='pane-tab'][data-active='true']:not([data-vertical])::before {
  position: absolute;
  top: calc(50% - 3px);
  left: 0;
  width: 6px;
  height: 6px;
  background: repeating-conic-gradient(var(--theme-primary) 0 25%, transparent 0 50%) 0 0 / 2px 2px;
  content: '';
  pointer-events: none;
}

${ROOT} [data-panel-header]::after {
  position: absolute;
  z-index: 1;
  top: 100%;
  right: 0;
  left: 0;
  height: 4px;
  background: var(--borealis-line);
  mask: url('__FRINGE_BELOW__') 0 0 / 8px 4px repeat-x;
  content: '';
  image-rendering: pixelated;
  pointer-events: none;
}

${ROOT} [data-slot='sidebar']::after {
  position: absolute;
  z-index: 1;
  top: 0;
  right: 0;
  bottom: 0;
  width: 4px;
  background: var(--borealis-line);
  mask: url('__FRINGE_LEFT__') 0 0 / 4px 8px repeat-y;
  content: '';
  image-rendering: pixelated;
  pointer-events: none;
}

${ROOT} [data-slot='composer-surface'] {
  border-color: var(--dt-composer-ring) !important;
  border-radius: 5px;
}

${ROOT} [data-slot='composer-trailing-actions'] button[data-variant='default'][data-size='icon'] {
  border-radius: 3px;
  background: var(--theme-primary);
  color: var(--dt-primary-foreground);
}

${ROOT}:not([data-shell='portal']) [data-slot='pane-tab'][data-active='true']:not([data-vertical]) {
  padding-left: 13px;
}

${ROOT}[data-shell='portal']:not([data-portal-accent]) {
  --portal-raw-accent: ${dawn.primary};
  --portal-raw-accent-on: ${dawn.primaryForeground};
  --portal-raw-accent-ink-light: ${dawn.primary};
  --portal-raw-accent-ink-dark: ${night.primary};
  --portal-spectrum-red: ${nightTerminal.magenta};
  --portal-spectrum-yellow: ${nightTerminal.blue};
}

${ROOT}.dark[data-shell='portal']:not([data-portal-accent]) {
  --portal-raw-accent: ${night.primary};
  --portal-raw-accent-on: ${night.primaryForeground};
}
`

const landscape = `
${ROOT} {
  --borealis-scene: url('__DAWN__') 50% 100% / 2880px 672px repeat-x fixed;
}

${ROOT}.dark {
  --borealis-scene:
    url('__MOON__') right 234px top 180px / 75px 75px no-repeat fixed,
    url('__STARS__') 50% 0 / 1920px 540px repeat-x fixed,
    url('__NIGHT__') 50% 100% / 2880px 672px repeat-x fixed;
}

${ROOT} body::before {
  position: fixed;
  z-index: -1;
  inset: 0;
  background: var(--borealis-scene);
  content: '';
  image-rendering: pixelated;
  pointer-events: none;
}

${ROOT}:not([data-shell='portal'], [data-hermes-glass]) {
  --ui-chat-surface-background: transparent;
  --ui-sidebar-surface-background: transparent;
  --ui-editor-surface-background: transparent;
  --ui-terminal-surface-background: var(--ui-bg-chrome);
}

${ROOT}:not([data-shell='portal'], [data-hermes-glass]) body::before {
  background: var(--borealis-scene), var(--ui-bg-chrome);
}

${ROOT}:not([data-shell='portal'], [data-hermes-glass]) :is([data-contrib-shell], [data-slot='sidebar-wrapper']) {
  background-color: transparent !important;
}

${ROOT}:not([data-shell='portal'], [data-hermes-glass]) :is([data-glass-opaque], [data-glass-raised]) {
  --ui-chat-surface-background: var(--ui-bg-chrome);
  --ui-editor-surface-background: var(--ui-bg-chrome);
  --ui-sidebar-surface-background: var(--ui-bg-sidebar);
}

${ROOT}[data-shell='portal'][data-custom-skin] {
  --artwork-paint: var(--borealis-scene), linear-gradient(var(--portal-surface-canvas), var(--portal-surface-canvas));
  --artwork-blend: normal;
  --portal-surface-stage-veil: transparent;
  --portal-surface-stage-veil-conversation: transparent;
  --portal-sidebar-panel-background: transparent;
}

${ROOT}[data-shell='portal'] :is([data-contrib-shell], [data-tree-group], [data-page-surface], [data-slot='page-toolbar'], [data-glass-raised], .page-sidebar-panel, [data-slot='composer-dock'], [data-slot='aui_sticky-prompt-edge'])::before,
${ROOT}[data-shell='portal'] :is([data-contrib-shell], [data-tree-group], [data-page-surface], [data-slot='page-toolbar'], [data-glass-raised], .page-sidebar-panel, [data-slot='composer-dock'], [data-slot='aui_sticky-prompt-edge'])::after,
${ROOT}[data-shell='portal'] :is([data-contrib-shell], [data-page-surface], [data-slot='page-toolbar'], [data-glass-raised], .page-sidebar-panel, [data-slot='aui_sticky-prompt-edge']) {
  image-rendering: pixelated;
}
`

const colors = { colors: dawn, darkColors: night, terminal: dawnTerminal, darkTerminal: nightTerminal }

export default {
  id: 'borealis-glass',
  name: 'Borealis Glass',
  description: 'A still pixel aurora for Hermes, by night and at dawn.',
  register(ctx) {
    ctx.register({
      id: 'theme',
      area: THEMES_AREA,
      data: {
        ...colors,
        name: 'borealis-glass',
        label: 'Borealis Glass',
        description: 'A still pixel aurora over mountains and a lake',
        customCSS: details + landscape
      }
    })
    ctx.register({
      id: 'plain',
      area: THEMES_AREA,
      data: {
        ...colors,
        name: 'borealis-glass-plain',
        label: 'Borealis Glass Plain',
        description: 'The same colors and details, without the landscape',
        customCSS: details
      }
    })
  }
}
