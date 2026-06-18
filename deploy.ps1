# ---------------------------------------------------------------------------
# 一鍵部署到 Ubuntu + Apache2 主機
# 用法:先改下面三個變數,然後在專案根目錄執行  ./deploy.ps1
# 需求:本機已安裝 OpenSSH(Windows 10/11 內建 scp/ssh)
# ---------------------------------------------------------------------------

$Server     = "youruser@your-server"                 # SSH 帳號@主機(請填實際值)
$RemotePath = "/var/www/tools.blablabla.tw/qrcode"   # 子路徑網站目錄
$SshPort    = 22                                     # SSH 連接埠

$ErrorActionPreference = "Stop"

Write-Host "==> Building production bundle..." -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -ne 0) { throw "build failed" }

Write-Host "==> Clearing remote directory..." -ForegroundColor Cyan
ssh -p $SshPort $Server "rm -rf $RemotePath/* "

Write-Host "==> Uploading dist/ contents..." -ForegroundColor Cyan
scp -P $SshPort -r dist/* "${Server}:${RemotePath}/"
if ($LASTEXITCODE -ne 0) { throw "upload failed" }

Write-Host "==> Done. Reloading Apache (optional)..." -ForegroundColor Cyan
ssh -p $SshPort $Server "sudo systemctl reload apache2" 2>$null

Write-Host "==> Deployed successfully." -ForegroundColor Green
