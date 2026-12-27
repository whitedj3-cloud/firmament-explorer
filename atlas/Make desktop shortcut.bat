@echo off
rem Puts a "Bible Atlas" shortcut on your desktop with its icon.
rem If you already have one with that name, it is updated in place.
powershell -NoProfile -ExecutionPolicy Bypass -Command "$f='%~dp0'; $d=[Environment]::GetFolderPath('Desktop'); $w=New-Object -ComObject WScript.Shell; $s=$w.CreateShortcut((Join-Path $d 'Bible Atlas.lnk')); $s.TargetPath=$f+'index.html'; $s.WorkingDirectory=$f; $s.IconLocation=$f+'atlas.ico,0'; $s.Description='Open the Bible Atlas'; $s.Save()"
if errorlevel 1 (echo Something went wrong. The message above says what.) else (echo The "Bible Atlas" shortcut is on your desktop.)
pause
