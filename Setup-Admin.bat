@echo off
cd /d "%~dp0"
if exist .env.local (
 echo .env.local already exists. Set ADMIN_EMAIL and ADMIN_PASSWORD manually.
 pause
 exit /b 1
)
node -e "const c=require('node:crypto');const pw=c.randomBytes(18).toString('hex');const email='owner@techhaven.test';require('node:fs').writeFileSync('.env.local','ADMIN_EMAIL='+email+'\nADMIN_PASSWORD='+pw+'\nAUTH_SECRET='+c.randomBytes(32).toString('hex')+'\n',{flag:'wx'});console.log('Local demo only. Keep these private.\nEmail: '+email+'\nPassword: '+pw+'\nRestart Start.bat and open Management in the footer.');"
pause
