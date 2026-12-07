<script setup lang="ts">
import { Check, X } from 'lucide-vue-next'

defineProps<{
  doTitle?: string
  dontTitle?: string
  doItems: string[]
  dontItems: string[]
}>()
</script>

<template>
  <div class="do-dont">
    <div class="do-dont__col do-dont__col--do">
      <div class="do-dont__head">
        <span class="do-dont__icon"><Check :size="15" :stroke-width="2.8" /></span>
        <strong>{{ doTitle || '推荐做法' }}</strong>
      </div>
      <ul>
        <li v-for="(item, idx) in doItems" :key="idx">{{ item }}</li>
      </ul>
    </div>
    <div class="do-dont__col do-dont__col--dont">
      <div class="do-dont__head">
        <span class="do-dont__icon"><X :size="15" :stroke-width="2.8" /></span>
        <strong>{{ dontTitle || '避免这样' }}</strong>
      </div>
      <ul>
        <li v-for="(item, idx) in dontItems" :key="idx">{{ item }}</li>
      </ul>
    </div>
  </div>
</template>
