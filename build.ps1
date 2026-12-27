# Builds the site from a glint-ui checkout: the browser app, its icons and the component list.
param([string]$Glint = "..\glint-ui")
$ErrorActionPreference = "Stop"
$site = $PSScriptRoot
$glint = (Resolve-Path (Join-Path $site $Glint)).Path
$target = if ($env:CARGO_TARGET_DIR) { $env:CARGO_TARGET_DIR } else { Join-Path $glint "target" }

Push-Location $glint
try {
    cargo build -p gallery --release --target wasm32-unknown-unknown
    if ($LASTEXITCODE) { throw "web build failed" }
    cargo build -p gallery
    if ($LASTEXITCODE) { throw "native build failed" }
    $env:GLINT_MANIFEST = Join-Path $site "demos.json"
    Start-Process (Join-Path $target "debug\gallery.exe") -Wait
    Remove-Item Env:GLINT_MANIFEST
}
finally { Pop-Location }

wasm-bindgen --target web --no-typescript --out-dir "$site\app" "$target\wasm32-unknown-unknown\release\gallery.wasm"
if ($LASTEXITCODE) { throw "wasm-bindgen failed" }

$assets = Get-ChildItem "$env:USERPROFILE\.cargo\registry\src\*\gpui-kit-assets-1.0.0" | Select-Object -First 1
New-Item -ItemType Directory -Force "$site\app\assets\icons" | Out-Null
Copy-Item "$($assets.FullName)\assets\icons\*.svg" "$site\app\assets\icons"
Copy-Item "$($assets.FullName)\LICENSE-LUCIDE" "$site\app\assets"
Copy-Item "$glint\crates\gallery\fonts\*-LICENSE" "$site\app\assets"

python "$site\scripts\snippets.py" "$glint" "$site\demos.json"
if ($LASTEXITCODE) { throw "code samples failed" }
# Exactly what goes online: no scripts, no repository files.
$dist = Join-Path $site "dist"
if (Test-Path $dist) { Remove-Item -Recurse -Force $dist }
New-Item -ItemType Directory $dist | Out-Null
Copy-Item "$site\index.html", "$site\site.js", "$site\style.css", "$site\demos.json" $dist
Copy-Item -Recurse "$site\app" $dist

"Built. Try it: python scripts/serve.py    Publish: upload the dist folder."
