# 部署網站

## 直接上傳

EnCounter-deploy.zip 的根目錄含 index.html。解壓後把整個資料夾上傳至 Netlify 的手動部署介面，或 Cloudflare Pages 的 Direct Upload。這是八頁靜態網站，無需後端或資料庫。不要啟用將所有網址改寫到首頁的 SPA fallback。

## 從程式碼部署

Netlify 讀取 netlify.toml，自動執行 npm run build 並發布 dist。
其他平台使用 Node 24、建置命令 npm run build、輸出目錄 dist。

聯絡表單需要 Vercel 的 GMAIL_APP_PASSWORD，設定詳見 CONTACT-SETUP.md。SITE_URL 設為部署後的 HTTPS 網址，重新建置可產生正式 canonical、分享圖片網址及網站圖。未設定寄信憑證時，聯絡表單會顯示未寄出。

目前缺少品牌官方 Logo，部分照片屬生成預覽素材。這些不阻礙部署及版面預覽。外部託管尚未發布。

## Vercel

倉庫根目錄已加入 vercel.json。Framework 使用 Other，Build Command 為 npm run build，Output Directory 為 dist，Root Directory 為倉庫根目錄。Node 使用 24.x。Vercel 建置不執行 GitHub Pages 專用的 scripts/prepare-pages.mjs。

修改推送後會觸發新部署，舊的特定部署網址仍會保留舊版本。請從專案的最新部署點選 Visit，或使用 Production Domain。若新部署仍回傳 404，請核對 Root Directory、部署分支與 Build Logs。

本次聯絡表單已包含 Vercel API，單獨上傳 dist 只能提供頁面。正式直接寄信請使用 Vercel 部署整個倉庫，或讓靜態版本連到既有 Vercel 端點。
