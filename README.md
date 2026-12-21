# Royal Kludge RK R98 Pro (Wired) — SignalRGB Plugin

A custom [SignalRGB](https://signalrgb.com) device plugin for the **Royal Kludge RK R98 Pro** (98-key web-driver revision) over a wired USB-C connection.

## Device Details
* **Keyboard:** Royal Kludge RK R98 Pro (98-key layout)
* **Connection:** USB-C Wired only (2.4GHz wireless and Bluetooth are not supported by SignalRGB)
* **Vendor ID (VID):** `0x258a`
* **Product ID (PID):** `0x020c`
* **Protocol:** 520-byte HID Feature Report (`Report ID 0x09`, `Usage Page 0xFF02`, `Interface 1`) with `GRB` color channel ordering

---

## Setup Instructions

### 1. Prepare the Keyboard in the RK Web Driver
Before launching SignalRGB, put the keyboard into custom lighting mode so it accepts external USB RGB data:
1. Completely quit **SignalRGB** from the Windows system tray (right-click icon → **Quit**), as it will block browser WebHID access.
2. Open the Royal Kludge Web Driver at **[rkgaming.com](https://rkgaming.com)** in Chrome or Edge and connect your keyboard.
3. Under **Light List**, select **`SelfDefine`** (custom per-key mode) and set **Brightness** to **20** (max).
4. **Close the browser tab completely** so the web driver releases the USB HID lock.

### 2. Disable Windows Dynamic Lighting
Windows 11 Dynamic Lighting can override SignalRGB packets:
1. Open Windows **Settings** → **Personalization** → **Dynamic Lighting**.
2. Toggle **Use Dynamic Lighting on my devices** to **Off**.

### 3. Install the Plugin
1. Download **`RK R98Pro Wired.js`** from this repository.
2. Move or copy the file into your SignalRGB user plugins folder:
   ```text
   C:\Users\<YourUsername>\Documents\WhirlwindFX\Plugins\
   ```
3. Launch **SignalRGB**. Your keyboard should appear under **Devices** as **RK R98Pro Wired** and sync with your active canvas effect.

---

## Troubleshooting

* **Keyboard is detected in SignalRGB, but stays stuck on the default rainbow wave:**
  Make sure you selected **`SelfDefine`** in the RK Web Driver and closed the browser tab before opening SignalRGB.
* **"Failed to receive the feature report" in the RK Web Driver:**
  SignalRGB (or another RGB utility) is running in the background and holding the USB HID handle. Quit SignalRGB from the system tray, unplug/replug the keyboard, and refresh the web driver page.
* **Different Product ID (PID):**
  If your R98 Pro revision uses a different PID than `0x020c`, check your board's PID in SignalRGB under **Settings → Device Information** and update the `ProductId()` return value at the top of `RK R98Pro Wired.js`.

---

## Credits
* HID feature report protocol and base plugin structure adapted from [Lightning-13/rk-m75](https://github.com).
* Full 98-key matrix mapping and `GRB` color channel calibration tailored for the RK R98 Pro (`0x020c`).
