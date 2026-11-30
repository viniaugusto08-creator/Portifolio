# Gera as imagens raster do portfólio (OG cover, favicons) com System.Drawing.
# Uso: pwsh -File tools/make-images.ps1
Add-Type -AssemblyName System.Drawing

$imgDir = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..\assets\img'))
$ErrorActionPreference = 'Stop'

$BG      = '#070B0F'
$SURFACE = '#0E1720'
$TEXT    = '#E8EFF5'
$SOFT    = '#B9C7D3'
$MUTED   = '#8CA0B0'
$LINE    = '#1C2A36'
$LINE2   = '#2A3B49'
$TEAL    = '#3EE0C4'
$AMBER   = '#F6B75B'

function New-Bitmap([int]$w, [int]$h, [string]$bg) {
  $bmp = New-Object System.Drawing.Bitmap($w, $h)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit
  $g.Clear([System.Drawing.ColorTranslator]::FromHtml($bg))
  return @{ Bitmap = $bmp; Graphics = $g }
}

function Get-RoundPath([float]$x, [float]$y, [float]$w, [float]$h, [float]$r) {
  $p = New-Object System.Drawing.Drawing2D.GraphicsPath
  $d = [Math]::Min($r * 2, [Math]::Min($w, $h))
  $p.AddArc($x, $y, $d, $d, 180, 90)
  $p.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
  $p.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
  $p.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
  $p.CloseFigure()
  return $p
}

function Draw-Text($g, [string]$text, [float]$x, [float]$y, [float]$size, [string]$color, [string]$font = 'Segoe UI', [string]$style = 'Regular') {
  $f = New-Object System.Drawing.Font($font, $size, [System.Drawing.FontStyle]::$style, [System.Drawing.GraphicsUnit]::Pixel)
  $b = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml($color))
  $g.DrawString($text, $f, $b, $x, $y)
  $f.Dispose(); $b.Dispose()
}

function Draw-Grid($g, [int]$w, [int]$h, [int]$step) {
  $pen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(9, 255, 255, 255), 1)
  for ($x = 0; $x -le $w; $x += $step) { $g.DrawLine($pen, $x, 0, $x, $h) }
  for ($y = 0; $y -le $h; $y += $step) { $g.DrawLine($pen, 0, $y, $w, $y) }
  $pen.Dispose()
}

function Draw-Monogram($g, [float]$x, [float]$y, [float]$size, [switch]$Flat) {
  $r = $size * 0.18
  $path = Get-RoundPath $x $y $size $size $r
  if ($Flat) {
    $brush = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml($SURFACE))
    $g.FillPath($brush, $path); $brush.Dispose()
    $pen = New-Object System.Drawing.Pen([System.Drawing.ColorTranslator]::FromHtml($LINE2), [Math]::Max(1, $size * 0.008))
    $g.DrawPath($pen, $path); $pen.Dispose()
  } else {
    $rect = New-Object System.Drawing.RectangleF($x, $y, $size, $size)
    $grad = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, [System.Drawing.ColorTranslator]::FromHtml($TEAL), [System.Drawing.ColorTranslator]::FromHtml($AMBER), [System.Drawing.Drawing2D.LinearGradientMode]::ForwardDiagonal)
    $g.FillPath($grad, $path); $grad.Dispose()
    $innerPath = Get-RoundPath ($x + 3) ($y + 3) ($size - 6) ($size - 6) ($r - 2)
    $brush = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml('#0B1218'))
    $g.FillPath($brush, $innerPath); $brush.Dispose(); $innerPath.Dispose()
  }
  $path.Dispose()

  $pen = New-Object System.Drawing.Pen([System.Drawing.ColorTranslator]::FromHtml($TEXT), [Math]::Max(1.5, $size * 0.062))
  $pen.LineJoin = [System.Drawing.Drawing2D.LineJoin]::Miter
  $pts = @(
    (New-Object System.Drawing.PointF(($x + $size * 0.30), ($y + $size * 0.30))),
    (New-Object System.Drawing.PointF(($x + $size * 0.50), ($y + $size * 0.69))),
    (New-Object System.Drawing.PointF(($x + $size * 0.70), ($y + $size * 0.30)))
  )
  $g.DrawLines($pen, $pts)
  $pen.Dispose()

  $barW = $size * 0.40
  $barH = [Math]::Max(1.5, $size * 0.016)
  $barX = $x + ($size - $barW) / 2
  $barY = $y + $size * 0.79
  $barRect = New-Object System.Drawing.RectangleF($barX, $barY, $barW, $barH)
  $barBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush($barRect, [System.Drawing.ColorTranslator]::FromHtml($TEAL), [System.Drawing.ColorTranslator]::FromHtml($AMBER), [System.Drawing.Drawing2D.LinearGradientMode]::Horizontal)
  $g.FillRectangle($barBrush, $barRect)
  $barBrush.Dispose()
}

# ---------------- OG cover 1200x630 ----------------
$og = New-Bitmap 1200 630 $BG
$g = $og.Graphics
$bmp = $og.Bitmap

$rectFull = New-Object System.Drawing.RectangleF(0, 0, 1200, 630)
$bgGrad = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rectFull, [System.Drawing.ColorTranslator]::FromHtml('#0A1118'), [System.Drawing.ColorTranslator]::FromHtml('#06090D'), [System.Drawing.Drawing2D.LinearGradientMode]::ForwardDiagonal)
$g.FillRectangle($bgGrad, $rectFull); $bgGrad.Dispose()
Draw-Grid $g 1200 630 64

# barra de acento
$barRect = New-Object System.Drawing.RectangleF(80, 118, 4, 372)
$barGrad = New-Object System.Drawing.Drawing2D.LinearGradientBrush($barRect, [System.Drawing.ColorTranslator]::FromHtml($TEAL), [System.Drawing.ColorTranslator]::FromHtml($AMBER), [System.Drawing.Drawing2D.LinearGradientMode]::Vertical)
$g.FillRectangle($barGrad, $barRect); $barGrad.Dispose()

Draw-Text $g 'PORTFÓLIO · 2026' 118 92 20 $TEAL 'Consolas' 'Bold'
Draw-Text $g 'Vinicius Augusto Rodrigues' 118 138 56 $TEXT 'Segoe UI' 'Bold'
Draw-Text $g 'Administrador de Empresas · Analista de TI N1–N3' 118 224 27 $SOFT
Draw-Text $g 'Field Support & Rollout · Gestão de Projetos' 118 262 27 $SOFT

$rule = New-Object System.Drawing.Pen([System.Drawing.ColorTranslator]::FromHtml($LINE), 1)
$g.DrawLine($rule, 118, 336, 780, 336); $rule.Dispose()

# pills
$pills = @('TI N1–N3', 'Rollout & Field Support', 'Administração & Finanças')
$px = 118.0
foreach ($label in $pills) {
  $font = New-Object System.Drawing.Font('Segoe UI', 19, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $measure = $g.MeasureString($label, $font)
  $pw = [float]($measure.Width + 34)
  $ph = 42.0
  $path = Get-RoundPath $px 380 $pw $ph ($ph / 2)
  $pen = New-Object System.Drawing.Pen([System.Drawing.ColorTranslator]::FromHtml($LINE2), 1)
  $g.DrawPath($pen, $path); $pen.Dispose()
  $g.DrawString($label, $font, (New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml($SOFT))), ($px + 17), 391)
  $font.Dispose(); $path.Dispose()
  $px += $pw + 14
}

Draw-Text $g 'São Paulo – SP · MEI ativo · disponível para novos projetos' 118 528 22 $MUTED 'Consolas'
Draw-Text $g 'HTML · CSS · JavaScript — sem framework' 118 562 18 '#5C7180' 'Consolas'

Draw-Monogram $g 918 180 210

$ogPath = Join-Path $imgDir 'og-cover.png'
$bmp.Save($ogPath, [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $bmp.Dispose()
Write-Host "gerado: $ogPath"

# ---------------- favicon 32 ----------------
$fav = New-Bitmap 32 32 '#0B1218'
Draw-Monogram $fav.Graphics 0 0 32 -Flat
$favPath = Join-Path $imgDir 'favicon-32.png'
$fav.Bitmap.Save($favPath, [System.Drawing.Imaging.ImageFormat]::Png)
$fav.Graphics.Dispose(); $fav.Bitmap.Dispose()
Write-Host "gerado: $favPath"

# ---------------- apple touch 180 ----------------
$touch = New-Bitmap 180 180 '#0B1218'
$tb = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml('#0B1218'))
$touch.Graphics.FillRectangle($tb, 0, 0, 180, 180); $tb.Dispose()
Draw-Monogram $touch.Graphics 8 8 164 -Flat
$touchPath = Join-Path $imgDir 'apple-touch-icon.png'
$touch.Bitmap.Save($touchPath, [System.Drawing.Imaging.ImageFormat]::Png)
$touch.Graphics.Dispose(); $touch.Bitmap.Dispose()
Write-Host "gerado: $touchPath"
