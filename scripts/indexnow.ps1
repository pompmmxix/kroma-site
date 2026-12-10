# Tell Bing (and other IndexNow engines) that kroma.fit pages changed.
# Run after a push, once GitHub Pages has rebuilt:
#   powershell -ExecutionPolicy Bypass -File scripts\indexnow.ps1
# Optional: list specific URLs instead of the whole sitemap:
#   ... -File scripts\indexnow.ps1 https://kroma.fit/ https://kroma.fit/press/
param([string[]]$Urls)
$key = "6ee18077d3bd457d9c900d4f3df672d1"
if (-not $Urls) {
  [xml]$map = (Invoke-WebRequest -UseBasicParsing "https://kroma.fit/sitemap.xml").Content
  $Urls = $map.urlset.url | ForEach-Object { $_.loc }
}
$body = @{
  host        = "kroma.fit"
  key         = $key
  keyLocation = "https://kroma.fit/$key.txt"
  urlList     = @($Urls)
} | ConvertTo-Json
$r = Invoke-WebRequest -UseBasicParsing -Method Post -Uri "https://api.indexnow.org/indexnow" -ContentType "application/json; charset=utf-8" -Body $body
"Submitted $(@($Urls).Count) URLs: HTTP $($r.StatusCode) (200 or 202 = accepted)"
