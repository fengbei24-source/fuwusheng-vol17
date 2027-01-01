// 服務聲 Vol.17「花語」— 互動
// 1) 依視窗大小等比縮放 1080 × 1350 的版面
// 2) 每次載入給中景花朵一點隨機色差
// 3) 往下捲：封面的花收成花苞；捲到最底：目錄下方的花一朵朵開

const DESIGN_W = 1080, DESIGN_H = 1350;
const TOP_FLOWERS = 26;      // 封面上的花（會收起來）
const STRIP_FLOWERS = 8;   // 目錄底部的花（會打開）
const HUE_COUNT = 10;        // 有隨機色差的花
const CLOSE_DISTANCE = 620;   // 捲多遠封面的花會全部收起（設計稿 px）
const root = document.documentElement;
const page = document.getElementById('page');
let scale = 1;

const MOBILE = window.matchMedia('(max-width: 767px)');
const MOBILE_VISIBLE_W = 820;   // 手機上封面插畫左右裁切後保留的寬度（設計稿 px）

function fit() {
  const w = root.clientWidth;
  if (MOBILE.matches) {
    scale = w / MOBILE_VISIBLE_W;                 // 手機：只縮放插畫，文字維持原字級
    root.style.setProperty('--art', scale);
    root.style.setProperty('--scale', 1);
  } else {
    scale = Math.min(w / DESIGN_W, window.innerHeight / DESIGN_H);   // 插畫依視窗高度縮放，左右補花鋪滿
    root.style.setProperty('--art', scale);
    root.style.setProperty('--scale', 1);
    // 直立的平板等：插畫比視窗矮，上緣淡出
    root.classList.toggle('art-short', DESIGN_H * scale < window.innerHeight - 2);
    fillSides(Math.ceil((w / scale - DESIGN_W) / 2 / DESIGN_W));
  }
  collectParts();
  update();
}

// 把花草複製到版面左右兩側；複製品沿用同一組變數，開合會同步
const GARDEN = [...document.querySelectorAll('.art > svg, .art > div, .strip > svg, .strip > div')]
  .filter((el) => el.style.left.endsWith('px') && !el.querySelector('[id^=pants]'));
const BIG = GARDEN.filter((el) => (parseFloat(el.style.height) || 0) >= 570);
const STRIP = GARDEN.filter((el) => el.matches('.strip > div'));
let tiles = 0;

function fillSides(needed) {
  while (tiles < Math.min(needed, 3)) {
    tiles++;
    GARDEN.forEach((el) => {
      const h = parseFloat(el.style.height) || 0;
      // 封面角落的模糊前景花不複製
      if (h && parseFloat(el.style.top) > 1200) return;
      [-1, 1].forEach((side) => {
        const copy = el.cloneNode(true);
        copy.classList.add('side');
        copy.setAttribute('aria-hidden', 'true');
        const start = side * tiles * DESIGN_W;
        copy.style.left = `${parseFloat(el.style.left) + start}px`;
        if (h >= 570) {
          // 大朵的花重新排位置、放低縮小，避免兩側和中間長得一樣，也讓出標語的位置
          const k = BIG.indexOf(el);
          const slot = (k * 3 + (side > 0 ? 5 : 2) + tiles) % BIG.length;
          copy.style.left = `${start + (slot + .5) * DESIGN_W / BIG.length - parseFloat(el.style.width) / 2}px`;
          copy.style.top = `${Math.max(520, parseFloat(el.style.top)) + 60 + ((k * 137 + (side > 0 ? 90 : 0)) % 220)}px`;
          copy.style.scale = String(.78 + ((k * 7 + side + 8) % 5) * .05);
        }
        // 目錄底部的花換個順序排，兩側才不會和中間一模一樣
        const n = STRIP.indexOf(el);
        if (n >= 0) {
          const other = STRIP[(n + 3 * tiles + (side > 0 ? 0 : 2)) % STRIP.length];
          copy.style.left = `${start + parseFloat(other.style.left)}px`;
        }
        el.after(copy);
      });
    });
  }
}

for (let i = 0; i < HUE_COUNT; i++) {
  root.style.setProperty('--h' + i, Math.round(Math.random() * 30 - 15) + 'deg');
}

const clamp = (v) => Math.min(1, Math.max(0, v));

// 直接改每一朵花本身，而且只在數值有變時才改：比改整頁共用的 CSS 變數順很多
const TOTAL = TOP_FLOWERS + STRIP_FLOWERS;
let parts = [];
let last = [];

function collectParts() {
  parts = Array.from({ length: TOTAL }, (_, i) => ({
    open: [...document.querySelectorAll(`[data-open="${i}"]`)],
    bud: [...document.querySelectorAll(`[data-bud="${i}"]`)],
  }));
  last = [];
}

// 先記下每朵花的花、花苞是哪個元素（兩側的複製品會一起帶著標記）
document.querySelectorAll('[style*="var(--f"]').forEach((el) => {
  const m = el.getAttribute('style').match(/var\(--f(\d+)-(os|bs)\)/);
  if (!m) return;
  el.dataset[m[2] === 'os' ? 'open' : 'bud'] = m[1];
  el.style.transition = 'none';   // 開合跟著捲動走，過場動畫反而會拖慢、打架
});

function setFlower(i, o) {
  // o = 1 盛開、0 花苞。花先縮小、最後才消失；花苞接著出現，避免兩層同時半透明。
  const v = Math.round(o * 100) / 100;
  if (last[i] === v) return;
  last[i] = v;
  const oo = v >= 0.3 ? 1 : Math.max(0, (v - 0.12) / 0.18);
  const bo = v >= 0.2 ? 0 : Math.min(1, (0.2 - v) / 0.14);
  if (parts[i].open.some((el) => el.querySelector('[data-grow]'))) {
    // 長穗的花（薰衣草）：從莖頂往上抽高，不旋轉、不換花苞
    parts[i].open.forEach((el) => { el.style.transform = `scale(${(0.6 + 0.4 * v).toFixed(3)}, ${(0.28 + 0.72 * v).toFixed(3)})`; el.style.opacity = 1; });
    parts[i].bud.forEach((el) => { el.style.opacity = 0; });
    return;
  }
  parts[i].open.forEach((el) => { el.style.transform = `scale(${(0.12 + 0.88 * v).toFixed(3)})`; el.style.opacity = oo.toFixed(3); });
  parts[i].bud.forEach((el) => { el.style.transform = `scale(${(0.45 + 0.55 * (1 - v)).toFixed(3)})`; el.style.opacity = bo.toFixed(3); });
}

function update(y = window.scrollY) {
  const t = y / scale;                                   // 換算回設計稿座標
  const max = (document.documentElement.scrollHeight - window.innerHeight) / scale;
  const p = clamp(t / CLOSE_DISTANCE);                                // 封面收合進度
  const q = max > 0 ? clamp((t - (max - 520)) / 440) : 0;              // 底部開花進度
  const hint = document.querySelector('.hint');
  if (hint) hint.style.opacity = Math.max(0, 1 - p * 4).toFixed(2);
  for (let i = 0; i < TOP_FLOWERS; i++) {
    const d = (i % 9) * 0.04;                                         // 每朵錯開一點，像接力
    setFlower(i, 1 - clamp((p - d) / 0.55));
  }
  for (let j = 0; j < STRIP_FLOWERS; j++) {
    setFlower(TOP_FLOWERS + j, clamp((q - j * 0.07) / 0.45));          // 由左到右依序開
  }
}

// 花緩緩追上捲動位置：滾輪或手指一次跳很多，開合還是連續的
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');
let shown = window.scrollY;
let running = false;
let prev = 0;
let idle;

function follow(now) {
  const dt = Math.min(64, Math.max(0, now - prev));
  prev = now;
  const target = window.scrollY;
  shown += (target - shown) * (REDUCED.matches ? 1 : 1 - Math.exp(-dt / 110));
  if (Math.abs(target - shown) < 0.5) shown = target;
  update(shown);
  running = shown !== target;
  if (running) requestAnimationFrame(follow);
}

window.addEventListener('scroll', () => {
  // 捲動中先暫停花的搖曳，把效能留給開合
  root.classList.add('scrolling');
  clearTimeout(idle);
  idle = setTimeout(() => root.classList.remove('scrolling'), 180);
  if (!running) { running = true; prev = performance.now(); requestAnimationFrame(follow); }
}, { passive: true });

// 手機捲動時網址列收合也會觸發 resize；寬度沒變就不重新排版
let lastWidth = root.clientWidth;
window.addEventListener('resize', () => {
  if (MOBILE.matches && root.clientWidth === lastWidth) return;
  lastWidth = root.clientWidth;
  fit();
});
fit();

// 花束玩法的小插圖：一朵 → 收進兩朵 → 紮成一束
// 花的資料在後面才載入，等整頁讀完再畫
addEventListener('DOMContentLoaded', () => {
  const steps = document.querySelectorAll('.howto .step');
  if (!steps.length) return;
  // [花, x, y, 大小]；莖都收在下方中央
  const art = [
    [['gerbera', 60, 42, .6]],
    [['tulip', 40, 40, .48], ['daisy', 80, 34, .5]],
    [['tulip', 34, 44, .42], ['daisy', 86, 42, .42], ['sunflower', 60, 28, .52]],
  ];
  steps.forEach((step, i) => {
    const stems = art[i].map(([, x, y]) => `<path d="M${x} ${y}Q${x} 80 60 112" stroke="#6f9a5b" stroke-width="3" fill="none"/>`).join('');
    const heads = art[i].map(([name, x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})">${HEADS[name]()}</g>`).join('');
    const leaf = '<path d="M60 96C70 78 88 76 96 78 90 92 76 100 60 96Z" fill="#7fa66b"/>';
    // 第三步：和花束頁同款的包裝紙，後襯在花後面、前摺蓋住花梗
    const back = '<path d="M60 116L8 44 24 42 30 24 46 30 60 14 74 30 90 24 96 42 112 44Z" fill="#d9b9ae"/><path d="M60 110L18 50 34 46 44 34 60 40 76 34 86 46 102 50Z" fill="#fbf3ec"/>';
    const front = '<path d="M102 50Q74 66 38 78L52 116H68Z" fill="#ead6c3"/><path d="M18 50Q46 66 82 78L68 116H52Z" fill="#d8bba0"/><path d="M18 50Q46 66 82 78" stroke="#fffaf2" stroke-width="2" fill="none"/>'
      + '<path d="M60 94C44 82 34 86 36 94 38 102 50 100 60 94ZM60 94C76 82 86 86 84 94 82 102 70 100 60 94Z" fill="#b9555f"/><path d="M57 96L46 116H53L60 100 67 116H74L63 96Z" fill="#a84a55"/><rect x="54" y="89" width="12" height="11" rx="4" fill="#c9646d"/>';
    const art2 = i === 2 ? back + stems + heads + front : stems + heads + leaf;
    step.insertAdjacentHTML('afterbegin', `<svg class="step-art" viewBox="0 0 120 120" aria-hidden="true">${art2}</svg>`);
  });
});
