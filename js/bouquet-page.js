const FLOWERS = CHAPTERS.flatMap((c) => c.entries);

// 墊在花後面的枝葉：固定的位置，花少時也有份量
function foliage() {
  const sprigs = [[-42, 168, 0], [-31, 206, 1], [-22, 232, 0], [-11, 262, 1], [0, 250, 0], [11, 268, 1], [22, 230, 0], [31, 204, 1], [42, 166, 0]];
  return sprigs.map(([angle, len, kind]) => {
    const color = kind ? '#93ad8c' : '#6f9a5b';
    const leaves = [.5, .64, .78, .9].map((t, i) => {
      const y = -len * t;
      return kind
        ? `<circle cx="${i % 2 ? 11 : -11}" cy="${y}" r="${12 - i}" fill="#a8bfa2"/><circle cx="${i % 2 ? -9 : 9}" cy="${y - 10}" r="${10 - i}" fill="#93ad8c"/>`
        : [-1, 1].map((d) => `<path transform="translate(0 ${y}) rotate(${d * 42})" d="M0 0C-11-10-10-28 0-36 10-28 11-10 0 0Z" fill="${i % 2 ? '#7fa66b' : '#628c50'}"/>`).join('');
    }).join('');
    return `<g transform="translate(0 -70) rotate(${angle})"><path d="M0 0V${-len}" stroke="${color}" stroke-width="3"/>${leaves}</g>`;
  }).join('');
}

// 花與花之間的小碎花
function fillers(rx, ry) {
  return Array.from({ length: 22 }, (_, i) => {
    const r = Math.sqrt((i + .5) / 22) * 1.2;
    const a = i * 2.39996 + 1.2;
    const x = r * Math.cos(a) * rx;
    const y = -232 + r * Math.sin(a) * ry;
    return `<g transform="translate(${x} ${y})"><path d="M0 0L${-x * .2} 60" stroke="#86ad70" stroke-width="1.5"/>${ring(5, `<circle cy="-5" r="4.5" fill="${i % 3 ? '#fffdf6' : '#f6d9a0'}" stroke="#d8d3bd" stroke-width=".8"/>`)}<circle r="2.5" fill="#d9b44a"/></g>`;
  }).join('');
}

function bouquetSVG(flowers) {
  const n = flowers.length;
  const size = Math.max(.66, Math.min(1.35, 2.7 / Math.sqrt(n + 2)));
  const spread = Math.min(1, .34 + .17 * Math.sqrt(n));
  const rx = 112 * spread;
  const ry = 108 * spread;
  // 花頭依黃金角互相堆疊成半球形
  const spots = flowers.map((f, i) => {
    const r = n === 1 ? 0 : Math.sqrt((i + .5) / n);
    const a = i * 2.39996 - 1.57;
    return { f, i, x: r * Math.cos(a) * rx, y: -222 + r * Math.sin(a) * ry };
  });
  const stems = spots.map((p) => `<path d="M${p.x} ${p.y}Q${p.x * .3} -110 ${-p.x * .08} 0" stroke="#5f8a4e" stroke-width="4" fill="none"/>`).join('');
  const heads = [...spots].sort((a, b) => a.y - b.y).map((p) =>
    `<g transform="translate(${p.x} ${p.y}) rotate(${p.x * .16}) scale(${size})"><g class="head" style="--i:${p.i}">${HEADS[p.f.shape]()}</g></g>`).join('');
  const bowLoop = `<path d="M0 2C-22-30-72-34-74-6-76 22-30 24 0 2Z" fill="#b9555f"/><path d="M-8 1C-26-16-55-20-58-6-60 8-32 12-8 1Z" fill="#8f3c48"/>`;
  const bowTail = `<path d="M-6 6C-16 30-32 50-52 66L-36 66-34 82C-14 60-2 36 6 10Z" fill="#a84a55"/>`;
  const mirror = (d) => `${d}<g transform="scale(-1 1)">${d}</g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-210 -420 420 540" role="img" aria-label="你的花束，共 ${n} 朵花">
    <defs>
      <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.4" fill="#fffaf2"/><circle cx="12" cy="12" r="1.4" fill="#fffaf2"/></pattern>
    </defs>
    <path d="M0 40L-168-196Q-132-200-118-232Q-82-222-58-258Q-30-240 0-268Q30-240 58-258Q82-222 118-232Q132-200 168-196Z" fill="#d9b9ae"/>
    <path d="M0 30L-148-184Q-112-188-96-214Q-64-204-40-232Q-18-218 0-238Q18-218 40-232Q64-204 96-214Q112-188 148-184Z" fill="#fbf3ec"/>
    ${foliage()}
    ${fillers(rx, ry)}
    ${stems}
    ${heads}
    <path d="M150-178Q62-128-52-92L-20 52H22Z" fill="#ead6c3"/>
    <path d="M150-178Q62-128-52-92L-20 52H22Z" fill="url(#dots)"/>
    <path d="M-150-178Q-62-122 60-86L20 52H-22Z" fill="#d8bba0"/>
    <path d="M-150-178Q-62-122 60-86L20 52H-22Z" fill="url(#dots)" opacity=".7"/>
    <path d="M-150-178Q-62-122 60-86M150-178Q106-153 60-136" stroke="#fffaf2" stroke-width="4" fill="none"/>
    <path d="M60-86L20 52" stroke="#bf9f84" stroke-width="2"/>
    <g transform="translate(0 2)">
      <path d="M-38-10Q0 4 38-10L34 10Q0 24-34 10Z" fill="#a84a55"/>
      ${mirror(bowTail)}
      ${mirror(bowLoop)}
      <rect x="-13" y="-10" width="26" height="24" rx="9" fill="#c9646d"/>
      <path d="M12 2Q36 6 52 22" stroke="#8a7560" stroke-width="1.5" fill="none"/>
      <g transform="translate(70 36) rotate(14)">
        <path d="M-26-10L-16-19H28V19H-16L-26 10Z" fill="#fffdf8" stroke="#c9b39b"/>
        <circle cx="-17" cy="0" r="3" fill="#d8bba0"/>
        <text x="7" y="-2" text-anchor="middle" font-family="'Noto Serif TC', serif" font-size="11" font-weight="600" fill="#111">服務聲</text>
        <text x="7" y="11" text-anchor="middle" font-family="'Instrument Serif', serif" font-style="italic" font-size="11" fill="#111">Vol.17</text>
      </g>
    </g>
  </svg>`;
}

// 把花束畫成 1080×1350 的 PNG；手機叫出分享選單，電腦直接下載
async function saveImage() {
  const svg = document.querySelector('.bouquet-art svg').cloneNode(true);
  svg.setAttribute('width', 840);
  svg.setAttribute('height', 1080);
  const img = new Image();
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`;
  await Promise.all([img.decode(), document.fonts.load("900 72px 'Noto Serif TC'", '我的花束'), document.fonts.load("italic 40px 'Instrument Serif'")]);
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fbf9f4';
  ctx.fillRect(0, 0, 1080, 1350);
  ctx.fillStyle = '#111';
  ctx.textAlign = 'center';
  ctx.font = "italic 40px 'Instrument Serif', serif";
  ctx.fillText('My Bouquet', 540, 110);
  ctx.font = "900 72px 'Noto Serif TC', serif";
  ctx.fillText('我的花束', 540, 200);
  ctx.drawImage(img, 120, 220, 840, 1080);
  ctx.font = "400 26px 'Noto Serif TC', serif";
  ctx.fillText('服務聲 Vol.17｜這座花園裡，沒有兩朵一樣的花。', 540, 1310);
  const blob = await new Promise((done) => canvas.toBlob(done, 'image/png'));
  const file = new File([blob], 'my-bouquet.png', { type: 'image/png' });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = file.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function render() {
  const picked = loadBouquet().map((id) => FLOWERS.find((f) => f.id === id)).filter(Boolean);
  document.querySelector('.bouquet-art').innerHTML = picked.length ? bouquetSVG(picked) : '';
  document.querySelector('.lead').textContent = picked.length
    ? `你收下了 ${picked.length} 朵花。`
    : '還沒有花。到花圃挑一朵，按「收進花束」。';
  document.querySelector('.picked').innerHTML = picked.map((f) =>
    `<li><a href="article.html?id=${f.id}"><small>${f.flower}｜${f.meaning}</small>${f.person}</a><button type="button" data-id="${f.id}" aria-label="移除${f.person}的花">×</button></li>`).join('');
  document.querySelector('.picked').hidden = !picked.length;
  document.querySelector('.save').hidden = !picked.length;
}

document.querySelector('.picked').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  saveBouquet(loadBouquet().filter((id) => id !== b.dataset.id));
  render();
});
document.querySelector('.save').addEventListener('click', saveImage);
addEventListener('pageshow', render);
