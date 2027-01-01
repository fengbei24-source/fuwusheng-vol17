const $ = (s) => document.querySelector(s);
const wanted = new URLSearchParams(location.search).get('c');
const chapter = CHAPTERS.find((c) => c.id === wanted) || CHAPTERS[0];
const bed = $('#bed');
const list = $('#list');

document.title = `${chapter.name}｜服務聲 Vol.17`;
$('.en').textContent = chapter.en;
$('h1').textContent = chapter.name;
$('.lead').textContent = chapter.lead;
// 四朵花時大標放中間，其他數量時大標在上、花排成列
$('main').classList.add(chapter.entries.length === 4 && !chapter.modules ? 'around' : 'rows');
$('.switch').hidden = !chapter.entries.length;

chapter.entries.forEach((f, i) => {
  const li = document.createElement('li');
  li.style.setProperty('--i', i);
  li.innerHTML = `<a href="article.html?id=${f.id}">
    <span class="plant">${flowerSVG(f.shape)}<span class="latin" aria-hidden="true">${f.latin}</span></span>
    <span class="entry">
      <span class="name">${f.flower}</span>
      <span class="tag">${f.meaning}</span>
      <span class="who">${f.person}</span>
      <span class="role">${f.role}</span>
      <span class="short">${f.short} →</span>
    </span></a>`;
  li.append(pickButton(f.id, () => li.querySelector('.head')));
  bed.append(li);
  list.insertAdjacentHTML('beforeend',
    `<li><a href="article.html?id=${f.id}"><small>${f.person}｜${f.role}</small>${f.title}</a></li>`);
});

refreshBouquet();

document.querySelectorAll('[data-view]').forEach((btn) => btn.addEventListener('click', () => {
  const isList = btn.dataset.view === 'list';
  bed.hidden = isList;
  list.hidden = !isList;
  document.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', b === btn));
}));

// 百花圖鑑開頭：先介紹四個模組的簡稱
if (chapter.modules) {
  document.querySelector('.lead').insertAdjacentHTML('afterend', `<section class="modules">
    <p>${chapter.intro}</p>
    <dl>${chapter.modules.map((m) => `<div><dt><b>${m.code}</b>${m.name}<small>${m.en}</small></dt><dd>${m.text}</dd></div>`).join('')}</dl>
    <a href="https://www.iss.nthu.edu.tw/Modules" target="_blank" rel="noopener">到系網看各模組的完整課程 →</a>
  </section>`);
}
