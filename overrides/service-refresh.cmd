@echo off
setlocal
rem Restarts BaseCampService once per boot. The service starts before the USB
rem stack is ready and its device SDK then stays in a failed state, so the app
rem reports "no device connected" until the service is restarted.
set "LOG=C:\Program Files (x86)\Mountain Base Camp\Logs\service-refresh.log"
echo [%date% %time%] refresh start>>"%LOG%"

sc query BaseCampService | findstr /C:"RUNNING" >nul 2>&1
if errorlevel 1 (
  echo [%date% %time%] service not running - starting>>"%LOG%"
  sc start BaseCampService >nul 2>&1
  goto end
)

sc stop BaseCampService >nul 2>&1
set /a tries=0
:waitloop
timeout /t 2 /nobreak >nul
sc query BaseCampService | findstr /C:"STOPPED" >nul 2>&1
if not errorlevel 1 goto restart
set /a tries+=1
if %tries% lss 15 goto waitloop

:restart
sc start BaseCampService >nul 2>&1
echo [%date% %time%] service restarted>>"%LOG%"

:end
echo [%date% %time%] refresh done>>"%LOG%"
endlocal
