# Tab Reaper

<img src="icons/128.png" width="96" alt="Tab Reaper icon: a scythe on a browser tab">

Chrome extension that closes the dead tab left behind when a link opens in its desktop app (Notion, Zoom, whatever you add).

## Install

1. For Notion, turn on "Open links in desktop app" in Notion's web preferences first. Once the extension is loaded, it closes new Notion tabs before you can get to that setting.
2. Open `chrome://extensions` (`brave://extensions` in Brave) and turn on Developer mode.
3. Click Load unpacked and pick this directory.
4. Pin it if you want the settings one click away.

This extension only closes tabs; it doesn't launch apps.

## Use

Click the icon (behind the puzzle piece if it isn't pinned), or open Extension options from the extension's details page, to add or remove rules and set the delay, 1 to 20 seconds. The box is prefilled with the current tab's address, so you can open the popup on a dead tab, trim the address, and hit Add.

A rule is a domain (`zoom.us`) or a domain plus a path prefix (`zoom.us/j/`). Subdomains always match.

Only tabs opened within the last 20 seconds get closed, and only if they're still on a matching page when the timer runs out. A tab you were already using stays put, even if you click through to a matching page in it. The timer starts when the page finishes loading.

## Test

```
node --test
```
