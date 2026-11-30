@echo off
title Allow Mobile Access - Tooth Care Dental
echo ================================================================
echo Setting up Windows Firewall so your Mobile Phone can access the site...
echo ================================================================
powershell -Command "Start-Process powershell -Verb RunAs -ArgumentList '-ExecutionPolicy Bypass -File \"%~dp0open-firewall.ps1\"'"
echo.
echo If a Windows popup appeared asking "Do you want to allow this app",
echo please click YES.
echo.
pause
