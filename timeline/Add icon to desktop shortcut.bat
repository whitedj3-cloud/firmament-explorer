@echo off
rem Puts a "Bible Timelines" shortcut on your desktop with the timeline icon.
rem If you already have one with that name, it is updated in place.
powershell -NoProfile -ExecutionPolicy Bypass -Command "$f='%~dp0'; $d=[Environment]::GetFolderPath('Desktop'); $w=New-Object -ComObject WScript.Shell; $s=$w.CreateShortcut((Join-Path $d 'Bible Timelines.lnk')); $s.TargetPath=$f+'index.html'; $s.WorkingDirectory=$f; $s.IconLocation=$f+'timeline.ico,0'; $s.Description='Open the Bible Timeline'; $s.Save()"
if errorlevel 1 (echo Something went wrong. The message above says what.) else (echo The "Bible Timelines" desktop shortcut now has its icon.)
echo If the old icon still shows, right-click the desktop and choose Refresh.
pause
