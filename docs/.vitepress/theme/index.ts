import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import ManualHome from './ManualHome.vue'
import SupportFab from './SupportFab.vue'
import KitChecklist from './KitChecklist.vue'
import DoDontCard from './DoDontCard.vue'
import LedStatusGuide from './LedStatusGuide.vue'
import StepMeta from './StepMeta.vue'
import Layout from './Layout.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ManualHome', ManualHome)
    app.component('SupportFab', SupportFab)
    app.component('KitChecklist', KitChecklist)
    app.component('DoDontCard', DoDontCard)
    app.component('LedStatusGuide', LedStatusGuide)
    app.component('StepMeta', StepMeta)
  },
  Layout,
} satisfies Theme
