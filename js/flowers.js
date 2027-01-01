// 各章節與花的資料。花名、花語、短標（short）目前都是「暫定」，定案後改這裡即可。
// sections：稿件裡的小標；內文等受訪者確認後再放入。
const CHAPTERS = [
 {
  "id": "language",
  "no": "01",
  "name": "花語解讀",
  "en": "Language of Flowers",
  "lead": "一朵花，說一位老師。",
  "entries": [
   {
    "id": "wang-cy",
    "person": "王貞雅",
    "role": "副教授、碩士班主任",
    "flower": "薰衣草",
    "latin": "LAVENDER",
    "meaning": "沉靜而堅韌",
    "shape": "lavender",
    "title": "王貞雅老師的花語",
    "short": "沉靜，也堅韌",
    "sections": [
     "老師的專業",
     "分享一堂課",
     "希望一起工作的學生",
     "用花形容自己：薰衣草"
    ],
    "gift": {
     "flower": "向日葵",
     "shape": "sunflower"
    }
   },
   {
    "id": "kuo",
    "person": "郭佩宜",
    "role": "副教授",
    "flower": "木槿花",
    "latin": "HIBISCUS",
    "meaning": "持之以恆",
    "shape": "hibiscus",
    "title": "郭佩宜老師的花語",
    "short": "做有意義的事",
    "sections": [
     "老師的專業",
     "分享一堂課",
     "希望一起工作的學生",
     "用花形容自己：木槿花"
    ],
    "gift": {
     "flower": "蒲公英",
     "shape": "dandelion"
    }
   },
   {
    "id": "chiu",
    "person": "邱議德",
    "role": "副教授",
    "flower": "山茶花",
    "latin": "CAMELLIA",
    "meaning": "耐心與細心",
    "shape": "camelliaPink",
    "title": "邱議德老師的花語",
    "short": "慢慢長，細細看",
    "sections": [
     "老師的專業",
     "分享一堂課",
     "希望一起工作的學生",
     "用花形容自己：山茶花"
    ],
    "gift": {
     "flower": "向日葵",
     "shape": "sunflower"
    }
   },
   {
    "id": "lin",
    "person": "林福仁",
    "role": "教授兼創辦人",
    "flower": "花苞",
    "latin": "IN BUD",
    "meaning": "花語待回覆",
    "shape": "bud",
    "title": "林福仁老師的花語",
    "short": "等待綻放",
    "sections": []
   },
   {
    "id": "hsu-pf",
    "person": "許裴舫",
    "role": "教授、所長",
    "flower": "鬱金香",
    "latin": "TULIP",
    "meaning": "優雅",
    "shape": "tulip",
    "title": "許裴舫老師的花語",
    "short": "讓科技增進福祉",
    "sections": [
     "老師的專業",
     "分享一堂課",
     "希望一起工作的學生",
     "用花形容自己：鬱金香"
    ],
    "gift": {
     "flower": "向日葵",
     "shape": "sunflower"
    }
   },
   {
    "id": "huang",
    "person": "黃品涵",
    "role": "助理教授",
    "flower": "山茶花",
    "latin": "CAMELLIA",
    "meaning": "堅毅與耐心",
    "shape": "camellia",
    "title": "黃品涵老師的花語",
    "short": "寒冬裡也開花",
    "sections": [
     "老師的專業",
     "分享一堂課",
     "希望一起工作的學生",
     "用花形容自己：山茶花"
    ],
    "gift": {
     "flower": "滿天星",
     "shape": "breath"
    }
   },
   {
    "id": "yoo",
    "person": "兪在元",
    "role": "助理教授",
    "flower": "繡球花",
    "latin": "HYDRANGEA",
    "meaning": "環境帶來改變",
    "shape": "hydrangea",
    "title": "兪在元老師的花語",
    "short": "土壤造就差異",
    "sections": [
     "老師的專業",
     "分享一堂課",
     "希望一起工作的學生",
     "用花形容自己：繡球花"
    ],
    "gift": {
     "flower": "梅花",
     "shape": "plum"
    }
   },
   {
    "id": "wang-jc",
    "person": "王俊程",
    "role": "教授",
    "flower": "魚腥草",
    "latin": "HOUTTUYNIA",
    "meaning": "功能多樣，整株都可用",
    "shape": "houttuynia",
    "title": "王俊程老師的花語",
    "short": "整株都可用",
    "sections": [
     "老師的專業",
     "分享一堂課",
     "希望一起工作的學生",
     "用花形容自己：魚腥草"
    ],
    "gift": {
     "flower": "大王花",
     "shape": "rafflesia"
    }
   },
   {
    "id": "chen-ct",
    "person": "陳巧莛",
    "role": "助理教授",
    "flower": "向日葵",
    "latin": "SUNFLOWER",
    "meaning": "溫暖與方向",
    "shape": "sunflower",
    "title": "陳巧莛老師的花語",
    "short": "陪你走過瓶頸",
    "sections": [
     "老師的專業",
     "分享一堂課",
     "希望一起工作的學生",
     "用花形容自己：向日葵"
    ],
    "gift": {
     "flower": "滿天星",
     "shape": "breath"
    }
   },
   {
    "id": "ray",
    "person": "雷松亞",
    "role": "特聘教授、博士班主任",
    "flower": "蓮花",
    "latin": "LOTUS",
    "meaning": "堅韌與希望",
    "shape": "lotus",
    "title": "雷松亞老師的花語",
    "short": "每天重新綻放",
    "sections": [
     "老師的專業",
     "分享一堂課",
     "希望一起工作的學生",
     "用花形容自己：蓮花"
    ],
    "gift": {
     "flower": "雪花蓮",
     "shape": "snowdrop"
    }
   },
   {
    "id": "galit",
    "person": "徐茉莉",
    "role": "清華講座教授",
    "flower": "睡蓮",
    "latin": "WATER LILY",
    "meaning": "水中開合",
    "shape": "lily",
    "title": "徐茉莉老師的花語",
    "short": "保持好奇與衝勁",
    "sections": [
     "老師的專業",
     "分享一堂課",
     "希望一起工作的學生",
     "用花形容自己：睡蓮"
    ],
    "gift": {
     "flower": "桂花",
     "shape": "osmanthus"
    }
   },
   {
    "id": "ou",
    "person": "歐怡君",
    "role": "副教授",
    "flower": "玫瑰",
    "latin": "ROSE",
    "meaning": "外柔內剛",
    "shape": "rose",
    "title": "歐怡君老師的花語",
    "short": "溫柔，但有界線",
    "sections": [
     "老師的專業",
     "分享一堂課",
     "希望一起工作的學生",
     "用花形容自己：玫瑰"
    ],
    "gift": {
     "flower": "山茶花",
     "shape": "camellia"
    }
   }
  ]
 },
 {
  "id": "encyclopedia",
  "no": "02",
  "name": "百花圖鑑",
  "en": "Flower Encyclopedia",
  "lead": "四種花系，各自的花期。",
  "intro": "服科所的課程分成四個模組，每個模組就像一種花系。",
  "modules": [{"code": "SID", "name": "服務創新與設計", "en": "Service Innovation & Design", "text": "從使用者研究、發想、原型到提出服務概念，學習把設計方法用在新服務的開發。"}, {"code": "SMM", "name": "服務行銷與管理", "en": "Service Marketing & Management", "text": "理解服務行銷的理論，應用到真實的商業情境，並重視人與科技的結合。"}, {"code": "IS", "name": "資訊系統", "en": "Information Systems", "text": "學習軟體開發的技術與工具，打造現代的 IT 服務，強調資訊科技在服務傳遞與科技創業的應用。"}, {"code": "BA", "name": "商業分析", "en": "Business Analytics", "text": "用資料驅動決策，重視人本與社會責任，並透過分析協助服務創新與設計。"}],
  "entries": [
   {
    "id": "sid-bcd",
    "person": "行為改變設計",
    "role": "SID 花系｜郭佩宜老師",
    "flower": "蒲公英",
    "latin": "DANDELION",
    "meaning": "散播與改變",
    "shape": "dandelion",
    "title": "行為改變設計",
    "short": "想改變行為，先被改變",
    "sections": []
   },
   {
    "id": "smm-qmr",
    "person": "量化行銷研究方法",
    "role": "SMM 花系｜歐怡君老師",
    "flower": "鬱金香",
    "latin": "TULIP",
    "meaning": "體貼與理解",
    "shape": "tulip",
    "title": "量化行銷研究方法",
    "short": "用數據理解消費者",
    "sections": []
   },
   {
    "id": "is-pdds",
    "person": "資料驅動系統開發入門",
    "role": "IS 花系｜邱議德老師",
    "flower": "繡球花",
    "latin": "HYDRANGEA",
    "meaning": "團聚",
    "shape": "hydrangea",
    "title": "資料驅動系統開發入門",
    "short": "先想清楚為什麼",
    "sections": []
   },
   {
    "id": "ba-ai",
    "person": "人工智慧應用於精準行銷推薦",
    "role": "BA 花系｜陳巧莛老師",
    "flower": "薰衣草",
    "latin": "LAVENDER",
    "meaning": "等待答案",
    "shape": "lavender",
    "title": "人工智慧應用於精準行銷推薦",
    "short": "看懂推薦模型",
    "sections": []
   }
  ]
 },
 {
  "id": "garden",
  "no": "03",
  "name": "花園裡的人",
  "en": "Garden Stories",
  "lead": "還在花園裡生長的人。",
  "entries": [
   {
    "id": "queenie",
    "person": "Queenie",
    "role": "碩二｜Garmin UX 實習",
    "flower": "洋甘菊",
    "latin": "CHAMOMILE",
    "meaning": "逆境中的活力",
    "shape": "chamomile",
    "title": "不必一次證明全部的自己：從資管走向 UX 的實習路",
    "short": "不必一次證明全部",
    "sections": [
     "從資管出發：寫了程式，卻少了回饋",
     "實習前：把比較放下，把履歷攤開",
     "實習中：重新定義「好用」，也重新定義「好」",
     "送給學弟妹的花：洋甘菊"
    ]
   },
   {
    "id": "joanna",
    "person": "Joanna",
    "role": "碩二｜聯發科數據分析實習",
    "flower": "向日葵",
    "latin": "SUNFLOWER",
    "meaning": "朝著陽光",
    "shape": "sunflower",
    "title": "朝著陽光走：從行銷走進數據的轉身",
    "short": "朝著陽光走",
    "sections": [
     "從行銷到數據：在工作裡發現自己喜歡看數字",
     "找實習：沒有收到面試邀請，不代表你不夠好",
     "聯發科的實習經驗：用數據服務「人」的需求",
     "送給學弟妹的花語：向日葵"
    ]
   }
  ]
 },
 {
  "id": "bloom",
  "no": "04",
  "name": "花開之後",
  "en": "Beyond Bloom",
  "lead": "離開花園，仍然帶在身上的東西。",
  "entries": [
   {
    "id": "matt",
    "person": "Matt",
    "role": "Product Lead／資誠顧問",
    "flower": "白睡蓮",
    "latin": "WATER LILY",
    "meaning": "上善若水",
    "shape": "lily",
    "title": "每個問題，都值得被重新定義",
    "short": "重新定義問題",
    "sections": [
     "隨著工作資歷增加，越能體會的服科所課程",
     "為何從 PM 走向顧問？",
     "Reframing，找到每個現象背後的關鍵原因",
     "給學弟妹的花"
    ]
   },
   {
    "id": "yanyu",
    "person": "嬿羽",
    "role": "美光資料工程師",
    "flower": "鳶尾花",
    "latin": "IRIS",
    "meaning": "自由、勇氣與信念",
    "shape": "iris",
    "title": "知道方向，仍願沿途欣賞風景",
    "short": "沿途欣賞風景",
    "sections": [
     "為了想學的事而來",
     "在分析與工程之間，找回自己的節奏",
     "從竹東板條，走到布里斯本的農場",
     "當 AI 走進工作現場",
     "一朵鳶尾花，送給學弟妹"
    ]
   },
   {
    "id": "wenyun",
    "person": "文云",
    "role": "台積電前端工程師",
    "flower": "非洲菊",
    "latin": "GERBERA",
    "meaning": "積極、正向與陽光",
    "shape": "gerbera",
    "title": "從服務科學到科技業：如何將使用者思維帶進前端工程",
    "short": "把使用者放進開發",
    "sections": [
     "播下跨域的種子：在課堂實作中扎根",
     "從後端到前端：意外找到適合自己的方向",
     "從新創到台積電：重新思考理想的工作方式",
     "把使用者放進開發流程：前端工作中的服務思維",
     "送給學弟妹的花：積極、正向與陽光"
    ]
   },
   {
    "id": "guanlun",
    "person": "冠綸",
    "role": "明基 UX 研究員",
    "flower": "向日葵",
    "latin": "SUNFLOWER",
    "meaning": "善良與希望",
    "shape": "sunflower",
    "title": "帶著向日葵的精神，學習體貼與傾聽",
    "short": "先聽，再思考",
    "sections": [
     "給想做地方創生的你：推動改變，需要時間，也需要換位思考",
     "推薦的課與老師：一位教你思考，一位教你如何落地",
     "UX 研究員的日常：在產品誕生之前，先理解人",
     "給學弟妹：帶著向日葵的精神擁抱未來"
    ]
   }
  ]
 },
 {
  "id": "beyond",
  "no": "05",
  "name": "異地花語",
  "en": "Flowers Beyond",
  "lead": "在業界，學校的種子怎麼繼續發芽。",
  "entries": [
   {
    "id": "joe",
    "person": "喬",
    "role": "Zalando 產品經理",
    "flower": "滿天星",
    "latin": "BABY'S BREATH",
    "meaning": "小點成束",
    "shape": "breath",
    "title": "把零散的點，連成一條清楚的線",
    "short": "把點連成線",
    "sections": [
     "從零到一的樂趣，始於一個「為什麼」",
     "當感官「美」遇上數據",
     "先聆聽需求，再找方向",
     "AI 帶來改變，但不變的是判斷力"
    ]
   },
   {
    "id": "hsinlung",
    "person": "陳心龍",
    "role": "驚喜製造創辦人",
    "flower": "梔子花",
    "latin": "GARDENIA",
    "meaning": "喜悅",
    "shape": "gardenia",
    "title": "從打開五感，到心被接住",
    "short": "勇敢踩雷",
    "sections": [
     "用心感受，比事件本身更重要",
     "問卷不只是調查，也是一封邀請函",
     "場地先決：除了關聯性，成本亦是重要考量",
     "一群熱愛創作的團隊，是好作品的骨架",
     "從身體的五感，走向心的療癒",
     "給服科所的你：相信自己，勇敢踩雷"
    ]
   },
   {
    "id": "meiling",
    "person": "陳美伶",
    "role": "UX 策略顧問",
    "flower": "風鈴草",
    "latin": "BELLFLOWER",
    "meaning": "感謝與傾聽",
    "shape": "bell",
    "title": "走進不同的人生，從使用者研究中看見未知",
    "short": "看見未知",
    "sections": [
     "從一場意料之外的訪談，看見研究工作的溫度",
     "研究的價值：找出公司已知以外的未知",
     "從 B 端到 C 端：訪談設計與追問的基本功",
     "AI 時代的 UX：培養跨領域能力，讓研究真正落地"
    ]
   }
  ]
 },
 {
  "id": "inbloom",
  "no": "06",
  "name": "今年盛開",
  "en": "In Bloom",
  "lead": "花期整理中，敬請期待。",
  "entries": []
 }
];

function ring(n, draw) {
  return Array.from({ length: n }, (_, i) => `<g transform="rotate(${(360 / n) * i})">${draw}</g>`).join('');
}

// 花頭畫法：只用色塊，不加外框線和陰影；漸層由 soften() 統一套上
const CORE = '#f2cd66';    // 花心
const WHITE = '#e9dcd6';   // 白花的花瓣邊緣色（中心會亮起來）
const LEAF = '#7fa66b';
const petals = (n, path, color, turn = 0) => `<g transform="rotate(${turn})">${ring(n, `<path d="${path}" fill="${color}"/>`)}</g>`;
const ovals = (n, cy, rx, ry, color, turn = 0) => `<g transform="rotate(${turn})">${ring(n, `<ellipse cy="${cy}" rx="${rx}" ry="${ry}" fill="${color}"/>`)}</g>`;
const dot = (r, color = CORE, x = 0, y = 0) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
const floret = (x, y, n, cy, rx, ry, color, core, turn = 0) => `<g transform="translate(${x} ${y})">${ovals(n, cy, rx, ry, color, turn)}${dot(core)}</g>`;
const TEAR = 'M0 0C-22-14-22-46 0-52 22-46 22-14 0 0Z';
const POINT = 'M0 0C-14-16-12-40 0-52 12-40 14-16 0 0Z';

const RAW = {
  sunflower: () => petals(16, POINT, '#f2bd3a') + dot(23, '#b07b45') + dot(12, '#96653a'),
  daisy: () => ovals(16, -30, 8, 22, WHITE) + dot(15),
  chamomile: () => ovals(14, -30, 9, 21, WHITE) + dot(17),
  gerbera: () => ovals(22, -32, 5, 20, '#ee7a72') + ovals(16, -20, 4, 13, '#f59a8c', 8) + dot(13),
  lily: () => `<path d="M0 28L-16 44C-36 42-56 36-56 28-56 19-31 11 0 11S56 19 56 28 31 45 0 45C-5 45-11 45-16 44Z" fill="${LEAF}"/>` + petals(10, POINT, WHITE) + petals(8, 'M0 0C-11-10-9-27 0-35 9-27 11-10 0 0Z', '#f3e9e4', 18) + dot(11),
  lotus: () => [-70, 70, -42, 42, -18, 18, 0].map((d) => `<path transform="translate(0 22) rotate(${d})" d="M0 0C-22-20-18-52 0-70 18-52 22-20 0 0Z" fill="${Math.abs(d) > 40 ? '#e7a0b4' : '#f0b8c8'}"/>`).join('') + `<ellipse cy="18" rx="16" ry="8" fill="${CORE}"/>`,
  camellia: () => ovals(6, -27, 22, 22, '#cf5a66') + ovals(5, -14, 16, 16, '#dc7680', 30) + dot(12),
  camelliaPink: () => ovals(6, -27, 22, 22, '#e6b3cd') + ovals(5, -14, 16, 16, '#eec6da', 30) + dot(12),
  rose: () => `<path d="M-30 10C-22 40 22 40 30 10 10 24-10 24-30 10Z" fill="${LEAF}"/>` + ovals(5, -24, 24, 22, '#d9707a') + ovals(5, -14, 16, 15, '#e28d96', 36) + ovals(3, -7, 10, 9, '#d9707a') + dot(7, '#e9a5ac'),
  hibiscus: () => petals(5, 'M0 0C-38-18-34-56 0-50 34-56 38-18 0 0Z', '#a983c6') + dot(12, '#8a62ad') + `<path d="M-3 0L11-30 17-28 3 2Z" fill="${CORE}"/>` + dot(6, CORE, 15, -31),
  iris: () => petals(3, 'M0 0C-27-20-21-52 0-56 21-52 27-20 0 0Z', '#7f7cc8') + petals(3, 'M0 0C-13-14-11-34 0-40 11-34 13-14 0 0Z', '#aaa4e0', 60) + petals(3, 'M-3-6C-4-18-2-30 0-34 2-30 4-18 3-6Z', CORE),
  tulip: () => `<path d="M-36-38L-15-20 0-46 15-20 36-38C44 6 28 40 0 40-28 40-44 6-36-38Z" fill="#ee9a6a"/><path d="M0-46C18-24 18 18 0 40-18 18-18-24 0-46Z" fill="#f4b189"/>`,
  hydrangea: () => [[0, 0], [-26, -18], [26, -18], [-30, 16], [30, 16], [0, -34], [0, 32]].map(([x, y], i) => floret(x, y, 4, -10, 10, 12, i % 2 ? '#9bb3e0' : '#b7a6dd', 4, i * 17)).join(''),
  lavender: () => `<path d="M0 22V-48" stroke="#6f9a5b" stroke-width="5" fill="none"/>` + [-48, -33, -18, -3, 12].map((y, i) => [-1, 1].map((d) => `<ellipse cx="${d * (8 + i)}" cy="${y + (d > 0 ? 5 : 0)}" rx="8" ry="12" fill="${d > 0 ? '#b3a7dd' : '#9d8fcf'}" transform="rotate(${d * 26} ${d * (8 + i)} ${y})"/>`).join('')).join('') + `<ellipse cy="-56" rx="7" ry="10" fill="#9d8fcf"/>`,
  breath: () => `<path d="M0 48L-28-18M0 48L27-22M0 48L-2-34M0 48L-34 14M0 48L33 12M0 48V4" stroke="${LEAF}" stroke-width="3" fill="none"/>` + [[-28, -22], [27, -26], [-2, -38], [-34, 12], [33, 10], [1, 0]].map(([x, y]) => floret(x, y, 5, -8, 8, 9, WHITE, 5)).join(''),
  gardenia: () => petals(6, 'M0 0C-30-14-26-48 0-54 26-48 30-14 0 0Z', WHITE) + petals(5, 'M0 0C-18-8-16-30 0-34 16-30 18-8 0 0Z', '#f3e9e4', 30) + dot(9),
  houttuynia: () => petals(4, 'M0 0C-26-12-24-46 0-52 24-46 26-12 0 0Z', WHITE) + `<rect x="-9" y="-36" width="18" height="42" rx="9" fill="${CORE}"/>` + [-27, -17, -7].map((y) => dot(3, '#d9ae45', -3, y) + dot(3, '#d9ae45', 4, y + 5)).join(''),
  snowdrop: () => `<path d="M-3 48C-6 0 0-44 20-44 28-44 30-36 28-30L22-30C23-36 22-38 19-38 6-38 0 0 3 48Z" fill="${LEAF}"/><g transform="translate(24 -30)">` + [[-34, '#e9dcd6'], [34, '#e9dcd6'], [0, '#f3e9e4']].map(([r, c]) => `<path transform="rotate(${r})" d="M0 0C-18 10-18 38 0 48 18 38 18 10 0 0Z" fill="${c}"/>`).join('') + `${dot(9, LEAF, 0, 4)}</g>`,
  plum: () => petals(5, TEAR, '#f0a9ba') + petals(5, 'M0 0C-8-6-8-18 0-22 8-18 8-6 0 0Z', '#f6c8d2', 36) + dot(10) + ring(5, dot(3, '#c96f85', 0, -15)),
  osmanthus: () => [[-24, -22], [20, -30], [-2, -4], [-30, 16], [28, 10], [2, 30], [0, -40]].map(([x, y]) => floret(x, y, 4, -9, 8, 10, '#f5b73d', 4)).join(''),
  dandelion: () => ovals(16, -41, 9, 9, WHITE) + ovals(11, -28, 9, 9, '#efe4dd', 14) + ovals(6, -14, 10, 10, '#f3e9e4') + dot(10),
  rafflesia: () => petals(5, 'M0 0C-40-8-40-52 0-54 40-52 40-8 0 0Z', '#c9574c') + ring(5, dot(4, '#eeb7a4', -9, -34) + dot(3, '#eeb7a4', 9, -42) + dot(3, '#eeb7a4', 6, -26)) + dot(19, '#8f3b38') + dot(12, '#b5655a') + ring(6, dot(2, '#f2cd66', 0, -7)),
  bud: () => `<path d="M0-46C26-28 30 2 0 22-30 2-26-28 0-46Z" fill="#e9b8b0"/><path d="M0-40C10-18 10 2 0 20-10 2-10-18 0-40Z" fill="#f3d3cc"/><path d="M-24-4C-22 30 22 30 24-4 10 14-10 14-24-4Z" fill="${LEAF}"/>`,
  bell: () => {
    const b = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0-22C18-22 20 0 24 20L12 14 0 24-12 14-24 20C-20 0-18-22 0-22Z" fill="#a7a3dd"/></g>`;
    return `<path d="M0 48C-4 0-6-30 14-48M-2 0C-18-20-34-14-36 0M0 10C18-8 36 0 36 12" stroke="${LEAF}" stroke-width="4" fill="none"/>${b(16, -30, 8)}${b(-34, 16, 10)}${b(34, 28, -10)}`;
  },
};

const lighten = (hex, t = .42) => '#' + [1, 3, 5].map((i) => {
  const v = parseInt(hex.slice(i, i + 2), 16);
  return Math.round(v + (255 - v) * t).toString(16).padStart(2, '0');
}).join('');

// 每個色塊套同一種柔和漸層；tone 可以把顏色換成指定色系
function soften(markup, uid, tone = (c) => c) {
  const defs = new Map();
  const body = markup.replace(/fill="(#[0-9a-f]{6})"/g, (m, hex) => {
    const c = tone(hex);
    const id = `${uid}-${c.slice(1)}`;
    defs.set(id, `<radialGradient id="${id}" cx="50%" cy="38%" r="65%"><stop offset="0" stop-color="${lighten(c)}"/><stop offset="1" stop-color="${c}"/></radialGradient>`);
    return `fill="url(#${id})"`;
  });
  return `<defs>${[...defs.values()].join('')}</defs>${body}`;
}

let paintCount = 0;
const HEADS = Object.fromEntries(Object.entries(RAW).map(([name, draw]) => [name, () => soften(draw(), `p${++paintCount}`)]));

// 回傳一朵花（含莖）的 SVG
function flowerSVG(shape) {
  // 睡蓮貼著水面，不畫莖
  if (shape === 'lily') {
    return `<svg class="water" viewBox="-70 -70 140 220" aria-hidden="true">
    <ellipse cy="36" rx="68" ry="19" fill="#e6efee"/>
    <ellipse cy="33" rx="61" ry="15" fill="#d9e8e8"/>
    <g class="head">${HEADS[shape]()}</g>
  </svg>`;
  }
  return `<svg${shape === 'lavender' ? ' class="spike"' : ''} viewBox="-70 -70 140 220" aria-hidden="true">
    <path d="M0 20C-6 60 6 100 0 150" stroke="#6f9a5b" stroke-width="5" fill="none"/>
    <path d="M0 106C18 74 44 72 56 76 46 98 24 108 0 106Z" fill="#7fa66b"/>
    <g class="head">${HEADS[shape]()}</g>
  </svg>`;
}
