# Step 2: Assemble Receiver, Power On & One-Time IMU Calibration

<StepMeta
  scene="On Desk"
  duration="~3 min"
  frequency="Connect every time · IMU calibration once"
  summary="Screw on the antenna, plug the receiver into a stable PC USB port, batch power on all trackers in the dock, and finish the one-time IMU calibration while everything is seated."
/>

::: warning Check battery first
If trackers arrived with low battery, let them charge in the dock first. See [Charging, Buttons & Safety](/en/guide/charging-controls).
:::

## 1. Attach the Antenna to the Receiver

1. Take the **2.4G receiver** and the **black rod antenna**.
2. Align the metal thread and **screw clockwise until finger-tight** (do not use tools).
3. Stand the antenna **straight upright** for the most even wireless coverage.

<div class="manual-image-grid manual-image-grid--single">
  <figure>
    <img src="/images/quick-start/receiver-antenna.svg" alt="How to attach antenna to receiver" />
    <figcaption>Align thread → screw clockwise → keep antenna upright.</figcaption>
  </figure>
</div>

## 2. Where Should I Plug In the Receiver?

Receiver placement directly affects latency and connection stability.

<div class="manual-image-grid manual-image-grid--single">
  <figure>
    <img src="/images/quick-start/receiver-placement.svg" alt="Recommended vs bad receiver placement" />
    <figcaption>Plug directly into a motherboard USB port and place the receiver on an open desk.</figcaption>
  </figure>
</div>

<DoDontCard
  do-title="Recommended"
  dont-title="Avoid"
  :do-items="[
    'Desktop PC: Plug into a rear motherboard USB port for stable power',
    'Laptop: Plug directly into a built-in USB port',
    'Use the USB cable to place the receiver on your desk with clear line of sight to your playspace',
    'Keep at least 0.5 m away from Wi-Fi routers to reduce 2.4G interference'
  ]"
  :dont-items="[
    'Do not hide the receiver behind a metal PC case or under a desk',
    'Do not plug into an unpowered USB hub or monitor USB passthrough',
    'Do not lay the antenna flat on metal surfaces'
  ]"
/>

## 3. Power On the Trackers

1. Seat all trackers firmly into the charging dock in the correct orientation.
2. Short-press the **`SW0` button on the left side of the dock** once to power on all trackers together.
3. To power on a single tracker individually, short-press its side **`SW0`** button.

<div class="manual-image-grid manual-image-grid--two">
  <figure>
    <img src="/images/controls/step-01.png" alt="Charging dock SW0 button" />
    <figcaption><strong>Batch ON</strong>: Short-press left <code>SW0</code> on the charging dock.</figcaption>
  </figure>
  <figure>
    <img src="/images/controls/step-03.png" alt="Tracker SW0 button" />
    <figcaption><strong>Single ON</strong>: Short-press side <code>SW0</code> on the tracker.</figcaption>
  </figure>
</div>

## 4. Run One-Time IMU Calibration (Only Needed Once)

While all trackers are powered on inside the dock, take **10 seconds** to run the one-time IMU calibration:

1. Place the charging dock flat on a stable, level table.
2. **Press the `SW0` button on the left side of the charging dock twice** (quick double-press).
3. Trackers will **blink cyan 1× → stay solid cyan 4–6 seconds → blink green 4×** when finished (legacy ≤260910 blinks yellow-green slowly, then solid, then green 4×). **Do not touch or bump the desk while solid.**

::: warning Winter / Cold Room Temperature Note (30°C–40°C)
In winter or cold rooms, the large gap between room temperature and body temperature can cause **thermal drift**. Warm the trackers to **30°C – 40°C** first (check each tracker's temperature in SlimeVR), then quickly seat them in the charging dock and press the left `SW0` button twice.
:::

::: tip Batch Power-Off
When finished playing, short-press the **`SWO`** metal button on the left side of the **receiver** once to turn off all connected trackers at once.
:::

## 5. Quick LED Status Reference

Shows the 8 most common live LED patterns for **firmware 261120+** (switch to **Legacy** if your device runs ≤260910; see [Charging, Buttons & LEDs](/en/guide/charging-controls) for the full catalog):

<LedStatusGuide mode="compact" />

<div class="step-done-bar">
  <strong>Done when:</strong> Receiver is connected to PC USB, all trackers are powered on, and the one-time IMU calibration has completed.
</div>
