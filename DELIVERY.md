# 網站交付紀錄

網站以 TypeScript 產生七個靜態頁面，沿用共用導覽、服務資料及本地字體。About 使用獨立米色棕色樣式與最新文案。品牌循環固定為 40 秒，支援懸停、焦點暫停及減少動態模式。

## 尚缺素材與上線設定

- 24 個官方透明 SVG 或 PNG 品牌標誌，名稱和順序見 public/brands/Checklist.md。缺失標誌保持隱藏。
- 品牌排列參考圖。目前採用單行排列。
- 正式聯絡信箱，透過 CONTACT_EMAIL 設定。未設定時電郵草稿的收件人留空。
- 正式網域，透過 SITE_URL 設定。未設定時網站圖使用 localhost，僅供預覽。
- 首頁三張、三項服務及 About 照片目前為生成預覽素材。原始照片可替換同名 WebP。

尚未發布至外部託管。設定信箱及網域後重新建置，再把 dist 內容放到靜態網站根目錄。

## 驗收

執行 npm run build、npm test 和 node test-brands.mjs。375、768、1440px 檢查涵蓋導覽、懸停、圖片載入、版面溢出、輪播、表單驗證及 About 字體。品牌測試使用臨時測試圖片，正式素材仍缺失。

## 後續協作

每次只記錄新增需求和變更檔案。沿用現有框架及依賴，圖片直接壓縮替換，避免重複生成與重做整站。

全站沿用 About 米色與棕色風格及本地字體，保留灰色懸停。Experience 頁面及導覽已移除。首頁 perspective.webp 為根據聊天照片製作的豎版預覽，並非直接裁切原始檔，細節可能有差異。

已依最新指示從 About 頁移除整個 Selected Brand Experience 區塊，包括標題、說明、輪播與免責文字。品牌元件及素材稽核檔保留作為原始碼備份，不在公開頁面顯示。

最新更新已將 Distribution 顯示名稱改為 Brand Representation，Retail 改為 Retail & Market Development，保留舊路徑避免外部連結失效。更新 Retail 介紹及 Consulting 原有 Regulatory Readiness Coordination 段落。Services 橫幅寬度為原先三分之二，頁尾留白已縮減。聯絡表單改為直接寄送，需設定 GMAIL_APP_PASSWORD 並 Redeploy，真實郵件投遞尚未測試。

頁尾修正已改用全頁三列 Grid 佈局，讓短頁面的頁尾貼齊視窗底部，避免頁尾之後露出淺色背景。保留頁尾內部必要間距，長頁面正常捲動。七個頁面已於 1894×1600、1440×900、390×844 驗證無頁尾外空白。

頁尾追加修正採用 window.innerHeight 同步動態視窗高度，停用觸底回彈，並使用依檔案內容產生的 CSS／JS 版本指紋。已按 1894×909、1894×1600、390×844 及視窗調整情境驗證七個頁面。
