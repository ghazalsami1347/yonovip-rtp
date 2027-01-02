/* Christmas + New Year decorations and the New Year's Gift 2027 bar.
   Everything follows India time and switches itself off, so nothing outdated stays on the site.
   Loaded in <head>: it only sets attributes on <html>; festive.css decides what to show. */
(() => {
  const root = document.documentElement;
  const at = value => Date.parse(value + '+05:30');

  // Raffle dates from https://yonovipcodes.com/#new-year-gift - update both places together.
  // Extended: join by 5 Jan 11:59 PM, draw on 6 Jan at 12 noon.
  const LAST_DAY = at('2027-01-05T00:00:00');
  const ENTRIES_CLOSE = at('2027-01-06T00:00:00');
  const DRAW = at('2027-01-06T12:00:00');
  const CLAIMS_END = at('2027-02-01T00:00:00');
  // Decorations: Christmas look until New Year, then the New Year look up to and including 7 January.
  const NEW_YEAR = at('2027-01-01T00:00:00');
  const DECOR_END = at('2027-01-08T00:00:00');
  const CHANGES = [NEW_YEAR, LAST_DAY, ENTRIES_CLOSE, DRAW, DECOR_END, CLAIMS_END];

  let timer;
  function set(name, value) {
    if (value) root.dataset[name] = value; else delete root.dataset[name];
  }
  function update() {
    const now = Date.now();
    set('gift', now < LAST_DAY ? 'open' : now < ENTRIES_CLOSE ? 'last' : now < DRAW ? 'draw' : now < CLAIMS_END ? 'claim' : '');
    set('festive', now < NEW_YEAR ? 'christmas' : now < DECOR_END ? 'newyear' : '');
    clearTimeout(timer);
    const next = CHANGES.find(time => time > now);
    if (next) timer = setTimeout(update, Math.min(next - now + 50, 86400000));
  }
  update();
  addEventListener('pageshow', update);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) update(); });

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.gift-bar')?.addEventListener('click', () => {
      try { window.gtag?.('event', 'giveaway_click', { link_location: 'top_bar', gift_stage: root.dataset.gift }); } catch {}
    });

    // Snow until New Year, gold confetti after. Falls for a few seconds, then stops.
    const hero = document.querySelector('.hero');
    if (!root.dataset.festive || !hero) return;
    const fall = document.createElement('div');
    fall.className = 'festive-fall';
    fall.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 22; i++) {
      const bit = document.createElement('i');
      bit.style.cssText = `left:${(i * 41 + 7) % 100}%;--size:${3 + i % 4}px;--drift:${(i % 5 - 2) * 14}px;animation-duration:${5 + i % 4}s;animation-delay:${(i * 7 % 22) / 5}s`;
      fall.append(bit);
    }
    hero.prepend(fall);
  });
})();
