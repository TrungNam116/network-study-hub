@echo off
title NETWORK MASTER - Local Study Hub
echo =====================================================================
echo    NETWORK MASTER - NEN TANG ON TAP MANG MAY TINH DOANH NGHIEP
echo =====================================================================
echo Dang khoi dong may chu web cuc bo tai cong 8080...
echo Trinh duyet se tu dong mo trang web hoc tap sau 2 giay...
echo.

start "" "http://localhost:8080"
python -m http.server 8080 --directory "%~dp0"

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Khong tim thay Python de chay server, dang mo truc tiep index.html tren trinh duyet...
    start "" "%~dp0index.html"
)
pause
