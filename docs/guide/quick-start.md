# 第 2 步：组装接收器、开机与首次陀螺仪校准

<StepMeta
  scene="桌面操作"
  duration="约 3 分钟"
  frequency="连接每次用 · 陀螺仪仅首次"
  summary="把天线拧到接收器并插到电脑稳定 USB 口，把全部追踪器放入充电底座一键开机，顺手做完仅需一次的陀螺仪校准。"
/>

::: warning 首次使用前确认电量
如果刚开箱电量偏低，可以先将追踪器放入充电底座接电充一会儿；充电与安全规范见[充电、按键与安全](/guide/charging-controls)。
:::

## 1. 给接收器装上天线

1. 找到 **2.4G 接收器** 和 **黑色天线**。
2. 将天线底部金属接口对准接收器顶部螺口，**顺时针拧紧**（手感稳固即可，不要用工具硬拧）。
3. 将天线**掰直保持竖直朝上**，保证水平方向信号覆盖最均匀。

<div class="manual-image-grid manual-image-grid--single">
  <figure>
    <img src="/images/quick-start/receiver-antenna.svg" alt="接收器安装天线步骤示意图" />
    <figcaption>对准螺口 → 顺时针拧紧 → 保持天线竖直朝上（后续可替换为实拍特写图）。</figcaption>
  </figure>
</div>

## 2. 接收器插在哪里最好？

接收器的插口和摆放位置直接决定追踪是否掉线、有没有延迟。

<div class="manual-image-grid manual-image-grid--single">
  <figure>
    <img src="/images/quick-start/receiver-placement.svg" alt="接收器推荐插口与摆放位置对比图" />
    <figcaption>优先直连电脑主板 USB 口，并用数据线把接收器摆到桌面开阔处。</figcaption>
  </figure>
</div>

<DoDontCard
  do-title="推荐插法与摆放"
  dont-title="避免这样插"
  :do-items="[
    '台式机：优先插机箱背面的主板原生 USB 接口（供电最稳）',
    '笔记本：直接插机身自带的 USB 口',
    '用 USB 数据线/延长线把接收器摆到桌面开阔处，尽量与游玩区域无遮挡',
    '距离 Wi-Fi 路由器至少 0.5 米以上，减少 2.4G 同频干扰'
  ]"
  :dont-items="[
    '不要把接收器塞在金属机箱背面、铁桌腿后面或桌底死角',
    '不要插在无独立供电的 USB 扩展坞（Hub）或显示器自带 USB 口上',
    '不要把天线横着压在金属表面或金属桌面上'
  ]"
/>

## 3. 开启追踪器（批量开机）

1. 将全部追踪器**按正确方向稳妥放入充电底座**。
2. 短按一下充电底座左侧的 **`SW0` 按键**，即可一次性开启全部追踪器。
3. 平时如需补开某一个追踪器，短按该追踪器侧面的 **`SW0` 按键** 即可单独开机。

<div class="manual-image-grid manual-image-grid--two">
  <figure>
    <img src="/images/controls/step-01.png" alt="充电底座 SW0 批量开机按键位置" />
    <figcaption><strong>批量开机</strong>：短按充电底座左侧 <code>SW0</code> 键。</figcaption>
  </figure>
  <figure>
    <img src="/images/controls/step-03.png" alt="追踪器 SW0 独立开机按键位置" />
    <figcaption><strong>单独开机</strong>：短按追踪器侧面 <code>SW0</code> 键。</figcaption>
  </figure>
</div>

## 4. 顺手完成首次陀螺仪校准（仅首次需要）

趁现在追踪器都在充电底座里，直接花 **10 秒** 做完一次陀螺仪零偏校准（以后日常使用无需再做）：

1. 保持所有追踪器开机并放在充电底座中，将底座平稳放在水平桌面。
2. **按充电底座左侧的 `SW0` 按钮 2 次（快速连按两次）**。
3. 追踪器会先**青灯闪 1 次 → 青灯常亮约 4–6 秒 → 绿灯快闪 4 次**即完成（旧版 ≤260910 固件为黄绿灯先慢闪再常亮、最后绿闪 4 次）。**常亮期间绝对不要碰桌子或移动底座。**

::: warning 冬季校准温度提醒（30°C–40°C）
如果当前处于**冬季或室内温度较低**，由于环境气温与人体体温差异大，直接冷机校准容易出现**温漂**。建议先佩戴或捂热追踪器，待设备暖到 **30°C – 40°C**（可在 SlimeVR 软件列表中查看每个追踪器的实时温度）后，再迅速放回充电底座按左侧 `SW0` 按钮两次完成校准。
:::

::: tip 玩完以后怎么一键关机？
不需要逐个长按追踪器！在追踪器开机状态下，**短按一次接收器左侧的 `SWO` 金属键**即可一次性关闭全部追踪器。
:::

## 5. 指示灯状态速查

默认展示 **261120 及以后新固件**最常用的 8 种动态灯效（如你的设备还是旧版固件，可点击上方切换「旧固件」查看；完整按键与校准灯效见[充电、按键与指示灯](/guide/charging-controls)）：

<LedStatusGuide mode="compact" />

<div class="step-done-bar">
  <strong>本步完成标志：</strong>接收器已连好电脑（系统已识别 USB 设备），全部追踪器已开机并完成首次陀螺仪校准。
</div>
