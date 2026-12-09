# Друкує аркуші уроків у PDF: pdf/<id уроку>.pdf
# Джерело — worksheet.html?p=<вік>&l=<номер уроку>, дані — assets/lessons/data-5.js і data-6.js.
# Запуск: powershell -ExecutionPolicy Bypass -File build-pdf.ps1
# Потрібен Microsoft Edge або Google Chrome. Після зміни уроків запустіть скрипт ще раз.
param([string]$Only = '')

$root = $PSScriptRoot
$browser = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $browser) { throw 'Edge or Chrome not found.' }
$out = Join-Path $root 'pdf'
New-Item -ItemType Directory -Force $out | Out-Null
$profile = Join-Path $env:TEMP 'skarbnychka-pdf-profile'

foreach ($age in '5', '6') {
  $data = Get-Content -Raw -Encoding UTF8 (Join-Path $root "assets\lessons\data-$age.js")
  $ids = [regex]::Matches($data, "id:\s*'([^']+)'") | ForEach-Object { $_.Groups[1].Value }
  $n = 0
  foreach ($id in $ids) {
    $n++
    if ($Only -and $id -ne $Only) { continue }
    $page = ([Uri](Join-Path $root 'worksheet.html')).AbsoluteUri + "?p=$age&l=$n"
    $pdf = Join-Path $out "$id.pdf"
    & $browser --headless=new --disable-gpu --no-first-run --user-data-dir="$profile" `
      --no-pdf-header-footer --virtual-time-budget=4000 --print-to-pdf="$pdf" $page 2>$null | Out-Null
    if (Test-Path $pdf) { Write-Host "OK  $id.pdf  (age $age, lesson $n)" } else { Write-Host "ERR $id" }
  }
}
