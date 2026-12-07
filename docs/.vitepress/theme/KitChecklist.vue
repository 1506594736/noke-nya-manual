<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData } from 'vitepress'
import { CheckCircle2, RotateCcw } from 'lucide-vue-next'

type KitSize = 6 | 8 | 10

interface KitItem {
  id: string
  tag: string
  nameZh: string
  nameEn: string
  descZh: string
  descEn: string
  qty: Record<KitSize, string>
}

const ITEMS: KitItem[] = [
  {
    id: 'trackers',
    tag: 'A',
    nameZh: '追踪器本体',
    nameEn: 'Trackers',
    descZh: '小方块主机，侧面有 SW0 功能键和指示灯，底部有充电金属触点',
    descEn: 'Square tracker units with side SW0 button, LED and bottom charging pins',
    qty: { 6: '6 个', 8: '8 个', 10: '10 个' },
  },
  {
    id: 'receiver',
    tag: 'B',
    nameZh: '2.4G 无线接收器',
    nameEn: '2.4G Wireless Receiver',
    descZh: '一端带金属天线螺口（SMA），一端插 USB 数据线连电脑；左侧有 SWO 金属键',
    descEn: 'Has a metal SMA antenna thread on one end, USB port on the other, and SWO button',
    qty: { 6: '1 个', 8: '1 个', 10: '1 个' },
  },
  {
    id: 'antenna',
    tag: 'C',
    nameZh: '接收器天线',
    nameEn: 'Receiver Antenna',
    descZh: '黑色棒状天线，使用前需要顺时针拧到接收器的金属螺口上',
    descEn: 'Black rod antenna; screw clockwise onto the receiver before connecting to PC',
    qty: { 6: '1 根', 8: '1 根', 10: '1 根' },
  },
  {
    id: 'dock',
    tag: 'D',
    nameZh: '充电底座',
    nameEn: 'Charging Dock',
    descZh: '带多排磁吸/触点槽，用于给追踪器充电，按左侧 SW0 键可一键批量开机',
    descEn: 'Multi-slot dock for charging trackers; press left SW0 button to batch power on',
    qty: { 6: '1 个', 8: '1 个', 10: '1 个' },
  },
  {
    id: 'chest',
    tag: 'E',
    nameZh: 'GoPro 胸挂',
    nameEn: 'GoPro Chest Mount',
    descZh: '背带式胸挂，搭配固定卡扣把胸部追踪器稳固在胸口正中',
    descEn: 'Chest harness used with the mount clip to hold the chest tracker centered',
    qty: { 6: '1 个', 8: '1 个', 10: '1 个' },
  },
  {
    id: 'strap-30',
    tag: 'F1',
    nameZh: '30 cm 短绑带',
    nameEn: '30 cm Short Straps',
    descZh: '最短的一组，用于固定小腿（8/10 点还会用于大臂或脚掌）',
    descEn: 'Shortest straps for ankles/lower legs (and arms/feet on 8/10-point kits)',
    qty: { 6: '2 根', 8: '4 根', 10: '6 根' },
  },
  {
    id: 'strap-56',
    tag: 'F2',
    nameZh: '56 cm 中绑带',
    nameEn: '56 cm Medium Straps',
    descZh: '中等长度，用于固定左、右大腿追踪器',
    descEn: 'Medium length straps for left and right thighs',
    qty: { 6: '2 根', 8: '2 根', 10: '2 根' },
  },
  {
    id: 'strap-86',
    tag: 'F3',
    nameZh: '86 cm 长绑带',
    nameEn: '86 cm Long Strap',
    descZh: '最长的一根，用于固定髋部（小腹/腰胯）追踪器',
    descEn: 'Longest strap for the hip/waist tracker',
    qty: { 6: '1 根', 8: '1 根', 10: '1 根' },
  },
  {
    id: 'clips',
    tag: 'G',
    nameZh: '配套卡扣',
    nameEn: 'Mounting Clips',
    descZh: '与绑带或胸挂组合后用来卡住追踪器（含防滑硅胶槽与快拆结构）',
    descEn: 'Clips that attach trackers to the chest mount and straps',
    qty: { 6: '6 个', 8: '8 个', 10: '10 个' },
  },
  {
    id: 'stickers',
    tag: 'H',
    nameZh: '部位标记贴纸',
    nameEn: 'Body Part Stickers',
    descZh: '先放一边！等第 4 步在 SlimeVR 软件里分配完点位再贴，避免贴错',
    descEn: 'Keep aside for now — apply in Step 4 after assigning trackers in SlimeVR',
    qty: { 6: '1 张', 8: '1 张', 10: '1 张' },
  },
]

const { lang } = useData()
const isEn = computed(() => lang.value === 'en-US')

const selectedKit = ref<KitSize>(6)
const checked = ref<Record<string, boolean>>({})

const checkedCount = computed(() => ITEMS.filter((i) => checked.value[i.id]).length)
const allChecked = computed(() => checkedCount.value === ITEMS.length)

function toggle(id: string) {
  checked.value[id] = !checked.value[id]
}

function resetAll() {
  checked.value = {}
}

function qtyLabel(raw: string) {
  if (!isEn.value) return raw
  return raw.replace(' 个', ' pcs').replace(' 根', ' pcs').replace(' 张', ' sheet')
}
</script>

<template>
  <div class="kit-checklist">
    <div class="kit-checklist__top">
      <div class="kit-checklist__tabs" role="tablist" :aria-label="isEn ? 'Select your kit' : '选择你购买的套餐'">
        <button
          v-for="size in ([6, 8, 10] as KitSize[])"
          :key="size"
          type="button"
          role="tab"
          class="kit-checklist__tab"
          :class="{ 'is-active': selectedKit === size }"
          :aria-selected="selectedKit === size"
          @click="selectedKit = size"
        >
          {{ isEn ? `${size}-Point Kit` : `${size} 点套餐` }}
        </button>
      </div>
      <div class="kit-checklist__progress">
        <span :class="{ 'is-done': allChecked }">
          <CheckCircle2 v-if="allChecked" :size="15" />
          {{ isEn ? `Checked ${checkedCount} / ${ITEMS.length}` : `已清点 ${checkedCount} / ${ITEMS.length}` }}
        </span>
        <button v-if="checkedCount > 0" type="button" class="kit-checklist__reset" @click="resetAll">
          <RotateCcw :size="13" />
          {{ isEn ? 'Reset' : '重置' }}
        </button>
      </div>
    </div>

    <ul class="kit-checklist__grid">
      <li
        v-for="item in ITEMS"
        :key="item.id"
        class="kit-checklist__card"
        :class="{ 'is-checked': checked[item.id] }"
        @click="toggle(item.id)"
      >
        <input
          type="checkbox"
          :checked="!!checked[item.id]"
          :aria-label="isEn ? item.nameEn : item.nameZh"
          @click.stop="toggle(item.id)"
        />
        <span class="kit-checklist__tag">{{ item.tag }}</span>
        <div class="kit-checklist__body">
          <div class="kit-checklist__row">
            <strong>{{ isEn ? item.nameEn : item.nameZh }}</strong>
            <span class="kit-checklist__qty">{{ qtyLabel(item.qty[selectedKit]) }}</span>
          </div>
          <p>{{ isEn ? item.descEn : item.descZh }}</p>
        </div>
      </li>
    </ul>

    <div v-if="allChecked" class="kit-checklist__banner">
      <CheckCircle2 :size="18" />
      <span>
        {{
          isEn
            ? 'All items accounted for! You are ready for Step 2: Assemble the receiver & power on.'
            : '配件全部清点完毕！点击下方「下一步」开始组装接收器并连接电脑。'
        }}
      </span>
    </div>
  </div>
</template>
