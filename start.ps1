[CmdletBinding()]
param([switch]$NoBrowser)
$ErrorActionPreference = "Stop"
Push-Location -LiteralPath $PSScriptRoot
try {
    foreach ($tool in "go","git","npm.cmd") {
        if (-not (Get-Command $tool -ErrorAction SilentlyContinue)) {
            throw "Missing $tool. See README.md."
        }
    }
    if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
        Write-Warning "GitHub CLI missing. Auto Sync will keep changes locally."
    }
    $stamp = "v5/node_modules/.golearn-lock"
    $lock = (Get-FileHash -LiteralPath "v5/package-lock.json").Hash
    if (-not (Test-Path $stamp) -or (Get-Content $stamp -Raw).Trim() -ne $lock) {
        npm.cmd --prefix v5 ci --prefer-offline --no-audit --no-fund
        if ($LASTEXITCODE) { throw "npm ci failed" }
        Set-Content -LiteralPath $stamp -Value $lock
    }
    npm.cmd --prefix v5 run build
    if ($LASTEXITCODE) { throw "GoLearn build failed" }
    $options = @()
    if (-not $NoBrowser) { $options += "-open" }
    go -C sync-server run . @options
    if ($LASTEXITCODE) { throw "GoLearn server stopped. Check port 47831 and Go." }
} finally {
    Pop-Location
}
