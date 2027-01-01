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
    "meaning": "花語待確認",
    "shape": "houttuynia",
    "title": "王俊程老師的花語",
    "short": "認識這朵花",
    "sections": [
     "老師的專業",
     "分享一堂課",
     "希望一起工作的學生",
     "用花形容自己：魚腥草"
    ]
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

const HEADS = {
  houttuynia: () => `${[0,90,180,270].map((d) => `<path transform="rotate(${d})" d="M0 0C-24-12-22-46 0-52 22-46 24-12 0 0Z" fill="#fffefa" stroke="#cfd5bd"/>`).join('')}<rect x="-8" y="-34" width="16" height="40" rx="8" fill="#d8cf5c"/>${[-27,-19,-11,-3].map((y) => `<circle cx="-3" cy="${y}" r="2.5" fill="#a9a136"/><circle cx="4" cy="${y + 4}" r="2.5" fill="#a9a136"/>`).join('')}`,
  snowdrop: () => `<path d="M0 30C-2-20 4-48 22-40" stroke="#6f9a5b" stroke-width="4" fill="none"/><g transform="translate(22 -38)"><circle cy="4" r="7" fill="#7fa66b"/><path d="M-4 6C-28 14-30 38-18 44-8 36-2 22-4 6ZM4 6C28 14 30 38 18 44 8 36 2 22 4 6ZM-8 8C-12 28-6 44 0 46 6 44 12 28 8 8Z" fill="#fffefa" stroke="#c9d3c4"/></g>`,
  plum: () => `${ring(5, '<circle cy="-26" r="20" fill="#f4b8c4" stroke="#dc8ea0"/>')}${ring(10, '<path d="M0 0V-20" stroke="#b8566d" stroke-width="1.5"/><circle cy="-21" r="2.5" fill="#f2c94c"/>')}<circle r="6" fill="#b8566d"/>`,
  osmanthus: () => [[-22,-24],[20,-30],[-2,-4],[-30,10],[28,6],[4,24],[0,-44]].map(([x, y]) => `<g transform="translate(${x} ${y})">${ring(4, '<ellipse cy="-9" rx="6" ry="9" fill="#f5b73d"/>')}<circle r="3" fill="#d98a1c"/></g>`).join(''),
  gerbera: () => `${ring(24, '<ellipse cy="-34" rx="4.5" ry="20" fill="#ee6f6a"/>')}<g transform="rotate(7)">${ring(18, '<ellipse cy="-22" rx="3.5" ry="12" fill="#f59a8c"/>')}</g><circle r="13" fill="#f2c233"/><circle r="6" fill="#7a4a22"/>`,
  lotus: () => `${[-70,70,-42,42,-18,18,0].map((d) => `<path transform="translate(0 20) rotate(${d})" d="M0 0C-22-20-18-52 0-70 18-52 22-20 0 0Z" fill="${Math.abs(d) > 40 ? '#e7a0b4' : '#f3c0ce'}" stroke="#d98ca3"/>`).join('')}<ellipse cy="16" rx="16" ry="8" fill="#ecd06a"/>`,
  camellia: () => `${ring(6, '<circle cy="-26" r="22" fill="#c8434f"/>')}<g transform="rotate(30)">${ring(5, '<circle cy="-14" r="16" fill="#dc6670"/>')}</g><circle r="11" fill="#f2cd55"/>`,
  camelliaPink: () => `${ring(6, '<circle cy="-26" r="22" fill="#e6b3cd"/>')}<g transform="rotate(30)">${ring(5, '<circle cy="-14" r="16" fill="#f1cfe0"/>')}</g><circle r="11" fill="#f2cd55"/>`,
  hibiscus: () => `${ring(5, '<path d="M0 0C-36-18-34-56 0-52 34-56 36-18 0 0Z" fill="#a983c6"/>')}<circle r="12" fill="#6e3f8f"/><path d="M0 0L14-30" stroke="#f6e7a8" stroke-width="4" stroke-linecap="round"/><circle cx="15" cy="-32" r="5" fill="#f2cd55"/>`,
  calendula: () => `${ring(18, '<ellipse cy="-32" rx="7" ry="20" fill="#f28c28"/>')}<g transform="rotate(10)">${ring(14, '<ellipse cy="-20" rx="6" ry="14" fill="#f7a93b"/>')}</g><circle r="12" fill="#c9661a"/>`,
  chamomile: () => `${ring(14, '<ellipse cy="-30" rx="8" ry="22" fill="#fffefa" stroke="#cfd1c0"/>')}<circle r="17" fill="#f2c233"/><circle r="9" fill="#e0a91f"/>`,
  bud: () => `<path d="M0-46C26-28 30 2 0 22-30 2-26-28 0-46Z" fill="#e9b8b0"/><path d="M0-40C10-18 10 2 0 20-10 2-10-18 0-40Z" fill="#f3d3cc"/><path d="M-24-4C-22 26 22 26 24-4 10 14-10 14-24-4Z" fill="#6f9a5b"/>`,
  sunflower: () => `${ring(16, '<path d="M0 0C-12-22-9-46 0-56 9-46 12-22 0 0Z" fill="#f2bd3a"/>')}<circle r="24" fill="#8a5a2b"/><circle r="14" fill="#6d4420"/>`,
  rose: () => `<path d="M0-44C30-40 40-6 24 14 10 32-10 32-24 14-40-6-30-40 0-44Z" fill="#d9707a"/><path d="M-18-20C-4-40 22-32 20-10 18 8-12 10-12-8-12-22 8-22 8-10" stroke="#f3b7bd" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-26 10C-18 34 18 34 26 10 10 22-10 22-26 10Z" fill="#6f9a5b"/>`,
  dandelion: () => `${ring(20, '<path d="M0 0V-44" stroke="#b9bca8" stroke-width="1.5"/><circle cy="-48" r="6" fill="#fffefa" stroke="#cfd1c0"/>')}<g transform="rotate(9)">${ring(12, '<path d="M0 0V-26" stroke="#b9bca8"/><circle cy="-29" r="4" fill="#fffefa" stroke="#cfd1c0"/>')}</g><circle r="7" fill="#b7a46a"/>`,
  tulip: () => `<path d="M-34-40L-14-20 0-46 14-20 34-40C42 0 26 30 0 30-26 30-42 0-34-40Z" fill="#ee9a6a"/><path d="M0-46C16-26 16 10 0 30-16 10-16-26 0-46Z" fill="#f6bd93"/>`,
  hydrangea: () => [[0,0],[-26,-18],[26,-18],[-30,14],[30,14],[0,-34],[0,30]].map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${i * 17})">${ring(4, `<ellipse cy="-10" rx="9" ry="11" fill="${i % 2 ? '#9bb3e0' : '#b7a6dd'}"/>`)}<circle r="3" fill="#fff"/></g>`).join(''),
  lavender: () => `<path d="M0 30V-56" stroke="#6f9a5b" stroke-width="4"/>${[-54,-40,-26,-12,2,16].map((y, i) => `<ellipse cx="${-7 - i}" cy="${y}" rx="7" ry="11" fill="#9d8fcf" transform="rotate(-24 ${-7 - i} ${y})"/><ellipse cx="${7 + i}" cy="${y + 5}" rx="7" ry="11" fill="#b3a7dd" transform="rotate(24 ${7 + i} ${y + 5})"/>`).join('')}`,
  breath: () => [[0,-44],[-30,-28],[28,-32],[-40,4],[40,0],[-14,-14],[14,-6],[2,16]].map(([x, y]) => `<path d="M0 34L${x} ${y}" stroke="#86ad70" stroke-width="2"/><g transform="translate(${x} ${y})">${ring(5, '<circle cy="-6" r="6" fill="#fffefa" stroke="#cfd1c0"/>')}<circle r="3" fill="#e6d27a"/></g>`).join(''),
  gardenia: () => `${ring(6, '<path d="M0 0C-30-14-26-48 0-54 26-48 30-14 0 0Z" fill="#fffdf3" stroke="#dcd8c4"/>')}<g transform="rotate(30)">${ring(5, '<path d="M0 0C-18-8-16-30 0-34 16-30 18-8 0 0Z" fill="#fff" stroke="#e2dec9"/>')}</g><circle r="8" fill="#ecd98a"/>`,
  iris: () => `${ring(3, '<path d="M0 0C-26-20-20-52 0-58 20-52 26-20 0 0Z" fill="#6f6fc0"/><path d="M0-8V-34" stroke="#f2c94c" stroke-width="5" stroke-linecap="round"/>')}<g transform="rotate(60)">${ring(3, '<path d="M0 0C-12-14-10-36 0-42 10-36 12-14 0 0Z" fill="#a5a0e0"/>')}</g>`,
  lily: () => `<ellipse cy="26" rx="62" ry="20" fill="#7fa66b"/>
    ${ring(10, '<path d="M0 0C-16-18-12-44 0-56 12-44 16-18 0 0Z" fill="#fdfcf7" stroke="#d9dccb"/>')}
    <g transform="rotate(18)">${ring(8, '<path d="M0 0C-11-12-9-28 0-36 9-28 11-12 0 0Z" fill="#fff" stroke="#e2e2d2"/>')}</g>
    <circle r="11" fill="#f2c94c"/>`,
  glory: () => `<path d="M0-52C20-56 48-40 50-18 64 0 46 36 24 40 12 58-22 54-32 40-56 32-62-2-46-18-46-42-18-56 0-52Z" fill="#8f8fd8"/>
    ${ring(5, '<path d="M-4 0L0-50 4 0Z" fill="#c9c6f0"/>')}<circle r="15" fill="#fbf7ff"/><circle r="5" fill="#f2c94c"/>`,
  daisy: () => `${ring(18, '<ellipse cy="-33" rx="8" ry="24" fill="#fffefa" stroke="#dcd8c8"/>')}<circle r="17" fill="#f2c94c"/><circle r="9" fill="#dfa92f"/>`,
  bell: () => {
    const b = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0-22C18-22 20 0 24 20L12 14 0 24-12 14-24 20C-20 0-18-22 0-22Z" fill="#a7a3dd"/><path d="M-6-14C-12-4-10 8-12 12" stroke="#d6d3f4" stroke-width="4" fill="none"/></g>`;
    return `<path d="M0 40C-4 0-6-30 14-48M-2 0C-18-20-34-14-36 0M0 10C18-8 36 0 36 12" stroke="#6f9a5b" stroke-width="4" fill="none"/>${b(16, -30, 8)}${b(-34, 16, 10)}${b(34, 28, -10)}`;
  },
};

// 回傳一朵花（含莖）的 SVG
function flowerSVG(shape) {
  return `<svg viewBox="-70 -70 140 220" aria-hidden="true">
    <path d="M0 20C-6 60 6 100 0 150" stroke="#6f9a5b" stroke-width="5" fill="none"/>
    <path d="M0 106C18 74 44 72 56 76 46 98 24 108 0 106Z" fill="#7fa66b"/>
    <g class="head">${HEADS[shape]()}</g>
  </svg>`;
}
