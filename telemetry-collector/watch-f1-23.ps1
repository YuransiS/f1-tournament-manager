$ErrorActionPreference = 'SilentlyContinue'

$mutexName = 'Global\F1_23_Telemetry_Watcher_Mutex'
$createdNew = $false
$mutex = New-Object System.Threading.Mutex($true, $mutexName, [ref]$createdNew)
if (-not $createdNew) {
  exit 0
}

$collectorDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$collectorScript = Join-Path $collectorDir 'index.mjs'
$nodeExe = (Get-Command node.exe).Source
if (-not $nodeExe) {
  $nodeExe = 'C:\Program Files\nodejs\node.exe'
}

$collectorProc = $null

while ($true) {
  $f1 = Get-Process -Name 'F1_23' -ErrorAction SilentlyContinue

  $isCollectorAlive = $false
  if ($collectorProc -and -not $collectorProc.HasExited) {
    $isCollectorAlive = $true
  } else {
    try {
      $status = Invoke-RestMethod -Uri 'http://127.0.0.1:20778/status' -TimeoutSec 1
      if ($status.running) { $isCollectorAlive = $true }
    } catch {}
  }

  if ($f1) {
    if (-not $isCollectorAlive) {
      $collectorProc = Start-Process -FilePath $nodeExe -ArgumentList "`"$collectorScript`"" -WorkingDirectory $collectorDir -WindowStyle Hidden -PassThru
    }
  } else {
    if ($isCollectorAlive) {
      try {
        Invoke-RestMethod -Uri 'http://127.0.0.1:20778/shutdown' -Method Post -TimeoutSec 3 | Out-Null
      } catch {
        if ($collectorProc -and -not $collectorProc.HasExited) {
          Stop-Process -Id $collectorProc.Id -Force -ErrorAction SilentlyContinue
        }
      }
      $collectorProc = $null
    }
  }

  Start-Sleep -Seconds 5
}
