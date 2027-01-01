const id = new URLSearchParams(location.search).get('id');
const chapter = CHAPTERS.find((c) => c.entries.some((e) => e.id === id)) || CHAPTERS[3];
const index = Math.max(0, chapter.entries.findIndex((e) => e.id === id));
const f = chapter.entries[index];
const next = chapter.entries[(index + 1) % chapter.entries.length];
const $ = (s) => document.querySelector(s);

document.title = `${f.title}｜服務聲 Vol.17`;
$('.bloom').innerHTML = flowerSVG(f.shape);
// 開場和目錄底部一樣：梗先長出來，頂端結花苞，再開成花
const stem = document.querySelector('.bloom svg:not(.water) > path');
if (stem) stem.setAttribute('pathLength', '1');
// 薰衣草沒有單一花苞：整穗先結小花苞，再由下往上綻開
if (f.shape === 'lavender') {
  const florets = [...document.querySelectorAll('.bloom .head ellipse')];
  const bottom = Math.max(...florets.map((el) => +el.getAttribute('cy')));
  florets.forEach((el) => {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'floret');
    g.style.setProperty('--d', `${(bottom - el.getAttribute('cy')) / 110}s`);
    el.before(g);
    g.append(el);
  });
  $('.bloom .head path').setAttribute('pathLength', '1');
}
if (!['bud', 'lavender'].includes(f.shape)) {
  $('.bloom .head').insertAdjacentHTML('beforebegin', `<g class="sprout">${HEADS.bud()}</g>`);
}
$('.card-meaning').textContent = `${f.flower}｜${f.meaning}（暫定）`;
$('h1').textContent = f.title;
$('.person').textContent = `${f.person}｜${f.role}`;
// 有稿件的放全文，還沒有的先列小標
const sections = f.sections.length ? f.sections : ['稿件整理中'];
$('.body').innerHTML = ARTICLES[f.id] || sections.map((h) => `<h2>${h}</h2><p>（內文整理中）</p>`).join('');
$('.person').after(pickButton(f.id, () => $('.bloom .head')));
if (f.gift) giftCard();
refreshBouquet();
$('.back').textContent = `← ${chapter.name}`;
$('.back').href = `chapter.html?c=${chapter.id}`;
$('.next').href = `article.html?id=${next.id}`;
$('.next').innerHTML = `${flowerSVG(next.shape)}<span><small>下一朵花</small>${next.person}｜${next.title}</span>`;

// 老師送給學生的花：做成一張贈花卡，贈言和署名都收在裡面
function giftCard() {
  const latin = { sunflower: 'Sunflower', dandelion: 'Dandelion', breath: "Baby's Breath", snowdrop: 'Snowdrop', plum: 'Plum Blossom', osmanthus: 'Osmanthus', camellia: 'Camellia', rafflesia: 'Rafflesia' };
  const leaf = (angle, side) => `<g transform="rotate(${angle}) translate(0 78) rotate(${side * 38})"><path d="M0 0C${side * 6}-7 ${side * 16}-7 ${side * 22} 0 ${side * 16} 7 ${side * 6} 7 0 0Z" fill="#9db58c"/></g>`;
  const wreath = [-1, 1].map((side) => [22, 42, 62, 82, 102, 122, 142].map((a) => leaf(side * a, side)).join('')).join('');
  const bow = '<g transform="translate(0 78)" fill="#b4636c"><path d="M0 0C-8-12-28-12-26 0-28 12-8 10 0 0ZM0 0C8-12 28-12 26 0 28 12 8 10 0 0Z"/><path d="M-3 2L-16 22-9 20-7 27 3 3ZM3 2L16 22 9 20 7 27-3 3Z"/><circle r="5" fill="#9c4f59"/></g>';

  // 把內文裡「送給服科學生的花」那段搬進卡片
  const words = [];
  const head = [...document.querySelectorAll('.body h2')].find((h) => h.textContent === '送給服科學生的花');
  if (head) {
    while (head.nextElementSibling && head.nextElementSibling.tagName !== 'H2') {
      const el = head.nextElementSibling;
      if (el.textContent.trim() !== f.gift.flower) words.push(el.outerHTML);
      el.remove();
    }
    head.remove();
  }

  $('.body').insertAdjacentHTML('afterend', `<aside class="gift">
    <p class="gift-eyebrow">A Flower for You</p>
    <h2>送給服科學生的花</h2>
    <svg class="gift-art" viewBox="-100 -100 200 210" aria-hidden="true">
      <circle r="66" fill="#fbf3e6"/>
      <g class="gift-wreath">${wreath}</g>
      <g class="gift-bloom">${HEADS[f.gift.shape]()}</g>
      ${bow}
    </svg>
    <p class="gift-name">${f.gift.flower}<small>${latin[f.gift.shape] || ''}</small></p>
    ${words.length ? `<div class="gift-words">${words.join('')}</div>` : ''}
    <p class="gift-sign">— ${f.person} 老師</p>
  </aside>`);

  // 捲到卡片時花才綻開
  const card = $('.gift');
  if (!('IntersectionObserver' in window)) return;
  card.classList.add('wait');
  new IntersectionObserver((entries, io) => {
    if (!entries[0].isIntersecting) return;
    card.classList.remove('wait');
    io.disconnect();
  }, { rootMargin: '0px 0px -25% 0px' }).observe(card);
}
