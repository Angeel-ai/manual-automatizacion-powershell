import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Manual de Automatización de Tareas con PowerShell',
  description: 'Manual técnico de PowerShell - 2º SMR',
  base: '/manual-automatizacion-powershell/',
  themeConfig: {
    nav: [
      { text: 'Inicio', link: '/' },
      { text: 'Cmdlets principales', link: '/bloque1/cmdlets-principales' },
      { text: 'Administración remota y scripts', link: '/bloque2/administracion-remota-scripts' },
    ],
    sidebar: [
      {
        text: 'Bloque 1: Cmdlets principales',
        items: [
          { text: 'Cmdlets principales', link: '/bloque1/cmdlets-principales' },
        ],
      },
      {
        text: 'Bloque 2: Administración remota y scripts',
        items: [
          { text: 'Administración remota y scripts', link: '/bloque2/administracion-remota-scripts' },
        ],
      },
    ],
  },
})
