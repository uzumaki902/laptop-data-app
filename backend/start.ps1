<#
  start.ps1
  Prompts for MySQL password (secure input), sets it as an environment variable for this process,
  then starts the Node backend (server.js).

  Usage: Open PowerShell in this folder and run:
    .\start.ps1

  The script does not persist the password to disk; it sets it only for the running process.
#>

Write-Host "This will prompt you for your MySQL password. It will be used only for this server process."
$secure = Read-Host -Prompt "Enter MySQL password" -AsSecureString

# Convert secure string to plain text for the process only
$bstr = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
$plain = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($bstr)
[System.Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr) | Out-Null

if (-not $plain) {
  Write-Host "No password provided; aborting." -ForegroundColor Red
  exit 1
}

$env:MYSQL_PASSWORD = $plain
Write-Host "Starting server with provided password..."

# Offer to import CSV into the database before starting the server
$importChoice = Read-Host -Prompt "Do you want to import data/laptop_data_raw.csv into the database now? (y/N)"
if ($importChoice -match '^[Yy]') {
  Write-Host "Importing CSV into database..."
  # Run import script
  node import.js
  if ($LASTEXITCODE -ne 0) {
    Write-Host "Import failed (exit code $LASTEXITCODE). Aborting start." -ForegroundColor Red
    exit $LASTEXITCODE
  }
}

# Start Node server in this console so you can see logs
node server.js
