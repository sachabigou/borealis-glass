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
  mask: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAEBAMAAABB42PDAAAABlBMVEUAAAAAAAClZ7nPAAAAAnRSTlMA/1uRIrUAAAAaSURBVHjaBcEBAQAACMMg1sD3LyvYNlWcIx4FzwBqOaF3vAAAAABJRU5ErkJggg==') 0 0 / 8px 4px repeat-x;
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
  mask: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAIBAMAAAAsHUM2AAAABlBMVEUAAAAAAAClZ7nPAAAAAnRSTlMA/1uRIrUAAAAYSURBVHjaY2BgZGAQZGBkZBAQZICzGQQBA+oAW2VXQrgAAAAASUVORK5CYII=') 0 0 / 4px 8px repeat-y;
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
  --borealis-scene: url('data:image/png;base64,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') 50% 100% / 2880px 672px repeat-x fixed;
}

${ROOT}.dark {
  --borealis-scene:
    url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAZBAMAAAA2x5hQAAAAD1BMVEUAAABBNVMoc6Rt5Lel5MNJk7ZjAAAABXRSTlMAKSkpKS45nO0AAABYSURBVHjadZDRDQAhCEP9uI1gABO6/0wmVxDr5fjipVUKY3zqASCwkVCYgHlKFJXYhdMqRGOklWS+yRyGk9AUKdU7pR7PWRW0f5lvzvhNrftdu+tdrpt1LbqfNbSY0jW6AAAAAElFTkSuQmCC') right 234px top 180px / 75px 75px no-repeat fixed,
    url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAoAAAAC0BAMAAAD2l4CCAAAAD1BMVEUAAABBNVMoc6Rt5Lel5MNJk7ZjAAAABXRSTlMAKSkpKS45nO0AAACySURBVHja7doxDoAgDAVQkl6I+5/Oic3IVkt5b3MwBlT6i44BAEC+aQoAXoQpuLoIuv8AoHXFnQWASuxVAABUZovDdAMAIPwZPgAAALDE5hgAAICMbgw82wDcxO9mQJFAGSYMELdA0gBAQgJAlAcArQ0AAKAtALAUAYCaBwDINiSKhlcCQARQowFA0WszrPnTuQAAgLZMlwdAY7bOAKzRAABAMfW/MGhX4EBeXABEW/jwACb7BJB7Q8NeAAAAAElFTkSuQmCC') 50% 0 / 1920px 540px repeat-x fixed,
    url('data:image/png;base64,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') 50% 100% / 2880px 672px repeat-x fixed;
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
