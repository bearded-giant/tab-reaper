# Tab Reaper

<img src="icons/128.png" width="96" alt="Tab Reaper icon: a scythe on a browser tab">

Chrome extension that closes the dead tab left behind when a link opens in its desktop app (Notion, Zoom, whatever you add).

## Install

It's not in the Chrome Web Store, so clone it and load it unpacked. Works in Chrome, Brave, and other Chromium browsers (version 126 or newer).

1. For Notion, turn on "Open links in desktop app" in Notion's web preferences first. Once the extension is loaded, it closes new Notion tabs before you can get to that setting.
2. Clone the repo somewhere it can stay. The browser runs the extension from this folder, so moving or deleting it breaks the install.

   ```
   git clone https://github.com/bearded-giant/tab-reaper.git
   ```

3. Open `chrome://extensions` (`brave://extensions` in Brave) and turn on Developer mode.
4. Click Load unpacked and pick the `tab-reaper` folder you cloned.
5. Click the puzzle piece in the toolbar and pin Tab Reaper if you want the settings one click away.

To update, run `git pull` in the folder, then hit the reload arrow on the Tab Reaper card in `chrome://extensions`.

This extension only closes tabs; it doesn't launch apps.

## Use

Click the icon (behind the puzzle piece if it isn't pinned), or open Extension options from the extension's details page, to add or remove rules and set the delay, 1 to 20 seconds. The box is prefilled with the current tab's address, so you can open the popup on a dead tab, trim the address, and hit Add.

A rule is a domain (`zoom.us`) or a domain plus a path prefix (`zoom.us/j/`). Subdomains always match.

Only tabs opened within the last 20 seconds get closed, and only if they're still on a matching page when the timer runs out. A tab you were already using stays put, even if you click through to a matching page in it. The timer starts when the page finishes loading.

## Test

```
node --test
```
