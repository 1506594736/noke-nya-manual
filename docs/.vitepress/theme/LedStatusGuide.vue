<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData } from 'vitepress'

type Era = 'new' | 'old'
type Category = 'common' | 'status' | 'action' | 'calib'

interface LedItem {
  id: string
  category: Category
  /** CSS class suffix controlling color + exact timing animation */
  fx: string
  titleZh: string
  titleEn: string
  patternZh: string
  patternEn: string
  meaningZh: string
  meaningEn: string
  noteZh?: string
  noteEn?: string
}

const props = withDefaults(
  defineProps<{
    /** compact = 只显示最常用的核心场景（适合快速开始页）；full = 含分类筛选的完整图鉴（适合充电与按键页） */
    mode?: 'compact' | 'full'
  }>(),
  { mode: 'compact' },
)

const { lang } = useData()
const isEn = computed(() => lang.value === 'en-US')

const era = ref<Era>('new')
const activeCat = ref<Category>('common')

const NEW_ITEMS: LedItem[] = [
  // —— 最常用（覆盖 90% 日常场景） ——
  {
    id: 'boot',
    category: 'common',
    fx: 'white-boot',
    titleZh: '开机 / 休眠唤醒',
    titleEn: 'Power On / Wake Up',
    patternZh: '白灯快闪 3 次（共 1.2 秒）',
    patternEn: 'White 3× quick blinks (1.2 s)',
    meaningZh: '261127+ 新固件每次开机或晃动唤醒都会先白闪 3 次（261120 上电全黑）。',
    meaningEn: 'On 261127+, trackers blink white 3× on boot or WOM wake (261120 boots dark).',
  },
  {
    id: 'ready',
    category: 'common',
    fx: 'green-heartbeat',
    titleZh: '正常就绪（已连接）',
    titleEn: 'Ready (Connected)',
    patternZh: '微弱绿灯每 10 秒闪 1 次',
    patternEn: 'Dim green flash every 10 s',
    meaningZh: '亮度仅 20%、亮 0.2s 灭 9.8s，非常微弱属正常现象！多台设备会同步一起闪。',
    meaningEn: 'Only 20% brightness (0.2s on / 9.8s off) — very dim by design! First flash may take up to ~20 s.',
  },
  {
    id: 'unpaired',
    category: 'common',
    fx: 'blue-2s',
    titleZh: '未连接 / 配对中 / 重连中',
    titleEn: 'Disconnected / Pairing',
    patternZh: '蓝灯每 2 秒闪 1 次（亮 0.2s）',
    patternEn: 'Blue 1× every 2 s (0.2s on)',
    meaningZh: '「未配对」「正在配对」「断线重连」三种状态外观完全相同，需在 SlimeVR 界面区分。',
    meaningEn: 'Unpaired, pairing, and reconnecting look identical. Triple-press SW0 to clear & re-pair.',
  },
  {
    id: 'paired',
    category: 'common',
    fx: 'green-burst4',
    titleZh: '配对成功 / 操作成功',
    titleEn: 'Paired / Action Succeeded',
    patternZh: '先黑 0.6s → 绿灯快闪 4 次',
    patternEn: '0.6s pause → Green 4× fast',
    meaningZh: '无线配对完成，打开 SlimeVR 即可识别。闪之前会先熄灯 0.6 秒，不是没反应。',
    meaningEn: 'Pairing succeeded! Note the intentional 0.6 s dark gap before the 4 green flashes.',
  },
  {
    id: 'imu-calib',
    category: 'common',
    fx: 'cyan-calib-seq',
    titleZh: '陀螺仪校准中',
    titleEn: 'IMU Calibration',
    patternZh: '青灯闪 1 次 → 常亮 4~6s → 绿闪 4 次',
    patternEn: 'Cyan 1× → Solid 4–6s → Green 4×',
    meaningZh: '双击底座或追踪器 SW0 触发；青灯常亮期间请保持绝对静止，绿灯闪 4 次即完成。',
    meaningEn: 'Double-press SW0 to start. Keep completely still while solid cyan; 4 green flashes = done.',
  },
  {
    id: 'charging',
    category: 'common',
    fx: 'amber-breathe',
    titleZh: '充电中',
    titleEn: 'Charging',
    patternZh: '琥珀色 5 秒呼吸',
    patternEn: 'Amber 5 s breathing',
    meaningZh: '放入充电底座正常充电中；多台设备同时充电时呼吸节奏会自动对齐。',
    meaningEn: 'Charging normally in the dock; multiple trackers breathe in sync.',
  },
  {
    id: 'dfu',
    category: 'common',
    fx: 'red-dfu',
    titleZh: 'DFU 固件刷写模式（USB）',
    titleEn: 'DFU Bootloader (USB)',
    patternZh: '红灯持续闪烁',
    patternEn: 'Red continuous blink',
    meaningZh: '由 UF2 Bootloader 独立控制（与固件版本无关）；连按 RST 3 次或 SW0 4~6 次进入。',
    meaningEn: 'Controlled by UF2 bootloader (same across versions). Press RST 3× or SW0 4–6× to enter.',
  },
  {
    id: 'ota',
    category: 'common',
    fx: 'purple-breathe',
    titleZh: 'OTA 无线升级中',
    titleEn: 'ESB OTA Updating',
    patternZh: '紫灯 5 秒呼吸',
    patternEn: 'Purple 5 s breathing',
    meaningZh: '由接收器发起无线升级时出现，升级过程中请勿断电或关机。',
    meaningEn: 'Active wireless firmware update from the receiver. Do NOT power off during update.',
  },

  // —— 完整状态类补充 ——
  {
    id: 'init',
    category: 'status',
    fx: 'cyan-breathe',
    titleZh: '传感器初始化中',
    titleEn: 'Sensor Initializing',
    patternZh: '青灯 5 秒呼吸',
    patternEn: 'Cyan 5 s breathing',
    meaningZh: '刚开机传感器自检中，通常几秒内转为正常就绪或等待连接。',
    meaningEn: 'Sensors are initializing after boot; transitions automatically in a few seconds.',
  },
  {
    id: 'charged',
    category: 'status',
    fx: 'green-dim-solid',
    titleZh: '已充满电',
    titleEn: 'Fully Charged',
    patternZh: '微弱绿灯常亮',
    patternEn: 'Dim green solid',
    meaningZh: '充电完成（亮度仅 20%，光线较亮时需凑近观察）。',
    meaningEn: 'Battery full (20% brightness — subtle in bright rooms).',
  },
  {
    id: 'low-batt',
    category: 'status',
    fx: 'amber-lowbatt',
    titleZh: '低电量警告',
    titleEn: 'Low Battery',
    patternZh: '琥珀色双短闪（每 10 秒 1 次）',
    patternEn: 'Amber double-blink every 10 s',
    meaningZh: '电量即将耗尽，请尽快放回充电底座补电。',
    meaningEn: 'Battery low — place tracker in the charging dock soon.',
  },
  {
    id: 'fault',
    category: 'status',
    fx: 'red-fault',
    titleZh: '传感器 / 系统 / 安全故障',
    titleEn: 'Sensor / System / Safety Fault',
    patternZh: '红灯长闪 2 次（每 5 秒循环）',
    patternEn: 'Red 2× long blinks (every 5 s)',
    meaningZh: '新固件红灯专用于硬件/安全故障，不再表示断连；且无法靠闪几次区分类型，请看 SlimeVR 日志。',
    meaningEn: 'Red is reserved for hardware/safety faults (not disconnects). Check SlimeVR logs for exact cause.',
  },
  {
    id: 'shutdown',
    category: 'status',
    fx: 'cyan-fadeout',
    titleZh: '关机中',
    titleEn: 'Shutting Down',
    patternZh: '青灯 1 秒渐暗后熄灭',
    patternEn: 'Cyan 1 s fade-out then off',
    meaningZh: '长按 SW0 或接收器批量关机后出现，熄灭即完全关机。',
    meaningEn: 'Shown during power-off via SW0 hold or receiver batch-off.',
  },

  // —— 操作反馈类 ——
  {
    id: 'btn-press',
    category: 'action',
    fx: 'cyan-solid',
    titleZh: '按键按下 / 受理',
    titleEn: 'Button Press / Accepted',
    patternZh: '青灯常亮（连按 N 次闪 N 次）',
    patternEn: 'Cyan solid (N presses = N blinks)',
    meaningZh: '按住立刻亮青灯，超 1 秒渐暗，超 2.5 秒转闪烁；单次受理后闪 1 次青灯。',
    meaningEn: 'Lights cyan immediately while held; dims after 1 s, blinks after 2.5 s.',
  },
  {
    id: 'ping',
    category: 'action',
    fx: 'cyan-ping',
    titleZh: '识别设备（PING）',
    titleEn: 'Identify Device (PING)',
    patternZh: '青灯每 2 秒闪 2 次（持续 6 秒）',
    patternEn: 'Cyan 2× every 2 s (for 6 s)',
    meaningZh: '在 SlimeVR 软件中点击定位/识别设备时触发，方便找到手里是哪一个。',
    meaningEn: 'Triggered from SlimeVR to locate a specific tracker physically.',
  },
  {
    id: 'partial',
    category: 'action',
    fx: 'amber-burst2',
    titleZh: '部分成功 / 未保存',
    titleEn: 'Partial Success / Unsaved',
    patternZh: '琥珀色闪 2 次',
    patternEn: 'Amber 2× blinks',
    meaningZh: '如配对成功但参数写盘失败时会闪琥珀色 2 次，而非绿灯 4 次。',
    meaningEn: 'Applied in memory but failed to save (e.g., pairing write failure).',
  },
  {
    id: 'fail',
    category: 'action',
    fx: 'red-burst2',
    titleZh: '操作失败 / 被拒绝',
    titleEn: 'Action Failed / Rejected',
    patternZh: '红灯闪 2 次',
    patternEn: 'Red 2× blinks',
    meaningZh: '当前操作未通过或校准失败，可检查条件后重试。',
    meaningEn: 'Command rejected or calibration failed; retry after checking conditions.',
  },

  // —— 校准类 ——
  {
    id: 'calib-still',
    category: 'calib',
    fx: 'cyan-solid',
    titleZh: '等待静止 / 采集静止样本',
    titleEn: 'Waiting Still / Sampling',
    patternZh: '青灯常亮',
    patternEn: 'Cyan solid',
    meaningZh: '陀螺仪或 6 面校准静止阶段，请保持设备完全静止不要碰桌子。',
    meaningEn: 'Keep tracker completely still while collecting stationary samples.',
  },
  {
    id: 'calib-rotate',
    category: 'calib',
    fx: 'purple-ping',
    titleZh: '磁力计校准 · 旋转采集',
    titleEn: 'Magnetometer · Rotate',
    patternZh: '紫灯每 2 秒闪 2 次',
    patternEn: 'Purple 2× every 2 s',
    meaningZh: '磁校准期间请缓慢多角度 8 字旋转追踪器以采集磁场样本。',
    meaningEn: 'Slowly rotate the tracker in all orientations to collect magnetic samples.',
  },
  {
    id: 'calib-proc',
    category: 'calib',
    fx: 'purple-breathe',
    titleZh: '校准数据处理中',
    titleEn: 'Processing Calibration',
    patternZh: '紫灯 5 秒呼吸',
    patternEn: 'Purple 5 s breathing',
    meaningZh: '正在计算校准结果，完成后会转为绿灯闪 4 次（成功）或红灯闪 2 次（失败）。',
    meaningEn: 'Computing calibration parameters; ends with 4 green flashes (OK) or 2 red flashes (fail).',
  },
]

const OLD_ITEMS: LedItem[] = [
  {
    id: 'old-ready',
    category: 'common',
    fx: 'yg-heartbeat',
    titleZh: '正常就绪（心跳）',
    titleEn: 'Ready (Heartbeat)',
    patternZh: '黄绿灯每 10 秒闪 1 次（亮 0.3s）',
    patternEn: 'Yellow-green 1× every 10 s',
    meaningZh: '旧版未配对时也会显示相同的黄绿心跳，无法仅靠心跳判断有没有连上。',
    meaningEn: 'On old firmware, even unpaired trackers show this same yellow-green heartbeat.',
  },
  {
    id: 'old-pair',
    category: 'common',
    fx: 'blue-1s',
    titleZh: '等待配对（配对模式）',
    titleEn: 'Waiting to Pair',
    patternZh: '亮蓝灯每秒闪 1 次（亮 0.1s）',
    patternEn: 'Bright blue 1× / sec',
    meaningZh: '接收器或追踪器处于配对模式，正在等待握手。',
    meaningEn: 'Tracker or receiver is in pairing mode waiting for handshake.',
  },
  {
    id: 'old-paired',
    category: 'common',
    fx: 'green-burst4-old',
    titleZh: '配对成功',
    titleEn: 'Paired Successfully',
    patternZh: '绿灯快速闪 4 次',
    patternEn: 'Green 4× fast blinks',
    meaningZh: '无线配对完成，打开 SlimeVR 即可识别。',
    meaningEn: 'Wireless pairing succeeded; open SlimeVR to see the device.',
  },
  {
    id: 'old-imu',
    category: 'common',
    fx: 'yg-calib-old',
    titleZh: '陀螺仪校准中',
    titleEn: 'IMU Calibration',
    patternZh: '黄绿慢闪 → 常亮采集 → 绿闪 4 次',
    patternEn: 'Yellow-green slow blink → solid → green 4×',
    meaningZh: '开头持续慢闪等待静止，进入常亮采集期后请保持绝对静止。',
    meaningEn: 'Slow blinks while waiting to be still, solid while sampling, then 4 green flashes.',
  },
  {
    id: 'old-charging',
    category: 'common',
    fx: 'orange-breathe',
    titleZh: '充电中',
    titleEn: 'Charging',
    patternZh: '橙灯呼吸',
    patternEn: 'Orange breathing',
    meaningZh: '放入充电底座充电中（旧固件色偏橙红）。',
    meaningEn: 'Charging in dock (warmer orange on older firmware).',
  },
  {
    id: 'old-err',
    category: 'common',
    fx: 'red-err3',
    titleZh: '故障 / 连接错误（按闪次区分）',
    titleEn: 'Error (Count Blinks)',
    patternZh: '红灯闪 2 次传感器 / 3 次断连 / 4 次系统',
    patternEn: 'Red 2× sensor / 3× disconnect / 4× system',
    meaningZh: '旧固件用红灯闪 3 次提示连接失败（261120+ 新固件已改为蓝灯 2 秒一闪）。',
    meaningEn: 'Old firmware uses 3 red blinks for disconnect (changed to blue 2s blink in 261120+).',
  },
  {
    id: 'old-dfu',
    category: 'common',
    fx: 'red-dfu',
    titleZh: 'DFU 固件刷写模式（USB）',
    titleEn: 'DFU Bootloader (USB)',
    patternZh: '红灯持续闪烁',
    patternEn: 'Red continuous blink',
    meaningZh: 'UF2 Bootloader 控制，连按 RST 3 次或 SW0 4~6 次进入。',
    meaningEn: 'Controlled by UF2 bootloader; press RST 3× or SW0 4–6× to enter.',
  },
  {
    id: 'old-ota',
    category: 'common',
    fx: 'orange-ota',
    titleZh: 'OTA 无线升级中（260824–260910）',
    titleEn: 'OTA Updating (260824–260910)',
    patternZh: '橙灯极速快闪（0.1s 亮/灭）',
    patternEn: 'Orange rapid blink (100ms)',
    meaningZh: '260824 新增；260807 及更早版本 OTA 期间无灯。升级中请勿断电。',
    meaningEn: 'Added in 260824 (260807 and earlier show no LED during OTA). Do not power off.',
  },
]

const CATEGORIES: { id: Category; zh: string; en: string }[] = [
  { id: 'common', zh: '最常用（8 项）', en: 'Common (8)' },
  { id: 'status', zh: '全部状态灯', en: 'Status LEDs' },
  { id: 'action', zh: '按键与反馈', en: 'Button Feedback' },
  { id: 'calib', zh: '校准阶段', en: 'Calibration' },
]

const visibleItems = computed(() => {
  if (era.value === 'old') {
    return props.mode === 'compact' ? OLD_ITEMS.slice(0, 6) : OLD_ITEMS
  }
  if (props.mode === 'compact') {
    return NEW_ITEMS.filter((i) => i.category === 'common')
  }
  if (activeCat.value === 'common') {
    return NEW_ITEMS.filter((i) => i.category === 'common')
  }
  if (activeCat.value === 'status') {
    return NEW_ITEMS.filter(
      (i) =>
        i.category === 'status' ||
        ['boot', 'ready', 'unpaired', 'charging', 'dfu', 'ota'].includes(i.id),
    )
  }
  return NEW_ITEMS.filter((i) => i.category === activeCat.value)
})
</script>

<template>
  <div class="led-panel">
    <div class="led-panel__bar">
      <div class="led-panel__era" role="tablist" :aria-label="isEn ? 'Firmware version' : '固件版本'">
        <button
          type="button"
          role="tab"
          class="led-panel__era-btn"
          :class="{ 'is-active': era === 'new' }"
          :aria-selected="era === 'new'"
          @click="era = 'new'"
        >
          {{ isEn ? 'New Firmware (261120+)' : '新固件（261120 及以后）' }}
        </button>
        <button
          type="button"
          role="tab"
          class="led-panel__era-btn"
          :class="{ 'is-active': era === 'old' }"
          :aria-selected="era === 'old'"
          @click="era = 'old'"
        >
          {{ isEn ? 'Legacy Firmware (≤260910)' : '旧固件（260910 及以前）' }}
        </button>
      </div>

      <div v-if="mode === 'full' && era === 'new'" class="led-panel__cats">
        <button
          v-for="cat in CATEGORIES"
          :key="cat.id"
          type="button"
          class="led-panel__cat-btn"
          :class="{ 'is-active': activeCat === cat.id }"
          @click="activeCat = cat.id"
        >
          {{ isEn ? cat.en : cat.zh }}
        </button>
      </div>
    </div>

    <div class="led-guide">
      <div v-for="item in visibleItems" :key="`${era}-${item.id}`" class="led-guide__card">
        <div class="led-guide__visual" aria-hidden="true">
          <span class="led-dot" :class="`led-fx--${item.fx}`" />
        </div>
        <div class="led-guide__info">
          <div class="led-guide__title">
            <strong>{{ isEn ? item.titleEn : item.titleZh }}</strong>
            <code>{{ isEn ? item.patternEn : item.patternZh }}</code>
          </div>
          <p>{{ isEn ? item.meaningEn : item.meaningZh }}</p>
        </div>
      </div>
    </div>

    <div v-if="era === 'new'" class="led-panel__notes">
      <strong>{{ isEn ? 'Important notes for 261120+ firmware:' : '新固件（261120+）看灯防误判提醒：' }}</strong>
      <ul v-if="!isEn">
        <li><strong>正常就绪绿灯非常暗</strong>（仅 20% 亮度、每 10 秒闪 0.2 秒），刚进入就绪最长可能等约 20 秒才出现第一次心跳，<strong>不是没通电</strong>；同接收器下多台追踪器会同步一起闪。</li>
        <li><strong>结果反馈前会先熄灯 0.6 秒</strong>：按完键或校准完不会立刻亮，先黑 0.6 秒再闪属正常设计。</li>
        <li><strong>断连改蓝灯、红灯专留给故障</strong>：旧版「红灯闪 3 次 = 连不上」已取消，新版未连上统一为<strong>蓝灯每 2 秒闪 1 次</strong>；红灯长闪 2 次均代表硬件/安全故障，需在 SlimeVR 日志中查看原因。</li>
      </ul>
      <ul v-else>
        <li><strong>Ready heartbeat is very dim</strong> (20% brightness, 0.2 s every 10 s; first blink can take up to ~20 s). Multiple trackers under the same receiver blink in sync.</li>
        <li><strong>0.6 s dark gap before feedback</strong>: LEDs intentionally stay dark for 0.6 s before blinking success/error so cues don't blur together.</li>
        <li><strong>Blue = disconnected, Red = fault only</strong>: Unlike legacy firmware (3 red blinks), disconnects now blink <strong>blue every 2 s</strong>. Red 2× long blinks always mean a sensor/system/safety fault — check SlimeVR logs.</li>
      </ul>
    </div>

    <div v-else class="led-panel__notes">
      <strong>{{ isEn ? 'Legacy firmware (≤260910) notes:' : '旧固件（260910 及以前）提醒：' }}</strong>
      <ul v-if="!isEn">
        <li>旧固件「未配对」与「正常就绪」都是黄绿心跳，无法仅靠心跳判断连接状态；连接失败会报<strong>红灯闪 3 次</strong>。</li>
        <li>仅 <code>260824</code> ~ <code>260910</code> 在无线 OTA 升级时有橙灯快闪，<code>260807</code> 及更早版本 OTA 期间无灯。</li>
      </ul>
      <ul v-else>
        <li>On legacy firmware, unpaired trackers show the same yellow-green heartbeat as ready ones; connection errors blink <strong>red 3×</strong>.</li>
        <li>Orange rapid OTA blinking was added in <code>260824</code>; <code>260807</code> and earlier show no LED during OTA.</li>
      </ul>
    </div>
  </div>
</template>
