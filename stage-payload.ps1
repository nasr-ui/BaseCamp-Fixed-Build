<#
.SYNOPSIS
    Builds the installer payload from an installed copy of Mountain Base Camp.

.DESCRIPTION
    Copies the application files, applies the patched front-end overrides and
    installs the sanitized factory database. Personal profiles, lighting
    customizations, logs and machine telemetry are never copied.

.EXAMPLE
    .\stage-payload.ps1
    .\stage-payload.ps1 -SourceInstall 'D:\Games\Mountain Base Camp'
#>
[CmdletBinding()]
param(
    [string]$SourceInstall = 'C:\Program Files (x86)\Mountain Base Camp',
    [string]$Destination,
    [string]$TemplateDb,
    [string]$Overrides
)

$ErrorActionPreference = 'Stop'

if (-not $Destination) { $Destination = Join-Path $PSScriptRoot '..\payload' }
if (-not $TemplateDb)   { $TemplateDb   = Join-Path $PSScriptRoot 'template\BaseCamp.db.template' }
if (-not $Overrides)    { $Overrides    = Join-Path $PSScriptRoot 'overrides' }

$SourceInstall = [IO.Path]::GetFullPath($SourceInstall)
$Destination   = [IO.Path]::GetFullPath($Destination)
$TemplateDb    = [IO.Path]::GetFullPath($TemplateDb)
$Overrides     = [IO.Path]::GetFullPath($Overrides)

foreach ($p in @($SourceInstall, $TemplateDb, $Overrides)) {
    if (-not (Test-Path $p)) { throw "Missing input: $p" }
}

if (-not (Test-Path $Destination)) { New-Item -ItemType Directory -Path $Destination | Out-Null }

# Files that hold user or machine state and must never ship.
$excludeFiles = @(
    'BaseCamp.db', 'BaseCamp.db-wal', 'BaseCamp.db-shm', 'BaseCamp.db-journal',
    'Everest360_USB_DllLog.txt', 'Restart-BaseCamp.cmd', 'InstallationInfo.xml', 'app-update.yml'
)
$excludeDirs = @("$SourceInstall\Logs", "$SourceInstall\resources\bin\Logs")

$robocopyArgs = @($SourceInstall, $Destination, '/MIR', '/R:1', '/W:1', '/NFL', '/NDL', '/NJH', '/NJS', '/NP')
foreach ($d in $excludeDirs)  { $robocopyArgs += '/XD'; $robocopyArgs += $d }
foreach ($f in $excludeFiles) { $robocopyArgs += '/XF'; $robocopyArgs += $f }

& robocopy @robocopyArgs | Out-Null
if ($LASTEXITCODE -ge 8) { throw "robocopy failed with exit code $LASTEXITCODE (a payload file may be locked by another process)" }

# Key binaries must match the installed app (guards against a partial copy).
foreach ($rel in @('Base Camp.exe', 'resources\app.asar', 'resources\bin\BaseCamp.UI.exe',
                   'BaseCamp.Service.exe', 'BaseCamp.Service.sys')) {
    $a = Join-Path $SourceInstall $rel
    $b = Join-Path $Destination $rel
    if (-not (Test-Path $b)) { throw "Payload is missing $rel" }
    if ((Get-FileHash $a).Hash -ne (Get-FileHash $b).Hash) { throw "Payload mismatch: $rel" }
}

# Apply patched source files (queue/coalescing fix, offline settings, UI cleanups).
$overlaid = 0
Get-ChildItem $Overrides -Recurse -File | ForEach-Object {
    $rel = $_.FullName.Substring($Overrides.Length).TrimStart('\')
    $target = Join-Path $Destination $rel
    $dir = Split-Path $target -Parent
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
    Copy-Item $_.FullName $target -Force
    $overlaid++
}
"Applied $overlaid override file(s)."

# Factory-default database (no profiles, colors, logs or telemetry from this machine).
Copy-Item $TemplateDb (Join-Path $Destination 'resources\bin\BaseCamp.db') -Force

# The app expects these writable log directories to exist.
New-Item -ItemType Directory -Path (Join-Path $Destination 'Logs') -Force | Out-Null
New-Item -ItemType Directory -Path (Join-Path $Destination 'resources\bin\Logs') -Force | Out-Null

# Verify sensitive inputs really are absent.
$forbidden = @(
    'resources\bin\BaseCamp.db-wal', 'resources\bin\BaseCamp.db-shm',
    'Everest360_USB_DllLog.txt', 'Restart-BaseCamp.cmd', 'InstallationInfo.xml',
    'Logs\20261123_UI.log', 'resources\bin\Logs\20261123_UI.log'
)
foreach ($rel in $forbidden) {
    if (Test-Path (Join-Path $Destination $rel)) { throw "Payload contains forbidden file: $rel" }
}

# Verify every override reached the payload unchanged.
Get-ChildItem $Overrides -Recurse -File | ForEach-Object {
    $rel = $_.FullName.Substring($Overrides.Length).TrimStart('\')
    $target = Join-Path $Destination $rel
    if ((Get-FileHash $_.FullName).Hash -ne (Get-FileHash $target).Hash) {
        throw "Override mismatch: $rel"
    }
}

$files = Get-ChildItem $Destination -Recurse -File
"Payload ready: $($files.Count) files, $([math]::Round((($files | Measure-Object Length -Sum).Sum)/1MB,1)) MB -> $Destination"
exit 0
