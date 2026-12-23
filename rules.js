export const DEFAULTS = {
  seconds: 5,
  rules: ['app.notion.com/p/', 'app.notion.com/native/', 'zoom.us/j/'],
};

export function toRule(text) {
  const input = text.trim();
  const url = URL.parse(input.includes('://') ? input : `https://${input}`);
  // a bare "com" would match every .com tab
  if (!url?.hostname.includes('.')) return null;
  const host = url.hostname.replace(/^(www|\*)\./, '');
  if (!host.includes('.')) return null;
  const path = url.pathname.replace(/\*$/, '');
  return host + (path === '/' ? '' : path);
}

export function matches(tabUrl, rules) {
  const url = URL.parse(tabUrl);
  if (!url) return false;
  return rules.some((rule) => {
    const [host] = rule.split('/', 1);
    return `.${url.hostname}`.endsWith(`.${host}`) && url.pathname.startsWith(rule.slice(host.length));
  });
}
