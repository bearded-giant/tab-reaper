import { DEFAULTS, matches } from './rules.js';

// chrome kills an idle service worker at 30s, so every timer here stays under that
const NEW_TAB_MS = 20_000;
const newTabs = new Set();

chrome.tabs.onCreated.addListener(({ id }) => {
  newTabs.add(id);
  setTimeout(() => newTabs.delete(id), NEW_TAB_MS);
});

chrome.tabs.onUpdated.addListener(async (id, { status }, { url }) => {
  if (status !== 'complete' || !newTabs.has(id)) return;
  const { rules, seconds } = await chrome.storage.local.get(DEFAULTS);
  if (matches(url, rules) && newTabs.delete(id)) {
    setTimeout(() => closeIfStillMatching(id, rules), seconds * 1000);
  }
});

async function closeIfStillMatching(id, rules) {
  const tab = await chrome.tabs.get(id).catch(() => null);
  if (tab && matches(tab.url, rules)) chrome.tabs.remove(id);
}
