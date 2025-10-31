# 🔧 Troubleshooting Guide

## Common Issues and Solutions

### 1. Setup Issues

#### ❌ "Node.js is not installed"

**Problem:** Node.js not found in PATH

**Solution:**
```bash
# Download and install Node.js from:
https://nodejs.org/

# After installation, verify:
node --version
npm --version

# If still not working, restart your terminal
```

#### ❌ "npm: command not found"

**Problem:** npm not in PATH

**Solution:**
```bash
# npm comes with Node.js
# Re-install Node.js from nodejs.org
# Make sure to check "Add to PATH" during installation
```

#### ❌ "Permission denied" (Linux/Mac)

**Problem:** No execute permission on setup.sh

**Solution:**
```bash
chmod +x setup.sh
./setup.sh
```

#### ❌ "Cannot find module 'express'"

**Problem:** Dependencies not installed

**Solution:**
```bash
# Re-run setup
./setup.sh

# Or manually install:
cd mother-server
npm install

cd ../tenant-template/backend
npm install
```

---

### 2. Mother Server Issues

#### ❌ "Error: listen EADDRINUSE: address already in use :::3000"

**Problem:** Port 3000 is already being used by another application

**Solution A - Kill the process:**
```bash
# Mac/Linux:
lsof -ti:3000 | xargs kill -9

# Windows (CMD):
netstat -ano | findstr :3000
# Find the PID, then:
taskkill /PID <PID> /F

# Windows (PowerShell):
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process
```

**Solution B - Change the port:**
```javascript
// In mother-server/server.js, change:
const PORT = 3000;
// to:
const PORT = 3100; // or any free port
```

#### ❌ "Cannot access dashboard"

**Problem:** Server not running or wrong URL

**Solution:**
```bash
# 1. Make sure server is running:
cd mother-server
npm start

# 2. Check terminal output for the correct URL
# Should see: "Mother Server running at http://localhost:3000"

# 3. Use exact URL from terminal
# Common mistakes:
# ❌ https://localhost:3000 (should be http)
# ❌ localhost:3000 (missing http://)
# ✅ http://localhost:3000
```

#### ❌ "Database is locked"

**Problem:** Multiple processes trying to access SQLite database

**Solution:**
```bash
# 1. Stop all Node.js processes
# Mac/Linux:
killall node

# Windows:
taskkill /IM node.exe /F

# 2. Delete and recreate database
rm data/mother.db

# 3. Restart server
cd mother-server
npm start
```

---

### 3. Tenant Creation Issues

#### ❌ "Subdomain already exists"

**Problem:** Trying to create tenant with duplicate subdomain

**Solution:**
```bash
# Use a different subdomain name
# Each tenant needs a unique subdomain

# Example:
# ❌ "acme" (if already exists)
# ✅ "acme2" or "acme-corp"
```

#### ❌ Tenant stuck on "provisioning"

**Problem:** Provisioning failed but status not updated

**Solution:**
```bash
# 1. Check terminal for error messages

# 2. Delete the tenant
# Click "Delete" button in dashboard

# 3. Check if tenant folder was created:
ls tenants/
# Delete manually if needed:
rm -rf tenants/<subdomain>

# 4. Try creating again with different name
```

#### ❌ "Invalid subdomain format"

**Problem:** Subdomain contains invalid characters

**Solution:**
```bash
# Subdomain rules:
# ✅ lowercase letters: a-z
# ✅ numbers: 0-9
# ✅ hyphens: -
# ❌ uppercase: A-Z
# ❌ spaces
# ❌ special characters: @#$%

# Valid examples:
acme
tech-company
client123
my-store-2024

# Invalid examples:
Acme (uppercase)
tech company (space)
client@home (special char)
```

---

### 4. Tenant Access Issues

#### ❌ "This site can't be reached"

**Problem:** Tenant backend not running or wrong port

**Solution:**
```bash
# 1. Check tenant status in dashboard
# Should be "active", not "provisioning"

# 2. Verify the port number
# Look at the tenant list for correct port

# 3. Try accessing directly:
http://localhost:3001  # Replace with correct port

# 4. Check if tenant process is running:
# Mac/Linux:
ps aux | grep node

# Windows:
tasklist | findstr node.exe

# 5. Restart tenant:
# Delete and recreate the tenant
```

#### ❌ "Cannot GET /api/hello"

**Problem:** API endpoint not found

**Solution:**
```bash
# 1. Make sure you're accessing the tenant port, not mother server
# ❌ http://localhost:3000/api/hello (mother server)
# ✅ http://localhost:3001/api/hello (tenant)

# 2. Check exact URL:
http://localhost:{PORT}/api/hello
# where {PORT} is from the tenant list

# 3. Verify tenant backend is running
# Check terminal output
```

---

### 5. System Issues

#### ❌ "Too many tenants, system slow"

**Problem:** Running too many tenant processes

**Solution:**
```bash
# This is a trial on single machine
# Recommended limit: 10-20 tenants

# To free up resources:
# 1. Delete unused tenants
# 2. Restart mother server
# 3. Only create tenants you need for testing

# For production: Use Docker containers
```

#### ❌ "Out of memory"

**Problem:** Not enough RAM for all processes

**Solution:**
```bash
# Each tenant uses ~50-100MB RAM
# Calculate: Tenants × 100MB + 200MB (mother server)

# If you have 8GB RAM:
# Safe limit: ~50 tenants

# To fix:
# 1. Delete some tenants
# 2. Restart your computer
# 3. Close other applications
```

#### ❌ Cannot write to disk

**Problem:** Disk full or permission issues

**Solution:**
```bash
# Check disk space:
df -h  # Mac/Linux

# Free up space:
# Delete old tenants:
rm -rf tenants/old-tenant-name

# Check permissions:
ls -la  # Mac/Linux

# Fix permissions:
chmod -R 755 saas-trial/  # Mac/Linux
```

---

### 6. Dashboard Issues

#### ❌ Tenant list not updating

**Problem:** Frontend cache or connection issue

**Solution:**
```bash
# 1. Refresh browser (Cmd/Ctrl + R)
# 2. Hard refresh (Cmd/Ctrl + Shift + R)
# 3. Clear browser cache
# 4. Close and reopen browser
# 5. Check browser console for errors (F12)
```

#### ❌ Form not submitting

**Problem:** JavaScript error or validation issue

**Solution:**
```bash
# 1. Open browser console (F12)
# 2. Look for error messages
# 3. Check network tab for failed requests
# 4. Verify form inputs are valid
# 5. Try different browser
```

#### ❌ "Visit Site" link not working

**Problem:** Tenant not fully started

**Solution:**
```bash
# Wait 5-10 seconds after creation
# Refresh dashboard
# Check tenant status is "active"
# Try URL manually: http://localhost:{PORT}
```

---

### 7. Development Issues

#### ❌ Changes not reflecting

**Problem:** Need to restart server after code changes

**Solution:**
```bash
# 1. Stop server (Ctrl + C)
# 2. Start server again
npm start

# For development, use nodemon:
npm install -g nodemon
nodemon server.js
```

#### ❌ "SyntaxError: Unexpected token"

**Problem:** JavaScript syntax error in code

**Solution:**
```bash
# Check the line number in error message
# Common issues:
# - Missing comma
# - Missing semicolon  
# - Mismatched brackets
# - Typo in variable name

# Use an IDE with syntax highlighting
```

---

## Quick Diagnostic Commands

### Check if ports are in use:

**Mac/Linux:**
```bash
# Check specific port:
lsof -i :3000

# Check all Node processes:
ps aux | grep node

# Kill all Node processes:
killall node
```

**Windows:**
```cmd
REM Check specific port:
netstat -ano | findstr :3000

REM Check all Node processes:
tasklist | findstr node.exe

REM Kill all Node processes:
taskkill /IM node.exe /F
```

### Check system resources:

**Mac:**
```bash
# CPU and memory:
top

# Disk space:
df -h
```

**Linux:**
```bash
# CPU and memory:
htop

# Disk space:
df -h
```

**Windows:**
```cmd
REM Task Manager: Ctrl + Shift + Esc
```

### Verify installation:

```bash
# Node.js version:
node --version

# npm version:
npm --version

# Check if Express is installed:
cd mother-server
npm list express

# Check project structure:
ls -R  # Mac/Linux
dir /s  # Windows
```

---

## Clean Slate - Start Fresh

If everything is broken, start from scratch:

```bash
# 1. Stop all Node processes
killall node  # Mac/Linux
taskkill /IM node.exe /F  # Windows

# 2. Delete generated data
rm -rf tenants/*
rm -rf data/mother.db
rm -rf mother-server/node_modules
rm -rf tenant-template/backend/node_modules

# 3. Re-run setup
./setup.sh  # Mac/Linux
setup.bat  # Windows

# 4. Start fresh
cd mother-server
npm start
```

---

## Still Having Issues?

### Steps to get help:

1. **Check terminal output** - Error messages are usually helpful
2. **Check browser console** (F12) - JavaScript errors show here
3. **Try the examples** - Make sure you're following the quick start exactly
4. **Read the README** - Detailed information available
5. **Check ARCHITECTURE.md** - Understand how it works

### Provide this info when asking for help:

```bash
# Your system info:
node --version
npm --version
# Operating System: (Windows/Mac/Linux)

# The exact error message from terminal

# What you were trying to do

# What you expected to happen
```

---

## Preventive Tips

✅ **Always check terminal output** - Errors show here first  
✅ **Use valid subdomains** - Only lowercase, numbers, hyphens  
✅ **Don't create too many tenants** - Limit to 10-20 for testing  
✅ **Wait for provisioning** - Give it 3-5 seconds  
✅ **Use correct ports** - Check tenant list for port numbers  
✅ **Refresh dashboard** - Updates every 5 seconds automatically  
✅ **Close unused apps** - Free up RAM and CPU  

---

Happy debugging! 🐛🔨
