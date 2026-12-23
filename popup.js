import { DEFAULTS, toRule } from './rules.js';

const $ = (id) => document.getElementById(id);
let { rules, seconds } = await chrome.storage.local.get(DEFAULTS);

function showRules() {
  $('rules').replaceChildren(
    ...rules.map((rule) => {
      const item = document.createElement('li');
      const text = document.createElement('span');
      const remove = document.createElement('button');
      text.textContent = rule;
      remove.className = 'icon';
      remove.textContent = '\u00d7';
      remove.ariaLabel = `Remove ${rule}`;
      remove.onclick = () => saveRules(rules.filter((other) => other !== rule));
      item.append(text, remove);
      return item;
    }),
  );
}

function saveRules(next) {
  rules = next;
  chrome.storage.local.set({ rules });
  showRules();
}

$('add').onsubmit = (event) => {
  event.preventDefault();
  const rule = toRule($('rule').value);
  $('error').textContent = rule ? '' : 'Enter a domain like zoom.us or a route like zoom.us/j/';
  if (!rule) return;
  saveRules([...new Set([...rules, rule])]);
  $('rule').value = '';
};

$('seconds').oninput = () => {
  seconds = $('seconds').valueAsNumber;
  $('shown').textContent = `${seconds}s`;
  chrome.storage.local.set({ seconds });
};

showRules();
$('seconds').value = seconds;
$('shown').textContent = `${seconds}s`;

const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
$('rule').value = toRule(tab?.url ?? '') ?? '';
$('rule').select();
