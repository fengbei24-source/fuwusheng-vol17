const id = new URLSearchParams(location.search).get('id');
const chapter = CHAPTERS.find((c) => c.entries.some((e) => e.id === id)) || CHAPTERS[3];
const index = Math.max(0, chapter.entries.findIndex((e) => e.id === id));
const f = chapter.entries[index];
const next = chapter.entries[(index + 1) % chapter.entries.length];
const $ = (s) => document.querySelector(s);

document.title = `${f.title}｜服務聲 Vol.17`;
$('.bloom').innerHTML = flowerSVG(f.shape);
$('.card-meaning').textContent = `${f.flower}｜${f.meaning}（暫定）`;
$('h1').textContent = f.title;
$('.person').textContent = `${f.person}｜${f.role}`;
// 有稿件的放全文，還沒有的先列小標
const sections = f.sections.length ? f.sections : ['稿件整理中'];
$('.body').innerHTML = ARTICLES[f.id] || sections.map((h) => `<h2>${h}</h2><p>（內文整理中）</p>`).join('');
$('.person').after(pickButton(f.id, () => $('.bloom .head')));
if (f.gift) {
  $('.body').insertAdjacentHTML('afterend',
    `<aside class="gift">${flowerSVG(f.gift.shape)}<p><small>送給服科學生的花</small>${f.gift.flower}</p></aside>`);
}
refreshBouquet();
$('.back').textContent = `← ${chapter.name}`;
$('.back').href = `chapter.html?c=${chapter.id}`;
$('.next').href = `article.html?id=${next.id}`;
$('.next').innerHTML = `${flowerSVG(next.shape)}<span><small>下一朵花</small>${next.person}｜${next.title}</span>`;
