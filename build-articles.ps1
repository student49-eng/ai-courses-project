# Збирає HTML-сторінки статей з articles/*.md і список статей articles.html.
# Запуск: powershell -ExecutionPolicy Bypass -File build-articles.ps1
# Після зміни або додавання .md-файлу просто запустіть скрипт ще раз.

$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$srcDir = Join-Path $root 'articles'
$utf8 = New-Object System.Text.UTF8Encoding($false)
$apos = [char]0x2019   # типографський апостроф

function Html([string]$s) {
  return $s.Replace('&', '&amp;').Replace('<', '&lt;').Replace('>', '&gt;').Replace('"', '&quot;')
}

# Рядкове форматування: посилання, «голі» адреси, жирний, курсив, апостроф
function Inline([string]$text) {
  $links = New-Object System.Collections.ArrayList
  $t = Html $text

  # [текст](адреса)
  $t = [regex]::Replace($t, '\[([^\]]+)\]\(([^)\s]+)\)', {
    param($m)
    $i = $links.Add('<a href="' + $m.Groups[2].Value + '">' + $m.Groups[1].Value + '</a>')
    return [string][char]1 + $i + [string][char]1
  })

  # Голі адреси
  $t = [regex]::Replace($t, 'https?://[^\s<]+', {
    param($m)
    $url = $m.Value
    $tail = ''
    while ($url.Length -gt 0 -and '.,;:!?'.Contains($url[$url.Length - 1])) {
      $tail = $url[$url.Length - 1] + $tail
      $url = $url.Substring(0, $url.Length - 1)
    }
    $i = $links.Add('<a href="' + $url + '">' + $url + '</a>')
    return [string][char]1 + $i + [string][char]1 + $tail
  })

  $t = [regex]::Replace($t, '\*\*(.+?)\*\*', '<strong>$1</strong>')
  $t = [regex]::Replace($t, '(?<![\*\w])\*(?!\s)(.+?)(?<!\s)\*(?!\*)', '<em>$1</em>')
  $t = [regex]::Replace($t, "(?<=\p{L})'(?=\p{L})", [string]$apos)

  # Повертаємо посилання (апостроф у тексті посилань теж замінюємо, в адресах — ні)
  $t = [regex]::Replace($t, [string][char]1 + '(\d+)' + [string][char]1, {
    param($m)
    $a = $links[[int]$m.Groups[1].Value]
    return [regex]::Replace($a, ">([^<]*)</a>$", { param($x) '>' + [regex]::Replace($x.Groups[1].Value, "(?<=\p{L})'(?=\p{L})", [string]$apos) + '</a>' })
  })
  return $t
}

function PlainText([string]$md) {
  $s = [regex]::Replace($md, '\[([^\]]+)\]\([^)]+\)', '$1')
  $s = $s.Replace('**', '').Replace('*', '')
  return [regex]::Replace($s, "(?<=\p{L})'(?=\p{L})", [string]$apos).Trim()
}

function Convert-Markdown([string]$md) {
  $result = @{ Title = ''; Subtitle = ''; Description = ''; Body = '' }
  $out = New-Object System.Text.StringBuilder
  $para = New-Object System.Collections.ArrayList
  $list = New-Object System.Collections.ArrayList
  $listTag = ''

  $flushPara = {
    if ($para.Count -eq 0) { return }
    $raw = ($para -join ' ').Trim()
    $para.Clear()
    $pause = [string][char]0x23F8
    if ($raw.StartsWith($pause, [StringComparison]::Ordinal)) {
      $txt = $raw.Substring(1).Replace([string][char]0xFE0F, '').Trim()
      $txt = [regex]::Replace($txt, '^\*(.*)\*$', '$1')
      $txt = [regex]::Replace($txt, '^Пауза[.:!]?\s*', '')
      [void]$out.AppendLine('<aside class="pause"><span class="pause__label">Пауза</span><p>' + (Inline $txt) + '</p></aside>')
    }
    elseif ($raw -match '^\*[^*].*[^*]\*$' -and -not $result.Subtitle -and $out.Length -eq 0) {
      $result.Subtitle = PlainText $raw
    }
    else {
      if ($result.Description.Length -lt 100) { $result.Description = ($result.Description + ' ' + (PlainText $raw)).Trim() }
      [void]$out.AppendLine('<p>' + (Inline $raw) + '</p>')
    }
  }
  $flushList = {
    if ($list.Count -eq 0) { return }
    [void]$out.AppendLine("<$listTag>")
    foreach ($li in $list) { [void]$out.AppendLine('  <li>' + (Inline $li) + '</li>') }
    [void]$out.AppendLine("</$listTag>")
    $list.Clear()
  }

  foreach ($line in ($md -split "\r?\n")) {
    if ($line -match '^\s*$') { & $flushPara; & $flushList; continue }
    if ($line -match '^(#{1,6})\s+(.*)$') {
      & $flushPara; & $flushList
      $level = $Matches[1].Length; $text = $Matches[2].Trim()
      if ($level -eq 1 -and -not $result.Title) { $result.Title = PlainText $text; continue }
      if ($level -eq 1) { $level = 2 }
      [void]$out.AppendLine("<h$level>" + (Inline $text) + "</h$level>")
      continue
    }
    if ($line -match '^\s*(-{3,}|\*{3,})\s*$') { & $flushPara; & $flushList; [void]$out.AppendLine('<hr>'); continue }
    if ($line -match '^\s*[-*+]\s+(.*)$') {
      & $flushPara
      if ($listTag -ne 'ul') { & $flushList; $listTag = 'ul' }
      [void]$list.Add($Matches[1]); continue
    }
    if ($line -match '^\s*\d+[.)]\s+(.*)$') {
      & $flushPara
      if ($listTag -ne 'ol') { & $flushList; $listTag = 'ol' }
      [void]$list.Add($Matches[1]); continue
    }
    & $flushList
    [void]$para.Add($line.Trim())
  }
  & $flushPara; & $flushList
  $result.Body = $out.ToString()
  return $result
}

function Short([string]$s, [int]$max = 180) {
  if ($s.Length -le $max) { return $s }
  $cut = $s.Substring(0, $max)
  $sp = $cut.LastIndexOf(' ')
  if ($sp -gt 80) { $cut = $cut.Substring(0, $sp) }
  return $cut.TrimEnd(',', ';', ':', ' ', '—') + '…'
}

# $self — назва файлу цієї сторінки, $en — адреса англійської версії ('' — перекладу ще немає, EN неактивна)
function Page([string]$base, [string]$current, [string]$title, [string]$desc, [string]$main, [string]$self, [string]$en = '') {
  $navHome = if ($current -eq 'home') { ' aria-current="page"' } else { '' }
  $navArt = if ($current -eq 'articles') { ' aria-current="page"' } else { '' }
  $check = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  $enOpt = if ($en) {
    "<a class=""sk-lang__opt"" href=""$en"" hreflang=""en"" lang=""en"" aria-label=""English"">EN</a>"
  } else {
    '<button class="sk-lang__opt" type="button" disabled lang="en" aria-label="English" title="Англійської версії цієї сторінки ще немає">EN</button>'
  }
  return @"
<!doctype html>
<html lang="uk">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>$(Html $title)</title>
  <meta name="description" content="$(Html $desc)">
  <link rel="icon" href="${base}design-system/assets/Logos/logo-mark.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${base}design-system/tokens.css">
  <link rel="stylesheet" href="${base}design-system/components/bundle.css">
  <link rel="stylesheet" href="${base}assets/site.css">
  <link rel="stylesheet" href="${base}assets/motion.css">
</head>
<body class="sk-root">
<div class="site">
  <header class="head">
    <div class="sk-container head__in">
      <a class="head__logo" href="${base}index.html"><img src="${base}design-system/assets/Logos/logo-horizontal.svg" alt="Скарбничка знань"></a>
      <div class="head__right">
        <nav aria-label="Головне меню">
          <ul class="nav">
            <li><a href="${base}index.html"$navHome>Головна</a></li>
            <li><a href="${base}articles.html"$navArt>Статті</a></li>
          </ul>
        </nav>
        <nav class="sk-lang" aria-label="Мова сайту">
          <a class="sk-lang__opt" href="$self" hreflang="uk" lang="uk" aria-label="Українська" aria-current="true">${check}UA</a>
          $enOpt
        </nav>
      </div>
    </div>
  </header>

  <main class="site-main">
$main
  </main>

  <footer class="foot">
    <div class="sk-container foot__in">
      <div class="foot__mark"><img src="${base}design-system/assets/Logos/logo-mark.svg" alt=""><span class="note">© 2026 Скарбничка знань</span></div>
      <nav class="foot__links" aria-label="Розділи сайту">
        <a href="${base}index.html">Головна</a>
        <a href="${base}articles.html">Статті</a>
      </nav>
    </div>
  </footer>
</div>
<script src="${base}assets/motion-art.js"></script>
<script src="${base}assets/motion.js"></script>
</body>
</html>
"@
}

$arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>'

$articles = @()
# Файли test*.md і чернетки з «_» на початку назви на сайт не потрапляють
foreach ($f in (Get-ChildItem $srcDir -Filter *.md | Where-Object { $_.Name -notmatch '^(test|_)' } | Sort-Object Name)) {
  $md = [IO.File]::ReadAllText($f.FullName, [Text.Encoding]::UTF8)
  $a = Convert-Markdown $md
  if (-not $a.Title) { $a.Title = $f.BaseName }
  $slug = $f.BaseName
  $desc = Short $a.Description

  $sub = if ($a.Subtitle) { "      <p class=""subtitle"">$(Html $a.Subtitle)</p>`n" } else { '' }
  $main = @"
    <div class="sk-container article-wrap">
      <a class="back" href="../articles.html">$arrow Усі статті</a>
      <article class="article">
      <h1>$(Html $a.Title)</h1>
$sub$($a.Body)      </article>
    </div>
"@
  $html = Page '../' 'articles' "$($a.Title) — Скарбничка знань" $desc $main "$slug.html"
  [IO.File]::WriteAllText((Join-Path $srcDir "$slug.html"), $html, $utf8)
  $articles += [pscustomobject]@{ Slug = $slug; Title = $a.Title; Desc = $desc }
  Write-Host "articles/$slug.html"
}

$cards = ($articles | ForEach-Object {
@"
        <li>
          <article class="article-card">
            <h2><a href="articles/$($_.Slug).html">$(Html $_.Title)</a></h2>
            <p>$(Html $_.Desc)</p>
            <a class="sk-btn sk-btn--secondary" href="articles/$($_.Slug).html" aria-label="Читати статтю «$(Html $_.Title)»">Читати статтю</a>
          </article>
        </li>
"@
}) -join "`n"

$listMain = @"
    <div class="sk-container">
      <div class="page-head">
        <h1>Статті</h1>
        <p>Історії та поради для занять із дитиною вдома.</p>
      </div>
      <ul class="article-list">
$cards
      </ul>
    </div>
"@
[IO.File]::WriteAllText((Join-Path $root 'articles.html'), (Page '' 'articles' 'Статті — Скарбничка знань' 'Статті Скарбнички знань: історії та поради для занять із дитиною 5–6 років удома.' $listMain 'articles.html' 'en/articles.html'), $utf8)
Write-Host "articles.html ($($articles.Count) статей)"
