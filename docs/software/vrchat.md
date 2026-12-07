# 第 5 步：VRChat 配置与首次校准绑定

<StepMeta
  scene="戴头显 · VR 内操作"
  duration="约 5 分钟"
  frequency="前半段仅首次 · 后半段每次开玩"
  summary="先完成 VRChat 里只需改一次的全身追踪设置，再走一遍「完整重置 → 佩戴校准 → 游戏内对齐绑定」。完成后立刻进入第 6 步开启必做的持续校准。"
/>

## 第一部分：一次性 VRChat 设置（仅首次需要）

### 1. 检查 SlimeVR 中的 VRChat 警告项

1. 保持 SlimeVR 运行、全部追踪器已连接并分配完毕。
2. 戴好头显并佩戴追踪器，通过 SteamVR 进入 VRChat。
3. 在 SlimeVR 中打开「设置 → VRChat 设置警告」，留意标有**黄色感叹号**的条目，按提示在 VRChat 中逐项修改（以你当前软件版本提示为准）。

<div class="manual-image-grid manual-image-grid--three">
  <figure><img src="/images/vrchat/step-01.png" alt="SlimeVR VRChat 设置警告页面" /><figcaption>打开「VRChat 设置警告」。</figcaption></figure>
  <figure><img src="/images/vrchat/step-02.png" alt="SlimeVR VRChat 设置警告项目" /><figcaption>查看黄色感叹号提示项。</figcaption></figure>
  <figure><img src="/images/vrchat/step-03.png" alt="VRChat 设置提示示例" /><figcaption>按提示对应修改 VRChat 设置。</figcaption></figure>
</div>

### 2. 修改 VRChat 追踪与镜子设置

1. 唤出 VRChat 面板，点击右上角设置进入**大菜单**。
2. 进入「设置 → 大菜单 → 镜子」，打开「**全身校准时的个人镜子**」。

   <div class="manual-image-grid manual-image-grid--two">
     <figure><img src="/images/vrchat/step-04.png" alt="VRChat 打开设置大菜单" /><figcaption>进入设置大菜单。</figcaption></figure>
     <figure><img src="/images/vrchat/step-05.png" alt="VRChat 镜子设置" /><figcaption>开启全身校准个人镜子。</figcaption></figure>
   </div>

3. 打开「**禁用肩部追踪以及肩宽补偿**」。
4. 开启「**全身校准视觉反馈**」，将追踪器吸附范围设为 **0.2 米**，追踪器外观设为**方向轴**。

   <div class="manual-image-grid manual-image-grid--two">
     <figure><img src="/images/vrchat/step-06.png" alt="VRChat 禁用肩部追踪以及肩宽补偿设置" /><figcaption>开启禁用肩部追踪及肩宽补偿。</figcaption></figure>
     <figure><img src="/images/vrchat/step-07.png" alt="VRChat 全身校准视觉反馈设置" /><figcaption>设置视觉反馈、0.2 米吸附范围与方向轴。</figcaption></figure>
   </div>

::: tip 真实身高与换模型提醒
- VRChat 里必须填写**你本人的真实身高**（SlimeVR 里的身高不需要与 VRChat 一致）。
- 切换不同角色模型时，如果发现节点没对齐，微调骨架比例后再绑定即可；用同一个模型再次上线通常不用重复调。
:::

---

## 第二部分：每次开玩前的 3 步准备

以后日常上线，只需按下面 3 步做完就能直接玩（如尚未做过首次陀螺仪校准，请先确认已完成[第 2 步](/guide/quick-start)中的底座双击校准）：

### 1. 在 SlimeVR 执行「完整重置」与「佩戴校准」

1. 打开 SlimeVR，点击「**漂移重置 → 完整重置**」，**双腿站直立正**保持到倒计时结束。
   - *手臂佩戴了追踪器时*：点击完整重置期间，请让**双臂自然垂直贴在身体两侧**（不要提前抬手摆 T-Pose）。
2. 紧接着点击「**佩戴 → 身体**」，摆出**滑雪半蹲姿势**保持到倒计时结束。
3. *（仅 8 点 / 10 点带脚部追踪器用户）* 继续点击「**佩戴 → 脚部**」，踮起脚尖直到倒计时结束；6 点用户直接跳过。

<div class="manual-image-grid manual-image-grid--single">
  <figure><img src="/images/vrchat/step-08.png" alt="SlimeVR 完整重置与佩戴校准入口" /><figcaption>依次完成「完整重置」与「佩戴 - 身体」（效果不理想可重复执行）。</figcaption></figure>
</div>

### 2. 在 VRChat 点击校准并对齐节点

1. 尽快切回 VRChat 菜单，保持**双腿站直不动**，点击「**校准**」进入 VRChat 校准界面。
2. 进入校准绑定界面后，让各个追踪器（红色圆圈）与模型对应部位尽量重合；**手臂分配了点位的用户，此时再抬起双臂平伸摆出 T-Pose 进行绑定**。

<div class="manual-image-grid manual-image-grid--two">
  <figure><img src="/images/vrchat/step-09.png" alt="VRChat 全身校准前站立姿势" /><figcaption>站直稳定后点击校准。</figcaption></figure>
  <figure><img src="/images/vrchat/step-10.png" alt="VRChat 追踪器与模型对齐" /><figcaption>让追踪器圆点与模型部位尽量重合。</figcaption></figure>
</div>

### 3. 微调骨架并扣扳机绑定

如果圆点位置与当前模型比例有偏差，在 SlimeVR 骨架设置里微调对应部位（点击右侧倒三角展开更多项），确认绿色圆圈缩小并对齐模型后，**同时按下双手柄扳机键**完成绑定。

<div class="manual-image-grid manual-image-grid--single">
  <figure><img src="/images/vrchat/step-11.png" alt="SlimeVR 骨架调整界面" /><figcaption>不同模型可在此微调骨架比例。</figcaption></figure>
</div>

<div class="step-done-bar">
  <strong>本步完成标志：</strong>VRChat 内模型已经绑定并随你同步移动！现在直接进入<strong>第 6 步（必做）</strong>，开启持续校准（只需配置一次）。
</div>

::: tip 游玩中途动作漂移怎么办？
- 坐着或懒得站起来时，点「重置航向轴」即可快速拉正躯干朝向；
- 如果重穿了追踪器或动作明显歪斜，重做一次「完整重置 + 佩戴校准」；
- 仍有异常请参阅[故障排查](/support/troubleshooting)，或附上 SlimeVR + VRChat 录屏联系[售后支持](/support/)。
:::
