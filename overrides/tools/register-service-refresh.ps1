param(
    [string]$AppDir = 'C:\Program Files (x86)\Mountain Base Camp'
)

$ErrorActionPreference = 'Stop'

$cmd = Join-Path $AppDir 'service-refresh.cmd'
if (-not (Test-Path $cmd)) { throw "Missing $cmd" }

$action = New-ScheduledTaskAction -Execute (Join-Path $env:WINDIR 'System32\cmd.exe') -Argument ('/c ""' + $cmd + '""')
$trigger = New-ScheduledTaskTrigger -AtStartup
$trigger.Delay = 'PT90S'
$principal = New-ScheduledTaskPrincipal -UserId 'SYSTEM' -LogonType ServiceAccount -RunLevel Highest
$settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
    -StartWhenAvailable -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Minutes 5)

Register-ScheduledTask -TaskName 'Mountain Base Camp Service Refresh' -Action $action `
    -Trigger $trigger -Principal $principal -Settings $settings -Force | Out-Null
