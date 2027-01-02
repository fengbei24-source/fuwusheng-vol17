// 目錄入口：先依模組推薦；六欄完整目錄預設收起，按鈕展開，兩者一次只顯示一個
(() => {
  const box = document.getElementById('pickModule');
  if (!box) return;

  // 每個模組推薦誰（依稿件與系網課程整理，換人或換模組改這裡就好）
  const PICKS = {
    SID: { teachers: ['kuo', 'wang-jc', 'lin'], courses: ['sid-bcd'], people: ['guanlun', 'wenyun', 'queenie', 'hsinlung', 'meiling'] },
    SMM: { teachers: ['wang-cy', 'ou', 'wang-jc', 'yoo', 'chen-ct'], courses: ['smm-qmr'], people: ['joe'] },
    IS: { teachers: ['kuo', 'hsu-pf', 'chiu', 'ray', 'lin'], courses: ['is-pdds'], people: ['yanyu', 'wenyun', 'joe'] },
    BA: { teachers: ['galit', 'huang', 'yoo', 'chen-ct', 'ray'], courses: ['ba-ai'], people: ['joanna', 'yanyu', 'wenyun', 'matt'] }
  };
  const MODULES = CHAPTERS.find((c) => c.modules).modules;
  const ENTRIES = Object.fromEntries(CHAPTERS.flatMap((c) => c.entries.map((e) => [e.id, e])));

  const card = (id, suffix = '') => {
    const e = ENTRIES[id];
    return `<a class="rec-card" href="article.html?id=${id}">${flowerSVG(e.shape)}<span><b>${e.person}${suffix}</b><small>${e.role}</small></span></a>`;
  };
  const group = (title, ids, suffix) => `<h4>${title}</h4><div class="rec-grid">${ids.map((id) => card(id, suffix)).join('')}</div>`;

  box.innerHTML = `<p>選一個有興趣的模組，幫你挑幾朵花。</p>
    <div class="rec-tabs" role="group" aria-labelledby="toc-title">
      ${MODULES.map((m) => `<button type="button" data-code="${m.code}" aria-pressed="false"><b>${m.code}</b>${m.name}</button>`).join('')}
    </div>
    <div class="rec-result" aria-live="polite" hidden></div>
    <button type="button" class="rec-all" aria-expanded="false">還沒想法？看完整目錄</button>`;

  const result = box.querySelector('.rec-result');
  const buttons = [...box.querySelectorAll('.rec-tabs button')];
  const all = box.querySelector('.rec-all');
  const toc = box.closest('.toc');

  // code 是模組簡稱、'list'（完整目錄）或空字串（都收起）
  const show = (code) => {
    const m = MODULES.find((x) => x.code === code);
    const open = code === 'list';
    buttons.forEach((b) => b.setAttribute('aria-pressed', b.dataset.code === code));
    toc.classList.toggle('list-closed', !open);
    all.setAttribute('aria-expanded', open);
    all.textContent = open ? '收起完整目錄' : '還沒想法？看完整目錄';
    result.hidden = !m;
    if (!m) return;
    const p = PICKS[code];
    result.innerHTML = `<p class="rec-about">${m.text}</p>${group('可以認識的老師', p.teachers, ' 老師')}${group('可以先看的課', p.courses)}${group('走過這條路的人', p.people)}`;
  };

  // 看完文章按上一頁回來時，保留剛剛的選擇
  const KEY = 'vol17-module';
  const choose = (code) => {
    show(code);
    sessionStorage.setItem(KEY, code);
  };
  buttons.forEach((b) => b.addEventListener('click', () =>
    choose(b.getAttribute('aria-pressed') === 'true' ? '' : b.dataset.code)));
  all.addEventListener('click', () =>
    choose(all.getAttribute('aria-expanded') === 'true' ? '' : 'list'));
  show(sessionStorage.getItem(KEY) || '');
})();
