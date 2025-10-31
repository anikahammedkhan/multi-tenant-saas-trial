# ⚡ Quick Start Guide - 5 Minutes

## Prerequisites

✅ **Node.js 18+** must be installed

Check: `node --version`

If not installed → Download from https://nodejs.org/

---

## Step 1: Extract Files

Extract the `saas-trial` folder to your desktop or anywhere you like.

---

## Step 2: Run Setup

Open terminal/command prompt in the `saas-trial` folder:

### 🐧 Linux / 🍎 Mac:

```bash
chmod +x setup.sh
./setup.sh
```

### 🪟 Windows:

```cmd
setup.bat
```

**Wait for installation to complete (~1-2 minutes)**

---

## Step 3: Start Mother Server

```bash
cd mother-server
npm start
```

You should see:
```
🚀 Mother Server running at http://localhost:3000
```

---

## Step 4: Open Dashboard

Open your browser and go to:

```
http://localhost:3000
```

---

## Step 5: Create Your First Tenant

1. Fill in the form:
   - **Tenant Name**: `My First Client`
   - **Subdomain**: `client1`

2. Click **"Create Tenant"**

3. Wait 2-3 seconds

4. Click **"Visit Site"** next to your tenant

5. 🎉 **You should see the Hello World page!**

---

## Testing the API

Click the **"Test API"** button on the tenant page, or visit:

```
http://localhost:3001/api/hello
```

You should see JSON response:
```json
{
  "message": "Hello from My First Client!",
  "subdomain": "client1",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

## Create More Tenants

Try creating multiple tenants:

1. **Tenant 2**
   - Name: `Tech Company`
   - Subdomain: `tech`
   - Will run on: http://localhost:3002

2. **Tenant 3**
   - Name: `E-Commerce`
   - Subdomain: `shop`
   - Will run on: http://localhost:3003

Each tenant is completely isolated!

---

## What You Just Built

✅ **Mother Server** - Control panel for managing tenants  
✅ **Auto-Provisioning** - Creates frontend + backend automatically  
✅ **Multi-Tenancy** - Multiple isolated instances  
✅ **REST API** - Each tenant has its own API  
✅ **Database** - SQLite stores tenant metadata  

---

## Common Commands

**Start mother server:**
```bash
cd mother-server
npm start
```

**Stop server:** Press `Ctrl + C` in terminal

**Reset everything:**
```bash
# Delete these folders:
rm -rf tenants/*
rm -rf data/mother.db
```

---

## Troubleshooting

**Port 3000 already in use?**
```bash
# Kill process on port 3000:
# Mac/Linux:
lsof -ti:3000 | xargs kill -9

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Module not found?**
```bash
# Re-install dependencies:
cd mother-server
npm install
```

---

## Next Steps

🎓 Read the full `README.md` for detailed documentation

🏗️ See `Multi-Tenant-SaaS-Complete-Plan.md` for production version

🚀 Build your own multi-tenant empire!

---

**Need Help?** Check the terminal output for error messages.

**Having Fun?** Try customizing the tenant template files!

---

Enjoy! 🎉
