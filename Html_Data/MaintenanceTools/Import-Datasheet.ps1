# 將單頁說明書資料夾複製到網站 (用法: .\Import-Datasheet.ps1 A-8010 [A-8012 ...])
# 來源: D:\Claude 單頁說明書\單頁說明書 完成\<型號>\   目的: Html_Data\Manuals\datasheets\<型號>\
param([Parameter(Mandatory=$true, ValueFromRemainingArguments=$true)][string[]]$Models)
$src = "D:\Claude 單頁說明書\單頁說明書 完成"
$dst = Join-Path $PSScriptRoot "..\Manuals\datasheets"
foreach ($m in $Models) {
    $from = Join-Path $src $m
    if (-not (Test-Path $from)) { Write-Host "找不到來源資料夾: $from" -ForegroundColor Red; continue }
    $to = Join-Path $dst $m
    New-Item -ItemType Directory -Force -Path $to | Out-Null
    Copy-Item -Path (Join-Path $from '*') -Destination $to -Recurse -Force
    foreach ($lang in 'TW','EN','CN') {
        foreach ($ext in 'html','pdf') {
            $f = Join-Path $to "$m`_$lang.$ext"
            if (-not (Test-Path $f)) { Write-Host "缺少檔案: $f" -ForegroundColor Yellow }
        }
    }
    Write-Host "已匯入 $m -> $to" -ForegroundColor Green
    Write-Host "  請在 data.js 該產品加上:  datasheet: `"$m`"," -ForegroundColor Cyan
}
