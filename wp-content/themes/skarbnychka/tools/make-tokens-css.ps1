param([string]$Dir, [string]$Out, [string]$FontBase = "")
# Builds tokens.css from tokens.json: @font-face, one CSS variable per token,
# --type-<style> font shorthands and .type-<style> classes.
$j = Get-Content -Raw -Encoding UTF8 (Join-Path $Dir "tokens.json") | ConvertFrom-Json
if (-not $Out) { $Out = Join-Path $Dir "tokens.css" }
function Val($v) {
  if ($v -is [string]) { $s = $v } elseif ($v.light) { $s = $v.light } else { $s = ($v.PSObject.Properties | Select-Object -First 1).Value }
  return [regex]::Replace([string]$s, '\{([A-Za-z0-9_.-]+)\}', 'var(--$1)')
}
$lines = New-Object System.Collections.Generic.List[string]
$lines.Add("/* $($j.name) - generated from tokens.json, do not edit by hand */")
foreach ($f in $j.type.fonts) {
  $src = $FontBase + ($f.file -replace '^fonts/', '')
  $lines.Add("@font-face{font-family:`"$($f.family)`";src:url(`"$src`") format(`"woff2`");font-weight:$($f.weight);font-style:$($f.style);font-display:swap}")
}
$lines.Add(":root{")
foreach ($p in $j.type.families.PSObject.Properties) { $lines.Add("  --font-$($p.Name): $($p.Value);") }
foreach ($fam in $j.PSObject.Properties) {
  if ($fam.Value.tokens) {
    $lines.Add("  /* $($fam.Name) */")
    foreach ($t in $fam.Value.tokens) { $lines.Add("  --$($t.name): $(Val $t.value);") }
  }
}
$lines.Add("  /* type */")
$classes = New-Object System.Collections.Generic.List[string]
foreach ($g in $j.type.groups) {
  foreach ($s in $g.styles) {
    $family = if ($s.family) { $s.family } else { $g.family }
    $lines.Add("  --type-$($s.name): $($s.fontWeight) $($s.fontSize)/$($s.lineHeight) var(--font-$family);")
    $props = @("font:var(--type-$($s.name))")
    if ($s.letterSpacing) { $props += "letter-spacing:$($s.letterSpacing)" }
    $classes.Add(".type-$($s.name){" + ($props -join ';') + "}")
  }
}
$lines.Add("}")
$lines.AddRange($classes)
$utf8 = New-Object System.Text.UTF8Encoding($false)
[IO.File]::WriteAllLines($Out, $lines, $utf8)
