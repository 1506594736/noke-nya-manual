# Add or Replace Trackers

Applies when adding extra points, replacing a single tracker, or reconfiguring after the receiver pairing records have been cleared.

## Before You Start

1. Note down the current tracker, receiver and firmware versions.
2. Confirm the new devices are compatible with your existing trackers, receiver and firmware.
3. Close SlimeVR first, and keep the receiver with its antenna attached and connected to the computer.
4. Do not hold the receiver `SWO` button when the cause is unclear — doing so clears all paired device records.

## Re-Pairing

1. Power on the tracker you want to add and keep it close to the receiver.
2. Put the receiver into pairing mode: quick-press `SWO` 3 times on the receiver to enter pairing mode; quick-press twice to exit.
3. Put the tracker into a pairable state: quick-press `SW0` 3 times on the tracker you want to add (or on the charging dock) to reset that tracker's wireless pairing.
4. Wait for pairing to finish, restart SlimeVR, and check whether the device appears in the tracker list.
5. Repeat the steps for each device you need to add; do not repeatedly clear the receiver pairing records.

::: tip Pairing-mode indicator lights
- **New firmware (261120+)**: Unpaired, pairing, and reconnecting all blink **blue once every 2 s** (triple-pressing `SW0` flashes cyan once first). On success, the LED stays dark for ~0.6 s, then **blinks green quickly 4 times** (2 amber flashes mean pairing failed to save).
- **Legacy firmware (≤260910)**: Blinks blue once per second while pairing, then green quickly 4 times on success.

Keep the tracker close to the receiver during pairing.
:::

::: warning Contact support if unsure
Indicator-light behavior can differ across hardware and firmware. If pairing fails, do not repeatedly clear the receiver records — note the current state and contact [support](/en/support/).
:::

## Required After Completing

1. Assign the new device to the correct body part in SlimeVR.
2. Secure the tracker following [Assembly & Wearing](/en/guide/assembly) and confirm its orientation matches other points of the same type.
3. Complete the full reset and wearing calibration in [Device Calibration](/en/device/calibration).
4. After putting on the headset and entering VRChat, check the model skeleton and tracker positions following [VRChat Setup](/en/software/vrchat).
