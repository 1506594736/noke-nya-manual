<script setup lang="ts">
import { Clock, MapPin, Repeat } from 'lucide-vue-next'

defineProps<{
  scene: string
  duration: string
  frequency: string
  summary: string
}>()
</script>

<template>
  <div class="step-meta">
    <div class="step-meta__pills">
      <span class="step-meta__pill">
        <MapPin :size="13" />
        {{ scene }}
      </span>
      <span class="step-meta__pill">
        <Clock :size="13" />
        {{ duration }}
      </span>
      <span class="step-meta__pill step-meta__pill--accent">
        <Repeat :size="13" />
        {{ frequency }}
      </span>
    </div>
    <p class="step-meta__summary">{{ summary }}</p>
  </div>
</template>
