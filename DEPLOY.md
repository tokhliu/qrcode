# 部署指南 — Ubuntu + Apache2

QR Studio 是**純靜態網站**:`npm run build` 產出的 `dist/` 就是全部內容,
主機端不需要 Node.js、不需要資料庫。以下以 Ubuntu + Apache2 + 自有 SSL 憑證為例。

本指南針對**子路徑部署**:把 QR Studio 掛在既有網域底下的 `/qrcode`,
例如 `https://tools.blablabla.tw/qrcode`。網站目錄為 `/var/www/tools.blablabla.tw/qrcode`,
SSL 沿用既有 `tools.blablabla.tw` 的憑證 —— **不需要新增 vhost**,只要在現有 vhost 內加一段設定。

> 子路徑可行的前提:本 app 無 client-side routing,且 `vite.config.ts` 已設 `base: './'`(相對路徑),
> assets 會以相對路徑載入,放在任何子路徑都能運作。

---

## 1. 本機產生正式檔案

```powershell
npm install      # 第一次 / 換機器時
npm run build    # 產出 dist/
```

> `vite.config.ts` 已設 `base: './'`(相對路徑),放在網域根目錄或子路徑都可運作。

---

## 2. 主機端準備(只需做一次)

SSH 進主機後:

```bash
# 啟用需要的 Apache 模組
sudo a2enmod ssl rewrite headers alias

# 建立子路徑網站目錄
sudo mkdir -p /var/www/tools.blablabla.tw/qrcode
sudo chown -R $USER:www-data /var/www/tools.blablabla.tw/qrcode
```

---

## 3. 上傳 dist/ 內容

從本機(專案根目錄)執行,注意是上傳 `dist/` 裡的**內容**(結尾的 `/`):

```bash
# Windows 可用 Git Bash / WSL,或改用 WinSCP 拖拉
rsync -avz --delete dist/ youruser@your-server:/var/www/tools.blablabla.tw/qrcode/
```

或用 scp:

```bash
scp -r dist/* youruser@your-server:/var/www/tools.blablabla.tw/qrcode/
```

> 也可直接在專案根目錄執行 `./deploy.ps1`(改好裡面的 `$Server` 後),一鍵 build + 上傳。

---

## 4. 設定 Apache(子路徑,沿用既有 vhost)

**不需要新的 vhost。** 編輯既有的 `tools.blablabla.tw` 設定檔
(通常是 `/etc/apache2/sites-available/tools.blablabla.tw.conf` 或 `-le-ssl.conf`),
在 `<VirtualHost *:443>` 區塊**內**加入以下這段:

```apache
    # ---- QR Studio 子路徑 /qrcode ----
    Alias /qrcode /var/www/tools.blablabla.tw/qrcode

    <Directory /var/www/tools.blablabla.tw/qrcode>
        Options -Indexes +FollowSymLinks
        AllowOverride None
        Require all granted
        DirectoryIndex index.html

        # 找不到的路徑都回該子路徑的 index.html(SPA 防呆,將來加路由也安全)
        FallbackResource /qrcode/index.html

        # index.html 不快取,改版後立即生效
        <Files "index.html">
            Header set Cache-Control "no-cache"
        </Files>
    </Directory>

    # 靜態資源長快取(檔名帶 hash,可安全長存)
    <LocationMatch "^/qrcode/assets/">
        Header set Cache-Control "public, max-age=31536000, immutable"
    </LocationMatch>
    # ---- /qrcode 結束 ----
```

> 用 `Alias` 而非依賴 DocumentRoot,所以不論既有 vhost 的 DocumentRoot 設在哪都能正確對應。
> Apache 對實體目錄會自動把 `/qrcode` 轉址成 `/qrcode/`(mod_dir),因此相對路徑 assets 一定載得到。

重新載入:

```bash
sudo apache2ctl configtest      # 應顯示 Syntax OK
sudo systemctl reload apache2
```

---

## 5. DNS

子路徑沿用既有網域,**不需要改 DNS**。`tools.blablabla.tw` 本來就指向這台主機,
重新載入 Apache 後直接開 `https://tools.blablabla.tw/qrcode` 即可。

---

## 之後每次改版

```powershell
npm run build
```
再重新執行第 3 步的 `rsync`/`scp` 上傳新的 `dist/` 即可。

---

## 疑難排解

| 症狀 | 排查 |
| --- | --- |
| 開啟 `/qrcode` 是 403 Forbidden | 確認 `/var/www/tools.blablabla.tw/qrcode` 權限、`Require all granted` 是否生效 |
| 頁面空白、F12 看到 404 載不到 assets | 確認上傳的是 `dist/` 的**內容**而非整個 `dist` 資料夾;並確認網址有結尾斜線 `/qrcode/` |
| `/qrcode` 顯示主站內容而非 QR | `Alias` 那段沒生效;確認 `a2enmod alias` 已啟用、設定放在 `*:443` vhost 內並已 reload |
| 改版後沒更新 | 強制重整(Ctrl+F5);本設定已對 index.html 設 no-cache |
| `configtest` 報錯 | 檢查 `Alias`/`<Directory>` 那段是否貼在 vhost 區塊**內**(不可在 vhost 外) |
