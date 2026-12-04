@echo off
title F1 23 Telemetry Collector Status
echo === Local Collector Status (http://127.0.0.1:20778/status) ===
powershell -NoProfile -Command "try { Invoke-RestMethod http://127.0.0.1:20778/status | ConvertTo-Json -Depth 4 } catch { Write-Host 'Collector offline (launch F1_23.exe to auto-start)' }"
echo.
echo === Recent Log ===
powershell -NoProfile -Command "if (Test-Path '%~dp0collector.log') { Get-Content '%~dp0collector.log' -Tail 25 }"
pause
