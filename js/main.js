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

function setFlower(i, o) {
  // o = 1 盛開、0 花苞。花先縮小、最後才消失；花苞接著出現，避免兩層同時半透明。
  const oo = o >= 0.3 ? 1 : Math.max(0, (o - 0.12) / 0.18);
  const bo = o >= 0.2 ? 0 : Math.min(1, (0.2 - o) / 0.14);
  root.style.setProperty('--f' + i + '-os', (0.12 + 0.88 * o).toFixed(3));
  root.style.setProperty('--f' + i + '-oo', oo.toFixed(3));
  root.style.setProperty('--f' + i + '-bs', (0.45 + 0.55 * (1 - o)).toFixed(3));
  root.style.setProperty('--f' + i + '-bo', bo.toFixed(3));
}

function update() {
  const t = window.scrollY / scale;                                   // 換算回設計稿座標
  const max = (document.documentElement.scrollHeight - window.innerHeight) / scale;
  const p = clamp(t / CLOSE_DISTANCE);                                // 封面收合進度
  const q = max > 0 ? clamp((t - (max - 520)) / 440) : 0;              // 底部開花進度
  root.style.setProperty('--hint', Math.max(0, 1 - p * 4).toFixed(2));
  for (let i = 0; i < TOP_FLOWERS; i++) {
    const d = (i % 9) * 0.04;                                         // 每朵錯開一點，像接力
    setFlower(i, 1 - clamp((p - d) / 0.55));
  }
  for (let j = 0; j < STRIP_FLOWERS; j++) {
    setFlower(TOP_FLOWERS + j, clamp((q - j * 0.07) / 0.45));          // 由左到右依序開
  }
}

let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) { requestAnimationFrame(() => { update(); ticking = false; }); ticking = true; }
}, { passive: true });
window.addEventListener('resize', fit);
fit();
