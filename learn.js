// What the app learns, all on the device. Pure functions: ratings in, preferences out.
const Learn = (() => {
  const START = 5, STRETCH = 1, PER_DAY = 10;
  const broad = t => t.split('/')[0];

  // Butterfly halves: likes and dislikes are each 0..1, shrunk while there are few ratings.
  // 3 stars is neutral. The "+ 1.5" stops one rating from swinging a subject to the extreme.
  // Opening a story's link and saving a story are weaker likes, worth OPEN and SAVE of a five-star rating.
  // One or two stars cancel both: the reader looked, and did not enjoy it.
  // n counts ratings, opens and saves count the rest, w is the total weight.
  const OPEN = .3, SAVE = .4;
  function tally(ratings, match) {
    let like = 0, dislike = 0, n = 0, opens = 0, saves = 0, w = 0;
    for (const r of Object.values(ratings)) {
      if (!match(r.topic)) continue;
      if (r.o && !(r.s < 3)) { opens++; w += OPEN; like += OPEN; }
      if (r.k && !(r.s < 3)) { saves++; w += SAVE; like += SAVE; }
      if (!r.s) continue;
      const v = (r.s - 3) / 2; n++; w++;
      if (v > 0) like += v; else dislike -= v;
    }
    return { n, opens, saves, w, like: like / (w + 1.5), dislike: dislike / (w + 1.5), score: (like - dislike) / (w + 1.5) };
  }
  const forBroad = (ratings, b) => tally(ratings, t => broad(t) === b);
  const forSub = (ratings, t) => tally(ratings, x => x === t);

  // Reading level, 1..10. "felt" runs 1 (easy) to 5 (hard); 3 means the story sat right at your level.
  function level(ratings) {
    let L = START;
    for (const r of Object.values(ratings).filter(r => r.p).sort((a, b) => a.t - b.t))
      L += .25 * (r.d - (r.p - 3) * 1.4 - L);
    return Math.min(10, Math.max(1, L));
  }
  const target = ratings => Math.min(10, level(ratings) + STRETCH);
  const isOff = (off, t) => !!(off[broad(t)] || off[t]);

  // Small repeatable noise so ties do not always fall the same way.
  function noise(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0) / 2 ** 32; }

  // Up to ten a day: seven that fit you, three from subjects you have rated least.
  // "keep" holds stories already on today's page that must stay when it is refilled.
  function pick(items, st, today, keep = []) {
    const shown = new Set([...Object.entries(st.days).filter(([d]) => d !== today).flatMap(([, l]) => l), ...keep].map(x => x.id)), T = target(st.r);
    const pool = items.filter(i => !shown.has(i.id) && !isOff(st.off, i.topic));
    const age = i => Math.max(0, (Date.parse(today) - Date.parse(i.published)) / 864e5);
    // Too hard puts a reader off more than too easy does.
    const gap = i => { const g = i.difficulty - T; return g > 0 ? 1.4 * g : -g; };
    const base = i => -.26 * gap(i) - .012 * age(i) + .25 * noise(i.id + today);
    const taste = i => { const s = forSub(st.r, i.topic), b = forBroad(st.r, broad(i.topic)); return (i.mine ? .8 : 0) + .9 * s.score + .9 * b.score + (s.w ? 0 : .15); };
    const out = [], count = {}, room = PER_DAY - keep.length, odd3 = Math.min(3, Math.max(0, 3 - keep.filter(k => k.explore).length), room);
    const take = (value, n, cap, explore) => {
      while (n-- > 0) {
        let best, bv = -1e9;
        for (const i of pool) {
          const c = count[broad(i.topic)] || 0;
          if (out.some(o => o.id === i.id) || (explore && i.mine) || c >= cap(i)) continue;
          const v = value(i) - .25 * c; if (v > bv) { bv = v; best = i; }
        }
        if (!best) return;
        count[broad(best.topic)] = (count[broad(best.topic)] || 0) + 1;
        out.push({ id: best.id, explore });
      }
    };
    take(i => taste(i) + base(i), room - odd3, i => forBroad(st.r, broad(i.topic)).score > .3 ? 3 : 2, false); // more of what you love, never all of it
    take(i => .5 * taste(i) - .4 * Math.min(4, forBroad(st.r, broad(i.topic)).w) - .5 * (count[broad(i.topic)] || 0) + base(i), odd3, () => 2, true);
    take(i => taste(i) + base(i), room - out.length, () => 4, false); // a thin day may repeat a subject
    const fit = out.filter(o => !o.explore), odd = out.filter(o => o.explore), mixed = [];
    while (fit.length || odd.length) { mixed.push(...fit.splice(0, 2)); if (odd.length) mixed.push(odd.shift()); }
    return mixed;
  }
  return { broad, forBroad, forSub, level, target, isOff, pick, noise, PER_DAY };
})();
if (typeof module !== 'undefined') module.exports = Learn;
