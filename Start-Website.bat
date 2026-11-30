@echo off
title Tooth Care Dental & Implants - Multi-Device Server
cls
echo ================================================================
echo      TOOTH CARE DENTAL & IMPLANTS - LOCAL WEB SERVER
echo ================================================================
echo.
echo [1] LAPTOP LINK: Opening http://127.0.0.1:8080 in your browser...
echo.
echo [2] MOBILE PHONE LINK (Same Wi-Fi):
echo     http://192.168.100.63:8080
echo.
echo [3] MOBILE PHONE LINK (Cloudflare / Anywhere 4G/5G):
echo     Check the 2nd window opened by Cloudflare!
echo.
echo ================================================================
start http://127.0.0.1:8080
if exist "%~dp0cloudflared.exe" (
    start "Tooth Care - Cloudflare Mobile Tunnel" "%~dp0cloudflared.exe" tunnel --url http://127.0.0.1:8080 --http-host-header localhost
)
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1" -Port 8080
pause
