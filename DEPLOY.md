# 部署網站

## 直接上傳

EnCounter-deploy.zip 的根目錄含 index.html。解壓後把整個資料夾上傳至 Netlify 的手動部署介面，或 Cloudflare Pages 的 Direct Upload。這是八頁靜態網站，無需後端或資料庫。不要啟用將所有網址改寫到首頁的 SPA fallback。

## 從程式碼部署

Netlify 讀取 netlify.toml，自動執行 npm run build 並發布 dist。
其他平台使用 Node 24、建置命令 npm run build、輸出目錄 dist。

CONTACT_EMAIL 設為公開聯絡地址。SITE_URL 設為部署後的 HTTPS 網址，重新建置可產生正式 canonical、分享圖片網址及網站圖。未設定信箱時仍可開啟草稿，收件人留空。

目前缺少品牌官方 Logo，部分照片屬生成預覽素材。這些不阻礙部署及版面預覽。外部託管尚未發布。
