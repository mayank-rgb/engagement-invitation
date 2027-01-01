// Opens the encrypted details with the key after "#" in the link, then starts the page.
(() => {
  const here = document.currentScript.src, lang = document.documentElement.lang === 'mr' ? 'mr' : 'en';
  const bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const locked = () => { document.getElementById('locked').hidden = false; addEventListener('hashchange', () => location.reload()); };
  (async () => {
    const d = bytes(window.SEALED[lang]), key = await crypto.subtle.importKey('raw', bytes(location.hash.slice(1, 23)), 'AES-GCM', false, ['decrypt']);
    const text = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.slice(0, 12) }, key, d.slice(12));
    window.INVITE = JSON.parse(new TextDecoder().decode(text));
  })().then(() => {
    document.title = window.INVITE.pageTitle;
    const s = document.createElement('script'); s.src = here.replace('unlock.js', 'main.js'); document.body.append(s);
  }, locked);
})();
