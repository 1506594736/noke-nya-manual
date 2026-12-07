<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vitepress'
import { Check } from 'lucide-vue-next'

interface FlowStep {
  path: string
  zh: string
  en: string
}

const ONBOARDING_FLOW: FlowStep[] = [
  { path: '/guide/unboxing', zh: '开箱配件', en: 'Unboxing' },
  { path: '/guide/quick-start', zh: '连接开机', en: 'Power On' },
  { path: '/guide/assembly', zh: '组装佩戴', en: 'Wearing' },
  { path: '/software/', zh: 'SlimeVR', en: 'SlimeVR' },
  { path: '/software/vrchat', zh: 'VRChat', en: 'VRChat' },
  { path: '/device/continuous-calibration', zh: '持续校准', en: 'Calibrate' },
]

const route = useRoute()

const isEn = computed(() =>
  route.path === '/en' ||
  route.path.startsWith('/en/') ||
  (typeof window !== 'undefined' && window.location.pathname.startsWith('/en/')),
)

const base = computed(() => {
  let p = route.path.replace(/\.html$/, '')
  if (p.startsWith('/en')) p = p.slice(3) || '/'
  if (p.length > 1) p = p.replace(/\/+$/, '')
  return p
})

const currentIdx = computed(() =>
  ONBOARDING_FLOW.findIndex((s) => s.path.replace(/\/+$/, '') === base.value),
)

const inFlow = computed(() => currentIdx.value >= 0)

const steps = computed(() =>
  ONBOARDING_FLOW.map((s, i) => ({
    num: i + 1,
    label: isEn.value ? s.en : s.zh,
    href: isEn.value ? '/en' + s.path : s.path,
    state: i < currentIdx.value ? 'done' : i === currentIdx.value ? 'active' : 'upcoming',
  })),
)
</script>

<template>
  <nav
    v-if="inFlow"
    class="setup-stepper"
    :aria-label="isEn ? 'First-time setup progress' : '首次上手进度'"
  >
    <div class="setup-stepper__header">
      <span class="setup-stepper__kicker">{{ isEn ? 'FIRST-TIME SETUP' : '从零上手进度' }}</span>
      <span class="setup-stepper__count">
        {{ isEn ? `Step ${currentIdx + 1} / ${steps.length}` : `第 ${currentIdx + 1} / ${steps.length} 步` }}
      </span>
    </div>
    <ol class="setup-stepper__list">
      <li
        v-for="s in steps"
        :key="s.num"
        class="setup-stepper__item"
        :class="`is-${s.state}`"
      >
        <a :href="s.href" :aria-current="s.state === 'active' ? 'step' : undefined">
          <span class="setup-stepper__dot">
            <Check v-if="s.state === 'done'" :size="13" :stroke-width="2.8" />
            <template v-else>{{ s.num }}</template>
          </span>
          <span class="setup-stepper__label">{{ s.label }}</span>
        </a>
      </li>
    </ol>
  </nav>
</template>
