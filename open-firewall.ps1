netsh advfirewall firewall add rule name="ToothCarePort8080" dir=in action=allow protocol=TCP localport=8080
Write-Host "Port 8080 has been successfully allowed in Windows Firewall!" -ForegroundColor Green
Start-Sleep -Seconds 2
