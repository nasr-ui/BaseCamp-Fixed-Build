# Mountain Base Camp 1.9.9 (Fixed Build) — Clean Installer Source

Build source for `MountainBaseCamp-1.9.9-Fixed-Setup.exe`: a working installer
for the patched Mountain Base Camp app that ships **no personal data**.

The vendor shut down; the original C#/Electron source is not public. This tree
contains the full installer build source plus the source of every app fix
(front-end files and configuration).

## ⚠️ Legal Notice

This project provides build automation for modifying "Mountain Base Camp" / "Everest" 
keyboard software. The original application is proprietary software whose vendor has 
discontinued operations.

**This repository does NOT distribute the original application source code or any 
proprietary files.**

### WHAT THIS REPO CONTAINS:

- Build scripts and automation I created to version 1.9.9 (Fixed Build)
- Database sanitization tools (removes telemetry, logs, history)
- Inno Setup installer configuration  
- Boot-time service fixes (resolves USB-device startup race condition)
- Sanitized factory database template (no user data, telemetry disabled)
- Documentation of the build process

### WHAT THIS REPO does NOT CONTAIN:

- ❌ No .js, .css, or image files from the vendor's application
- ❌ No decompiled or reverse-engineered app source code
- ❌ No copyright claim on the original Mountain Base Camp / Everest software
- ❌ No compiled installer binary (requires original app to build)
- ❌ Any files that distribute the vendor's copyrighted work
- ❌ User-generated data or personal profiles

### REQUIREMENTS TO USE BUILD SCRIPTS:

- Windows 10/11, PowerShell 5.1+
- Inno Setup 6 (`winget install JRSoftware.InnoSetup`)
- **An installed copy of Mountain Base Camp 1.9.8** (vendor app required - you must own a licensed copy)
- Administrator rights for running the finished installer, **NOT** for building

### THE BaseCamp.db.template FILE (184 KB):

This file is a factory-seeded, sanitized database template included in this repo. It contains:

- 1 "Default" profile (no user customizations)
- 232 key bindings with all factory defaults
- 9 standard lighting effects
- Settings with ALL telemetry/opt-in flags disabled:
  * CheckForUpdates = 0
  * SendUserData = 0
  * checkforBetaVersion = 0
  * EnableRazerSync = 0
  * OBSPort/OBSPassword cleared
- NO UserMaster, VersionHistory, or LogMaster data (deleted per sanitize-db.ps1)
- This template ensures no data from the build machine's usage ships with the installer

**The original JavaScript, CSS, and source files comprising the application are the 
copyrighted property of the original vendor.** This project only distributes the build 
system required to modify and rebuild the application from a legally obtained licensed 
copy. No copyright is claimed on the original software.

## Build

```powershell
cd installer\source
powershell -ExecutionPolicy Bypass -File .\build.ps1
```

The script:

1. Runs `stage-payload.ps1` to build `..\payload` from the installed app.
2. Finds `ISCC.exe` (Inno Setup 6).
3. Compiles `MountainBaseCamp.iss`.
4. Prints the output path, size and SHA256.

If the app is installed elsewhere:

```powershell
.\stage-payload.ps1 -SourceInstall 'D:\Games\Mountain Base Camp'
.\build.ps1 -SkipStage
```

`build.ps1 -SkipStage` reuses an existing `..\payload` and only recompiles.

A build takes roughly 2–3 minutes; most of it is LZMA2 compression of the
~481 MB payload.

## Versioning

This build is labelled **1.9.9 (Fixed Build)** everywhere the version is
user-visible:

- installer file (`MountainBaseCamp-1.9.9-Fixed-Setup.exe`), version info and
  Add/Remove Programs entry
- shortcut folder, uninstall entry (`Mountain Base Camp 1.9.9 (Fixed Build)`)
- the in-app labels: the home footer (`VERSION ...`) and the settings card
  (`BASE CAMP v. ...`). The views are compiled into `BaseCamp.UI.exe` and print
  the assembly version, so `wwwroot/js/home.js` rewrites those two elements to
  `1.9.9 (Fixed Build)` after the page load.

Two things intentionally stay at 1.9.8:

- `Base Camp.exe` and `BaseCamp.UI.exe` report file version `1.9.8.0` because
  those binaries are vendor-signed; re-stamping the version resource would
  invalidate the Authenticode signature.
- `Settings.BaseCampVersion` in the database stays `1.9.8` to match the
  binaries, so the app's upgrade logic sees no version jump it does not know.

## Removed from the Settings screen

The vendor's online-service UI is hidden at runtime by the same
`wwwroot/js/home.js` block (the views are compiled, so there is no markup to
edit):

- the social/website icon row (`ul.socials`)
- the **Check for updates** button (`#app_checkforupdates`)
- the opt-in checkboxes *Send log data (anonymously)*, *Automatically check for
  updates* and *Participate in Beta Release Program* (`SendUserData`,
  `CheckForUpdates`, `checkforBetaVersion` rows; the hidden form fields stay so
  saving settings still works)
- the **Customer support** tile in the Support list

`#open-ex-links-support` exists twice (the home tab's "Need help?" promo card
and the Settings tile), so the Settings entry is matched through
`.list_info li` rather than by id.

## Layout

```
source/
  build.ps1                  one-command build
  stage-payload.ps1          assembles ..\payload (excludes user data)
  sanitize-db.ps1            builds the factory database template
  MountainBaseCamp.iss       Inno Setup script
  overrides/                 patched app files, copied over the payload
    service-refresh.cmd            boot-time service restart helper
    resources/app-update.yml       neutralized update config (localhost only)
    resources/bin/appsettings.json offline vendor endpoints
    resources/bin/wwwroot/js/      GenericAjax.js, EverestMini.js, home.js,
                                   everest.js, MacroPad.js
    resources/bin/wwwroot/css/     style.css
    tools/register-service-refresh.ps1  install-time task registration
  template/BaseCamp.db.template    factory database (no user data)
```

## What ships

- Electron shell (`Base Camp.exe`, `resources/app.asar`)
- `BaseCamp.UI.exe` and all managed/native DLLs
- Windows service `BaseCampService` + kernel driver `R0BaseCamp_Service`
- Web UI (`wwwroot`), assets, manuals, locales, x64/x86 SQLite interop
- The patched front-end files listed above

## What never ships

- `resources\bin\BaseCamp.db` user profiles/lighting customizations
  (replaced by `template/BaseCamp.db.template`)
- `Logs\*`, `resources\bin\Logs\*`, `Everest360_USB_DllLog.txt`
- `InstallationInfo.xml`, `Restart-BaseCamp.cmd`
- `UserMaster` / `VersionHistory` rows (PC name, CPU/GPU/RAM, BaseCamp ID)
- Live `app-update.yml` (replaced with a localhost-only version)
- Vendor update checks in the default settings (`CheckForUpdates=0`,
  `SendUserData=0`)

`stage-payload.ps1` verifies the overrides landed byte-for-byte and aborts if a
forbidden file appears in the payload.

## Regenerating the database template

`template/BaseCamp.db.template` is a factory-seeded database, not an empty
schema (an empty DB leaves the app with no profiles or lighting effects).
To recreate it:

1. Stop `Base Camp.exe`, `BaseCamp.UI.exe` and `BaseCampService`.
2. Move `resources\bin\BaseCamp.db` aside (keep a backup).
3. Start the service, then the app. A schema-only DB is recreated.
4. Open **EVEREST 60 → CUSTOMIZE** once. The app creates one "Default profile",
   232 key bindings and the 9 standard effects.
5. Close the app/service and run:

```powershell
.\sanitize-db.ps1 -InputDb 'C:\path\to\regenerated\BaseCamp.db'
```

6. Restore your original database and restart the app.

`sanitize-db.ps1` deletes `LogMaster`, `UserMaster` and `VersionHistory`,
disables update/telemetry flags, vacuums the file, and refuses to produce a
template that still contains telemetry or lacks factory defaults.

## Boot-time device detection

`BaseCampService` starts a few seconds after boot, before the keyboard's USB
stack is ready. Its device SDK then stays in a failed state for the rest of the
session and the app reports "no device connected" even though Windows shows the
keyboard as healthy. Stopping and starting only the service re-initializes the
SDK and detection returns.

To make that automatic, the installer:

- ships `service-refresh.cmd` in the install directory (stops the service, waits
  for it to stop, starts it again, and appends to `Logs\service-refresh.log`),
  and
- registers the scheduled task **Mountain Base Camp Service Refresh**: runs
  `cmd.exe /c ""<install>\service-refresh.cmd""` at startup as `SYSTEM`,
  highest privileges, 90-second delay, `IgnoreNew`, 5-minute limit.

A running app survives the service restart and picks detection back up, so the
refresh can fire whether or not the app has already been autostarted. Uninstall
deletes the task.

## Installer behavior

- Installs to `Program Files (x86)\Mountain Base Camp` (administrator required).
- Installs the staged payload files in place of the original MSI payload.
- Stops and deletes existing Base Camp processes/services before copying,
  then recreates:
  - `BaseCampService` — user-mode, `auto`, `LocalSystem`
  - `R0BaseCamp_Service` — kernel driver, `demand`
- Grants Users full control in the install directory (matches the original
  installer; required for the app to save lighting data).
- Registers the `Mountain Base Camp Service Refresh` SYSTEM startup task
  (see above) so keyboard detection survives a reboot.
- Start Menu folder + desktop shortcut + Add/Remove Programs entry.
- `BaseCamp.db` is installed only if missing (`onlyifdoesntexist`) and is
  preserved on uninstall, so reinstall/upgrade never clobbers user profiles.
- Uninstall stops/deletes services, deletes the boot refresh task, removes the
  startup Run value and logs, and leaves the user database in place.

## Notes

- The setup is unsigned, so Windows SmartScreen may warn on first run.
- The app includes a kernel driver (`BaseCamp.Service.sys`) used for hardware
  sensors; installing requires administrator rights and may need a reboot on
  some machines if the driver is in use.
- If staging fails with "a payload file may be locked", an antivirus scan or
  the running app is holding a file in `..\payload`. Close the app and rerun;
  unchanged files are skipped, so a rerun is safe.

## License

This project is licensed under the MIT License - see the LICENSE file for details.