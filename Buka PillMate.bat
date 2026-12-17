@echo off
setlocal
title PillMate - Server Lokal (kamera aktif)
cd /d "%~dp0"

echo.
echo  Membuka PillMate di browser...
echo  Jendela ini harus tetap terbuka selama memakai aplikasi.
echo.

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\serve-pillmate.ps1"

echo.
echo  Server sudah berhenti. Tekan tombol apa saja untuk menutup.
pause >nul
