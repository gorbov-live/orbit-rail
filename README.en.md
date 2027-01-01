[Русский](README.md) · **English** · [Try the interactive demo](https://gorbov-live.github.io/orbit-rail/en/)

[![ORBIT RAIL for Mac. More room in your menu bar. Try the demo](media/cover-en.png)](https://gorbov-live.github.io/orbit-rail/en/#video)

**[Watch the 30-second film](https://gorbov-live.github.io/orbit-rail/en/#video)** · [MP4 · 16∶9](https://gorbov-live.github.io/orbit-rail/media/ORBIT-RAIL-16x9.mp4) · [MP4 · 9∶16](https://gorbov-live.github.io/orbit-rail/media/ORBIT-RAIL-9x16.mp4)

## ORBIT RAIL for Mac

When menu bar icons disappear behind the camera notch, ORBIT RAIL puts them within reach at the edge of the screen. Open app menus and check CPU, memory and network activity from the same panel.

**[Download for Mac · DMG](https://github.com/gorbov-live/orbit-rail/releases/download/v0.24.0/ORBIT-RAIL-0.24.0-arm64.dmg)** · [ZIP](https://github.com/gorbov-live/orbit-rail/releases/download/v0.24.0/ORBIT-RAIL-0.24.0-arm64.zip) · [SHA-256](https://github.com/gorbov-live/orbit-rail/releases/download/v0.24.0/ORBIT-RAIL-0.24.0-SHA256.txt) · [Release 0.24.0](https://github.com/gorbov-live/orbit-rail/releases/tag/v0.24.0)

Apple Silicon · macOS 26 or later · Tested on macOS 27 · **Russian app interface**

### What's new in 0.24.0

Choose **… → Все значки…**, select an app and click **На панели**. The rail scrolls to the icon and highlights it. Click an icon and the highlight stays visible while its menu loads. If the app does not respond, a message appears beside its icon.

On macOS 27, Weather and TNAS PC can open beside the rail. Vorssaint stays at the camera notch. If a panel does not open, Option-click its icon to see the available commands.

### Install or update

1. Quit any running copy via **… → Завершить ORBIT RAIL**. Open the DMG or unpack the ZIP, copy ORBIT RAIL to Applications and launch it from there.
2. This build is ad hoc signed and has not been notarized by Apple. Review [Apple’s guidance](https://support.apple.com/en-us/102445) if macOS displays a warning. Only open the app if you trust the source.
3. Setup opens on first launch. Reopen it via **… → Пошаговая настройка…**. Click **Открыть настройки macOS…** and allow ORBIT RAIL under System Settings → Privacy & Security → Accessibility. This lets the app read menus and run the commands you select.
4. Return to ORBIT RAIL and click **Обновить**. If access is still unavailable after an update, remove the old Accessibility entry and add the installed copy again.

### Free up space in the menu bar

In setup, click **Показать разделитель**. Hold Command and drag the divider just to the right of the group you want to hide. Keep Wi-Fi, the clock and other essentials to its right. Click **Скрыть группу слева** and then **Готово**. When upgrading from 0.18.0, confirm your group again.

- To keep all icons visible, choose **Оставить всё сверху**.
- To bring icons back temporarily, choose **… → Временно показать значки сверху**. Choose **Отключить скрытие** to turn hiding off.
- Hiding requires one display. Connecting a second display restores the icons. When you disconnect it, ORBIT RAIL checks the remaining display and divider position. If either has changed, icons stay visible until you confirm the group.

### Use the panel

- Hover over the first or last of the seven visible app icons to scroll. Move closer to the edge to speed up. Adjust speed and sensitivity in the panel menu.
- Choose **… → Сводка нагрузки…** to compare CPU, memory and network activity. **Сеть** ranks apps by combined upload and download speed. A dash means no reading is available. **Только значки** turns off measurements.
- Drag **…** or the collapsed handle to move the panel. Release it to snap to the nearest screen edge.
- Drag icons along the panel to reorder them, or pin an app using its menu.

### Limitations and privacy

Some custom menus and controls are only available from the original menu bar item. Network rates cover the process that owns the icon. Separate services and child processes may account for additional traffic.

ORBIT RAIL processes readings locally. It does not require screen recording or send menu contents or activity readings to a server. This repository hosts the website and documentation. Download the app from [Releases](https://github.com/gorbov-live/orbit-rail/releases).

[Report a problem](https://github.com/gorbov-live/orbit-rail/issues/new) with your macOS version, display count and steps to reproduce it. Remove personal information from screenshots.
