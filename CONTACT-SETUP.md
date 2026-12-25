# 啟用聯絡表單寄信

Contact 已改用網站內提交，寄信端點為 /api/contact。收件人固定為 encounterbrands@gmail.com，Reply-To 設為訪客填寫的電郵。

## Vercel 設定

1. 使用 encounterbrands@gmail.com 登入 Google 帳號，啟用兩步驟驗證。
2. 在 Google 帳號的「應用程式密碼」建立網站專用密碼。
3. 在 Vercel 專案 Settings → Environment Variables 新增 GMAIL_APP_PASSWORD，選擇 Production。若要測試預覽部署，也勾選 Preview。
4. 在 Vercel 對最新部署執行 Redeploy，讓新密碼生效。
5. 從正式網站送出一封測試訊息，確認信箱收到並能回覆訪客。

不要使用 Gmail 的一般登入密碼，也不要將任何密碼提交到 GitHub 或貼到聊天。部分 Google 帳號或組織政策不允許使用應用程式密碼，遇到此限制時需改用其他已授權寄信服務。

目前尚未配置憑證，因此未完成真實郵件投遞測試。未設定或寄送失敗時，畫面會顯示未寄出並保留訪客輸入，不會顯示成功。

GitHub Pages 的靜態版本會呼叫 Vercel 上的同一個寄信端點，並只允許目前網站的 GitHub Pages 來源跨站存取。

伺服器具有輸入檢查、隱藏欄位防垃圾訊息、固定收件人及安全錯誤訊息。憑證只在伺服器使用，不會出現在前端。
