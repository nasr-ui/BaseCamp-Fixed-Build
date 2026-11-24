; Mountain Base Camp 1.9.9 (Fixed Build) - clean community installer
; Packages the patched app payload only. No personal profiles, lighting
; customizations, logs or machine telemetry are included.

#define MyAppName "Mountain Base Camp"
#define MyAppVersion "1.9.9"
#define MyAppBuildLabel "Fixed Build"
#define MyAppExe "Base Camp.exe"

[Setup]
AppId={{9F3E2C7A-5B1D-4E8A-9C62-7D4B1A6E3F58}
AppName={#MyAppName}
AppVerName={#MyAppName} {#MyAppVersion} ({#MyAppBuildLabel})
AppVersion={#MyAppVersion}
AppPublisher=Mountain
VersionInfoVersion=1.9.9.0
VersionInfoProductTextVersion={#MyAppVersion} ({#MyAppBuildLabel})
VersionInfoProductName={#MyAppName}
VersionInfoDescription={#MyAppName} {#MyAppVersion} ({#MyAppBuildLabel}) Setup
DefaultDirName={autopf}\Mountain Base Camp
DefaultGroupName={#MyAppName}
DisableProgramGroupPage=auto
AllowNoIcons=yes
UninstallDisplayName={#MyAppName} {#MyAppVersion} ({#MyAppBuildLabel})
UninstallDisplayIcon={app}\{#MyAppExe}
SetupIconFile=..\payload\resources\bin\Mountain.ico
WizardStyle=modern
Compression=lzma2/max
SolidCompression=yes
OutputDir=..\output
OutputBaseFilename=MountainBaseCamp-1.9.9-Fixed-Setup
PrivilegesRequired=admin
MinVersion=10.0
SetupLogging=yes

[Languages]
Name: "english"; MessagesFile: "compiler:Default.isl"

[Files]
; everything except the database (handled separately so upgrades keep user data)
Source: "..\payload\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs; Excludes: "resources\bin\BaseCamp.db,tools\*"
; factory-default database: installed once, never overwritten, preserved on uninstall
Source: "..\payload\resources\bin\BaseCamp.db"; DestDir: "{app}\resources\bin"; Flags: ignoreversion onlyifdoesntexist uninsneveruninstall
; install-time helper for the boot refresh task; extracted to {tmp}, never installed
Source: "..\payload\tools\register-service-refresh.ps1"; DestDir: "{tmp}"; Flags: dontcopy

[Dirs]
; mirror the original installer: users can write the database and logs
Name: "{app}"; Permissions: users-full
Name: "{app}\resources\bin"; Permissions: users-full
Name: "{app}\Logs"; Permissions: users-full
Name: "{app}\resources\bin\Logs"; Permissions: users-full

[Icons]
Name: "{group}\Base Camp"; Filename: "{app}\{#MyAppExe}"; WorkingDir: "{app}"; IconFilename: "{app}\resources\bin\Mountain.ico"
Name: "{group}\Uninstall {#MyAppName}"; Filename: "{uninstallexe}"
Name: "{autodesktop}\Base Camp"; Filename: "{app}\{#MyAppExe}"; WorkingDir: "{app}"; IconFilename: "{app}\resources\bin\Mountain.ico"

[Run]
Filename: "{app}\{#MyAppExe}"; Description: "Launch Base Camp"; Flags: nowait postinstall skipifsilent

[UninstallRun]
Filename: "{sys}\schtasks.exe"; Parameters: "/delete /tn ""Mountain Base Camp Service Refresh"" /f"; Flags: runhidden; RunOnceId: "DelBootRefresh"
Filename: "{sys}\taskkill.exe"; Parameters: "/f /im ""Base Camp.exe"""; Flags: runhidden skipifdoesntexist; RunOnceId: "KillApp"
Filename: "{sys}\taskkill.exe"; Parameters: "/f /im ""BaseCamp.UI.exe"""; Flags: runhidden skipifdoesntexist; RunOnceId: "KillUI"
Filename: "{sys}\taskkill.exe"; Parameters: "/f /im ""Basecamp.Worker.exe"""; Flags: runhidden skipifdoesntexist; RunOnceId: "KillWorker"
Filename: "{sys}\taskkill.exe"; Parameters: "/f /im ""MountainDisplayPadWorker.exe"""; Flags: runhidden skipifdoesntexist; RunOnceId: "KillDisplayPad"
Filename: "{sys}\taskkill.exe"; Parameters: "/f /im ""Makalu Monitor.exe"""; Flags: runhidden skipifdoesntexist; RunOnceId: "KillMakalu"
Filename: "{sys}\sc.exe"; Parameters: "stop BaseCampService"; Flags: runhidden; RunOnceId: "StopSvc"
Filename: "{sys}\sc.exe"; Parameters: "stop R0BaseCamp_Service"; Flags: runhidden; RunOnceId: "StopDrv"
Filename: "{sys}\sc.exe"; Parameters: "delete BaseCampService"; Flags: runhidden; RunOnceId: "DelSvc"
Filename: "{sys}\sc.exe"; Parameters: "delete R0BaseCamp_Service"; Flags: runhidden; RunOnceId: "DelDrv"
Filename: "{sys}\reg.exe"; Parameters: "delete ""HKCU\Software\Microsoft\Windows\CurrentVersion\Run"" /v ""electron.app.Base CampT"" /f"; Flags: runhidden; RunOnceId: "DelRun"

[UninstallDelete]
Type: filesandordirs; Name: "{app}\Logs"
Type: filesandordirs; Name: "{app}\resources\bin\Logs"

[Code]
procedure RunCmd(const Exe, Params: String);
var
  ResultCode: Integer;
begin
  Exec(Exe, Params, '', SW_HIDE, ewWaitUntilTerminated, ResultCode);
end;

procedure KillRunningProcesses;
begin
  RunCmd(ExpandConstant('{sys}\taskkill.exe'), '/f /im "Base Camp.exe"');
  RunCmd(ExpandConstant('{sys}\taskkill.exe'), '/f /im "BaseCamp.UI.exe"');
  RunCmd(ExpandConstant('{sys}\taskkill.exe'), '/f /im "Basecamp.Worker.exe"');
  RunCmd(ExpandConstant('{sys}\taskkill.exe'), '/f /im "MountainDisplayPadWorker.exe"');
  RunCmd(ExpandConstant('{sys}\taskkill.exe'), '/f /im "Makalu Monitor.exe"');
  Sleep(1500);
end;

procedure StopAndRemoveServices;
begin
  KillRunningProcesses;
  RunCmd(ExpandConstant('{sys}\sc.exe'), 'stop BaseCampService');
  RunCmd(ExpandConstant('{sys}\sc.exe'), 'stop R0BaseCamp_Service');
  Sleep(1000);
  RunCmd(ExpandConstant('{sys}\sc.exe'), 'delete BaseCampService');
  RunCmd(ExpandConstant('{sys}\sc.exe'), 'delete R0BaseCamp_Service');
  Sleep(1500);
end;

procedure CreateServices;
var
  AppDir: String;
begin
  AppDir := ExpandConstant('{app}');
  RunCmd(ExpandConstant('{sys}\sc.exe'),
    'create R0BaseCamp_Service type= kernel start= demand error= normal ' +
    'binPath= "\??\' + AppDir + '\BaseCamp.Service.sys" DisplayName= "R0BaseCamp_Service"');
  RunCmd(ExpandConstant('{sys}\sc.exe'),
    'create BaseCampService binPath= "\"' + AppDir + '\BaseCamp.Service.exe\"" ' +
    'start= auto obj= LocalSystem DisplayName= "BaseCampService"');
  RunCmd(ExpandConstant('{sys}\sc.exe'), 'description BaseCampService "BaseCampService"');
  RunCmd(ExpandConstant('{sys}\sc.exe'), 'start R0BaseCamp_Service');
  RunCmd(ExpandConstant('{sys}\sc.exe'), 'start BaseCampService');
end;

procedure RegisterBootRefreshTask;
var
  Ps, Script: String;
begin
  ExtractTemporaryFile('register-service-refresh.ps1');
  Ps := ExpandConstant('{sys}\WindowsPowerShell\v1.0\powershell.exe');
  Script := ExpandConstant('{tmp}\register-service-refresh.ps1');
  RunCmd(Ps, '-NoProfile -ExecutionPolicy Bypass -File "' + Script + '" -AppDir "' + ExpandConstant('{app}') + '"');
end;

procedure WriteInstallationInfo;
var
  Info: String;
begin
  Info :=
    '<?xml version="1.0" encoding="utf-8"?>' + #13#10 +
    '<InstallationInfo xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema">' + #13#10 +
    '  <InsatllDirectory>' + ExpandConstant('{app}') + '</InsatllDirectory>' + #13#10 +
    '  <CreateDeskTopShortcut>yes</CreateDeskTopShortcut>' + #13#10 +
    '  <CreateStartMenuShortcut>yes</CreateStartMenuShortcut>' + #13#10 +
    '  <SelectedLanguage>English</SelectedLanguage>' + #13#10 +
    '  <StartOnReboot>True</StartOnReboot>' + #13#10 +
    '</InstallationInfo>' + #13#10;
  SaveStringToFile(ExpandConstant('{app}\InstallationInfo.xml'), Info, False);
end;

procedure CurStepChanged(CurStep: TSetupStep);
begin
  if CurStep = ssInstall then
  begin
    StopAndRemoveServices;
  end
  else if CurStep = ssPostInstall then
  begin
    CreateServices;
    RegisterBootRefreshTask;
    WriteInstallationInfo;
  end;
end;
