# Charging, Buttons & Safety

## Button Operations

| Device | Current state | Action | Result |
| --- | --- | --- | --- |
| Charging dock | Trackers placed correctly | Press the left button | Power on the trackers in batch |
| Tracker | Off | Press the side button | Power on the tracker individually |
| Receiver | Trackers on | Press the batch power-off button | Power off the trackers in batch |

The function button on the trackers and charging dock is silk-screened `SW0`; the metal button on the left side of the receiver is `SWO`, and the small hole on the right is `RST`.

<div class="manual-image-grid manual-image-grid--three">
  <figure><img src="/images/controls/step-01.png" alt="SW0 button location on the charging dock" /><figcaption>SW0 button location on the charging dock.</figcaption></figure>
  <figure><img src="/images/controls/step-02.png" alt="SWO and RST button locations on the receiver" /><figcaption>SWO and RST locations on the receiver.</figcaption></figure>
  <figure><img src="/images/controls/step-03.png" alt="SW0 and RST button locations on the tracker" /><figcaption>SW0 and RST locations on the tracker.</figcaption></figure>
</div>

### Tracker & Charging Dock SW0

| Action | Function |
| --- | --- |
| Short press once | Restart device or power on |
| Quick press twice | Trigger IMU calibration |
| Quick press 3 times | Reset wireless pairing |
| Quick press 4 to 6 times | Enter DFU firmware update mode |
| Press and hold 1 to 5 seconds, then release | Power off |

### Receiver SWO

| Action | Function |
| --- | --- |
| Short press once | Power off all connected trackers |
| Quick press twice | Exit pairing mode |
| Quick press 3 times | Enter pairing mode |
| Press and hold at least 5 seconds, then release | Clear all paired device records |

::: warning Pairing records
Holding the receiver button clears all paired device records. Only do this when you need to re-pair all devices.
:::

## Indicator Lights

LED patterns were redesigned in firmware `261120`. Switch between **New Firmware (261120+)** and **Legacy Firmware (≤260910)** below to match your tracker's exact colors and blink rhythm:

<LedStatusGuide mode="full" />

For pairing steps, see [Add or Replace Trackers](/en/guide/add-tracker).

## Charging Your Devices

1. Check that the contacts on the dock and trackers are clean.
2. Place the trackers into the dock in the correct orientation.
3. Power the dock with a USB power source that meets the rating on the product label.
4. Confirm the charging state with the indicator lights.

::: danger Stop using immediately on abnormality
If the battery bulges, is damaged, smells, overheats abnormally, or the housing deforms, stop charging and using the device, and contact support.
:::

## Basic Safety Requirements

- Avoid dropping, piercing, crushing or exposing the device to liquids.
- Do not charge in high temperature, direct sunlight or humid environments.
- Do not use chargers, cables or docks with unclear specifications or that are damaged.
- If the device is unused for a long time, check the device and battery condition regularly.
- Children should use the device under adult supervision.
