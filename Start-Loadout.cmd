@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is required. You can also serve this folder with Python: py -m http.server 8773
  pause
  exit /b 1
)
if not exist "assets\inh3nu-material-preview.glb" (
  python prepare-avatar.py
  if errorlevel 1 (
    echo Could not prepare INH3NU. See README.md for the model path.
    pause
    exit /b 1
  )
)
where python >nul 2>nul
if not errorlevel 1 python prepare-motions.py
if not exist "assets\eno3d-assembled.glb" if exist "C:\Models\Eno3D_export\Eno3D_assembled_webp.glb" (
  copy /Y "C:\Models\Eno3D_export\Eno3D_assembled_webp.glb" "assets\eno3d-assembled.glb" >nul
)
echo Opening EndfieldHUD Loadout. Press Ctrl+C to stop the server.
node server.js --open %1
pause
