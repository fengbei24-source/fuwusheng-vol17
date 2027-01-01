// 讀者收下的花，只存在這台裝置的瀏覽器裡
const BOUQUET_KEY = 'vol17-bouquet';
function loadBouquet() {
  try { const v = JSON.parse(localStorage.getItem(BOUQUET_KEY)); return Array.isArray(v) ? v : []; } catch { return []; }
}
function saveBouquet(ids) {
  try { localStorage.setItem(BOUQUET_KEY, JSON.stringify(ids)); } catch {}
  refreshBouquet();
}
function refreshBouquet() {
  const ids = loadBouquet();
  document.querySelectorAll('.pick').forEach((b) => {
    const on = ids.includes(b.dataset.id);
    b.setAttribute('aria-pressed', on);
    b.textContent = on ? '✓ 已收進花束' : '＋ 收進花束';
  });
  const badge = document.querySelector('.bouquet-link');
  if (badge) { badge.hidden = !ids.length; badge.textContent = `我的花束 ${ids.length}`; }
}
// 花頭飛向右下角的花束
function flyToBouquet(head) {
  const badge = document.querySelector('.bouquet-link');
  if (!head || !badge || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const from = head.getBoundingClientRect();
  const to = badge.getBoundingClientRect();
  const fly = document.createElement('div');
  fly.className = 'fly';
  fly.innerHTML = `<svg viewBox="-70 -70 140 140">${head.innerHTML}</svg>`;
  Object.assign(fly.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px` });
  document.body.append(fly);
  fly.animate([{ transform: 'none' }, { transform: `translate(${to.left + to.width / 2 - from.left - from.width / 2}px, ${to.top - from.top - from.height / 2}px) scale(.2) rotate(200deg)`, opacity: .3 }],
    { duration: 700, easing: 'cubic-bezier(.4, 0, .6, 1)' }).onfinish = () => fly.remove();
}
function pickButton(id, headOf) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'pick';
  b.dataset.id = id;
  b.addEventListener('click', () => {
    const ids = loadBouquet();
    const on = ids.includes(id);
    saveBouquet(on ? ids.filter((x) => x !== id) : [...ids, id]);
    if (!on) flyToBouquet(headOf());
  });
  return b;
}
if (!document.querySelector('.bouquet-page')) {
  document.body.insertAdjacentHTML('beforeend', '<a class="bouquet-link" href="bouquet.html" hidden></a>');
}
addEventListener('pageshow', refreshBouquet);
addEventListener('storage', refreshBouquet);

// 手機版首頁：封面上先不顯示按鈕，避免蓋住副標；捲到目錄才出現
const tocSection = document.querySelector('.cover') && document.getElementById('toc');
if (tocSection) {
  const onCover = () => document.body.classList.toggle('on-cover', tocSection.getBoundingClientRect().top > innerHeight * .5);
  addEventListener('scroll', onCover, { passive: true });
  addEventListener('resize', onCover);
  addEventListener('pageshow', onCover);
  onCover();
}
