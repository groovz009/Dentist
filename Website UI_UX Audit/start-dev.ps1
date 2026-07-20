$vite = Join-Path $PSScriptRoot "node_modules" "vite" "bin" "vite.js"
$log = Join-Path $PSScriptRoot "vite.log"
Start-Process -FilePath "node" -ArgumentList "`"$vite`" --host --port 5173" -WindowStyle Hidden -RedirectStandardOutput $log -RedirectStandardError $log
Write-Output "Vite dev server starting on http://localhost:5173 ..."
