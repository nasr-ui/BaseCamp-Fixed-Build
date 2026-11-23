<#
.SYNOPSIS
    Turns a factory-seeded BaseCamp.db into the clean installer template.

.DESCRIPTION
    Removes logs and machine telemetry, disables vendor update/telemetry
    flags, compacts the file and verifies the result.

    Getting a seed database:
      1. Stop Base Camp and BaseCampService.
      2. Move resources\bin\BaseCamp.db aside, start the service, then the app.
      3. Open the EVEREST 60 -> CUSTOMIZE tab once. The app creates one
         "Default profile", 232 key bindings and the 9 standard effects.
      4. Stop the app/service and use that regenerated database as -InputDb.
      5. Restore your original database afterwards.

.EXAMPLE
    .\sanitize-db.ps1 -InputDb 'C:\Temp\seeded\BaseCamp.db'
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)][string]$InputDb,
    [string]$OutputDb,
    [string]$SQLiteAssembly = 'C:\Program Files (x86)\Mountain Base Camp\System.Data.SQLite.dll'
)

$ErrorActionPreference = 'Stop'

if (-not $OutputDb) { $OutputDb = Join-Path $PSScriptRoot 'template\BaseCamp.db.template' }
$InputDb  = [IO.Path]::GetFullPath($InputDb)
$OutputDb = [IO.Path]::GetFullPath($OutputDb)

if (-not (Test-Path $InputDb))        { throw "Missing input database: $InputDb" }
if (-not (Test-Path $SQLiteAssembly)) { throw "Missing System.Data.SQLite.dll: $SQLiteAssembly" }

$outDir = Split-Path $OutputDb -Parent
if (-not (Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir -Force | Out-Null }
Copy-Item $InputDb $OutputDb -Force

Add-Type -Path $SQLiteAssembly
$db = New-Object System.Data.SQLite.SQLiteConnection("Data Source=$OutputDb")
$db.Open()

try {
    foreach ($q in @('DELETE FROM LogMaster', 'DELETE FROM UserMaster', 'DELETE FROM VersionHistory')) {
        $cmd = $db.CreateCommand(); $cmd.CommandText = $q
        "removed $($cmd.ExecuteNonQuery()) row(s): $q"
    }

    $cmd = $db.CreateCommand()
    $cmd.CommandText = "UPDATE Settings SET CheckForUpdates=0, checkforBetaVersion=0, SendUserData=0, EnableRazerSync=0, OBSPort=NULL, OBSPassword=NULL"
    "settings updated: $($cmd.ExecuteNonQuery()) row(s)"

    $cmd = $db.CreateCommand(); $cmd.CommandText = 'VACUUM'; $cmd.ExecuteNonQuery()

    $cmd = $db.CreateCommand()
    $cmd.CommandText = @"
SELECT
  (SELECT COUNT(*) FROM Profiles),
  (SELECT COUNT(*) FROM Everest60KeyBidings),
  (SELECT COUNT(*) FROM Everest60Lightings),
  (SELECT COUNT(*) FROM Settings),
  (SELECT COUNT(*) FROM UserMaster),
  (SELECT COUNT(*) FROM VersionHistory),
  (SELECT COUNT(*) FROM LogMaster),
  (SELECT CheckForUpdates FROM Settings LIMIT 1),
  (SELECT SendUserData FROM Settings LIMIT 1)
"@
    $r = $cmd.ExecuteReader(); [void]$r.Read()
    $profiles = $r.GetValue(0); $bindings = $r.GetValue(1); $lightings = $r.GetValue(2)
    $settings = $r.GetValue(3); $telemetry = $r.GetValue(4); $history = $r.GetValue(5)
    $logs = $r.GetValue(6); $updates = $r.GetValue(7); $telemetryFlag = $r.GetValue(8)
    $r.Close()

    if ($profiles -lt 1 -or $bindings -lt 1 -or $lightings -lt 1 -or $settings -lt 1) {
        throw "Seed database is missing factory defaults (profiles=$profiles bindings=$bindings lightings=$lightings settings=$settings)."
    }
    if ($telemetry -ne 0 -or $history -ne 0 -or $logs -ne 0) {
        throw "Sanitization incomplete (UserMaster=$telemetry VersionHistory=$history LogMaster=$logs)."
    }

    "Template verified: profiles=$profiles bindings=$bindings lightings=$lightings settings=$settings telemetry=0 logs=0 updateCheck=$updates sendUserData=$telemetryFlag"
}
finally {
    $db.Close()
}

"Template written: $OutputDb ($((Get-Item $OutputDb).Length) bytes)"
