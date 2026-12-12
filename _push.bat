@echo off
cd /d "%~dp0"
echo === Langkah 3: Commit dan Push ke Repo Baru ===
git add .
git commit -m "Upload portofolio pribadi"
git branch -M main
git remote add tb https://github.com/fariz123133/fariz123133.github.io.git
echo.
echo Jika muncul jendela Git Credential Manager, klik Sign in with your browser lalu Authorize.
echo.
git push -u tb main
echo.
echo === SELESAI. Jendela ini sengaja dibiarkan terbuka sebagai bukti. ===
