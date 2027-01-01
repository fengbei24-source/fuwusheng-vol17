# 服務聲 Vol.17「花語」網站

國立清華大學 服務科學研究所 年度電子期刊《服務聲》第 17 期的網站原型。

- 封面：一座會輕輕搖曳的花園，往下捲動時花會一朵朵收成花苞。
- 目錄：捲到最底時，下方的花會由左到右重新開花。

純 HTML、CSS、JavaScript，不需要安裝任何套件。

## 檔案結構

```
index.html      版面與所有文字；花、腳、草都是內嵌 SVG
css/style.css   動畫（搖曳、霧氣、顏色漂移）、顆粒質感，以及控制花朵開合的 CSS 變數
js/main.js      等比縮放、隨機色差，以及捲動時花朵開合的計算
assets/grain.png  顆粒質感貼圖
```

## 本機預覽

直接用瀏覽器打開 `index.html` 就可以看。

如果想要「存檔就自動重新整理」，可以在資料夾裡執行：

```bash
npx serve .
```

## 上線（GitHub Pages）

1. 把這個資料夾推到 GitHub repo。
2. 到 repo 的 **Settings → Pages**，Source 選 `Deploy from a branch`，Branch 選 `main`、資料夾選 `/ (root)`。
3. 存檔後等一兩分鐘，就會得到一個 `https://<帳號>.github.io/<repo 名稱>/` 的網址。

## 常改的地方

| 想改什麼 | 去哪裡改 |
|---|---|
| 封面文字、目錄、結尾句 | `index.html`，直接搜尋文字（例如「服務聲」「願每一朵花」） |
| 顆粒強弱 | `css/style.css` 最上面的 `--grain`（0–1） |
| 動畫快慢 | `css/style.css` 最上面的 `--speed`（2 = 兩倍快） |
| 捲多遠花會收起來 | `js/main.js` 的 `CLOSE_DISTANCE` |
| 花朵開合的節奏 | `js/main.js` 的 `setFlower()` 與 `update()` |

## 目前的限制與下一步

- 版面以 **1080 × 1350 的直式海報**為基準，會等比縮放到視窗裡。電腦版之後建議另外排一個橫式構圖。
- `index.html` 裡的花、草都是程式產生的，所以每個元素都有很長的 inline style。之後如果改用 React、Vite，建議把每種花拆成元件（例如 `<Flower kind="daisy" />`）。
- 畫面上有很多 `blur()` 模糊效果，舊手機可能會比較吃力。可以把不會動的遠景（模糊的小花和草）先輸出成一張圖片來減輕負擔。
- 使用者如果在系統設定裡開啟「減少動態效果」，搖曳和霧氣動畫會自動停止。
