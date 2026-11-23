<#
.SYNOPSIS
    Builds MountainBaseCamp-1.9.8-Clean-Setup.exe from source.

.DESCRIPTION
    Stages the payload (patched files + sanitized database) and compiles the
    Inno Setup script. Requires Inno Setup 6 and PowerShell 5+.

.EXAMPLE
    .\build.ps1
    .\build.ps1 -SkipStage     # reuse an existing payload
#>
[CmdletBinding()]
param(
    [switch]$SkipStage
)

$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot

if (-not $SkipStage) {
    & (Join-Path $root 'stage-payload.ps1')
    if ($LASTEXITCODE -ne 0) { throw "Payload staging failed." }
}

function Find-Iscc {
    $candidates = @(
        (Join-Path $env:LOCALAPPDATA 'Programs\Inno Setup 6\ISCC.exe'),
        (Join-Path ${env:ProgramFiles(x86)} 'Inno Setup 6\ISCC.exe'),
        (Join-Path $env:ProgramFiles 'Inno Setup 6\ISCC.exe')
    )
    $fromPath = Get-Command ISCC.exe -ErrorAction SilentlyContinue
    if ($fromPath) { $candidates += $fromPath.Source }
    foreach ($c in $candidates) {
        if ($c -and (Test-Path $c)) { return $c }
    }
    throw "ISCC.exe not found. Install Inno Setup 6 (winget install JRSoftware.InnoSetup)."
}

$iscc = Find-Iscc
$setupExe = Join-Path $root '..\output\MountainBaseCamp-1.9.8-Clean-Setup.exe'

& $iscc (Join-Path $root 'MountainBaseCamp.iss')
if ($LASTEXITCODE -ne 0) { throw "Inno Setup compilation failed with exit code $LASTEXITCODE." }

if (-not (Test-Path $setupExe)) { throw "Expected output missing: $setupExe" }

$item = Get-Item $setupExe
$hash = (Get-FileHash $setupExe -Algorithm SHA256).Hash
"Setup: $($item.FullName)"
"Size : $([math]::Round($item.Length / 1MB, 1)) MB"
"SHA256: $hash"
