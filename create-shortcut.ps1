# PowerShell script to create a desktop shortcut for PomoDojo

$DesktopPath = [Environment]::GetFolderPath("Desktop")
$SourceExe = "$PSScriptRoot\dist\win-unpacked\PomoDojo.exe"
$ShortcutPath = "$DesktopPath\PomoDojo.lnk"

# Check if the executable exists
if (Test-Path $SourceExe) {
    $WScriptShell = New-Object -ComObject WScript.Shell
    $Shortcut = $WScriptShell.CreateShortcut($ShortcutPath)
    $Shortcut.TargetPath = $SourceExe
    $Shortcut.WorkingDirectory = Split-Path $SourceExe
    $Shortcut.Description = "PomoDojo - Minimal Pomodoro Timer"
    $Shortcut.Save()
    
    Write-Host "✓ Desktop shortcut created successfully!" -ForegroundColor Green
    Write-Host "Location: $ShortcutPath" -ForegroundColor Cyan
} else {
    Write-Host "✗ Error: PomoDojo.exe not found at: $SourceExe" -ForegroundColor Red
    Write-Host "Please run 'npm run build:win' first to build the application." -ForegroundColor Yellow
}
