
$projectPath = (Get-Location).Path
$port = 5173

# Find existing Vite processes belonging to this project
$viteProcesses = Get-CimInstance Win32_Process |
    Where-Object {
        $_.Name -eq "node.exe" -and
        $_.CommandLine -like "*$projectPath*vite*"
    }

if ($viteProcesses) {
    Write-Host "QuickBite Vite server is already running." -ForegroundColor Yellow
    Write-Host "Opening http://localhost:$port/"
    Start-Process "http://localhost:$port/"
    exit
}

# Start Vite normally
npm run dev

$projectPath = (Get-Location).Path
$port = 5173

# Find existing Vite processes belonging to this project
$viteProcesses = Get-CimInstance Win32_Process |
    Where-Object {
        $_.Name -eq "node.exe" -and
        $_.CommandLine -like "*$projectPath*vite*"
    }

if ($viteProcesses) {
    Write-Host "QuickBite Vite server is already running." -ForegroundColor Yellow
    Write-Host "Opening http://localhost:$port/"
    Start-Process "http://localhost:$port/"
    exit
}

# Start Vite normally
npm run dev

