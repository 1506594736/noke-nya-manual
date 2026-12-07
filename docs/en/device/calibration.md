# Device Calibration

Calibration falls into two types: gyroscope zero-bias calibration is normally only done after first use, after firmware maintenance, or when something is clearly wrong; full reset and wearing calibration should be done after each re-wearing and after restarting the app.

## Gyroscope Zero-Bias Calibration

1. **Temperature requirement (important in winter)**: In winter or cold rooms, the large gap between room temperature and body temperature can cause **thermal drift**. Warm the trackers to **30°C – 40°C** first (check each tracker's temperature in SlimeVR) before calibrating.
2. Keep the trackers on, place all devices into the charging dock as soon as possible, and put the dock on a stable, level surface.
3. **Press the `SW0` button on the left side of the charging dock twice** to enter calibration mode; you can also double-press the side button on each tracker.
4. Keep the time from removing the trackers to finishing calibration within about 1 minute. Do not touch or move the trackers during calibration.
5. On new firmware (261120+), calibration is complete after **cyan 1× → solid cyan 4–6 s → green 4×** (legacy ≤260910: yellow-green slow blink → solid → green 4×).

<div class="manual-image-grid manual-image-grid--two">
  <figure><img src="/images/calibration/step-01.png" alt="SW0 and RST button locations on the charging dock" /><figcaption>Double-press the SW0 button on the dock to start calibration.</figcaption></figure>
  <figure><img src="/images/calibration/step-02.png" alt="SlimeVR calibration entry for each use" /><figcaption>Start from the calibration entry before each use.</figcaption></figure>
</div>

## Before Each Use

The before-each-use routine (full reset, body wearing calibration, feet calibration) and the in-game calibration are described in [VRChat Setup](/en/software/vrchat) under "Before Each Use".

## Still Offset After Calibration

First check whether a device has become loose or shifted during movement, then re-run the full reset and wearing calibration. Do not try to replace calibration by changing several software parameters at once; if it still cannot be resolved, see [Troubleshooting](/en/support/troubleshooting).
