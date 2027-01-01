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
    scale = Math.min(1, w / DESIGN_W, window.innerHeight / DESIGN_H);
    root.style.setProperty('--scale', scale);
  }
  update();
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
