# 🚀 Multi-Tenant SaaS - Local Trial

This is a simplified local trial version of the multi-tenant SaaS platform. You can run this on your desktop to see how the system works!

## ✨ What It Does

1. **Mother Server** - Control panel at `http://localhost:3000`
2. **Add Tenants** - Simple form to create new clients
3. **Auto-Provisioning** - Automatically creates frontend + backend for each tenant
4. **Individual Access** - Each tenant runs on their own port
5. **Management** - View, access, and delete tenants

## 📋 Prerequisites

You need **Node.js 18+** installed on your computer.

**Check if you have Node.js:**
```bash
node --version
```

**If you don't have Node.js, download it from:**
https://nodejs.org/ (Download the LTS version)

## 🚀 Quick Start (3 Steps)

### Step 1: Setup

Open your terminal and navigate to the `saas-trial` folder, then run:

```bash
# For Linux/Mac:
chmod +x setup.sh
./setup.sh

# For Windows (use Git Bash or WSL):
bash setup.sh
```

This will:
- Create all necessary folders
- Install dependencies for mother server
- Install dependencies for tenant template
- Setup the database

**Time:** ~2 minutes

### Step 2: Start Mother Server

```bash
cd mother-server
npm start
```

You should see:
```
🚀 Mother Server running at http://localhost:3000
📊 Dashboard: http://localhost:3000
📝 API: http://localhost:3000/api/tenants
```

### Step 3: Open Dashboard

Open your browser and go to:
```
http://localhost:3000
```

🎉 **You're ready to go!**

## 🎯 How to Use

### Adding a Tenant

1. Go to `http://localhost:3000`
2. Fill in the form:
   - **Tenant Name**: e.g., "Acme Corporation"
   - **Subdomain**: e.g., "acme" (lowercase only)
3. Click **"Create Tenant"**
4. Wait 2-3 seconds for provisioning
5. Click **"Visit Site"** to see the tenant's website

### What Gets Created

When you create a tenant named "Acme" with subdomain "acme":

1. **Backend** - Express server on port 3001
   - API: `http://localhost:3001/api/hello`
   - Info: `http://localhost:3001/api/info`

2. **Frontend** - HTML page served at `http://localhost:3001`
   - Custom branded for "Acme Corporation"
   - Shows tenant info
   - Has a "Test API" button

3. **Files** - Created in `tenants/acme/` folder:
   ```
   tenants/acme/
   ├── backend/
   │   ├── server.js
   │   └── node_modules/
   └── frontend/
       └── index.html
   ```

### Viewing Tenants

The dashboard shows:
- **Total Tenants** - Count of all tenants
- **Active** - Running tenants
- **Provisioning** - Tenants being created
- **Tenant List** - All tenants with:
  - Name and status
  - Links to visit site and API
  - Delete button

### Testing the API

Each tenant has these endpoints:

1. **Hello Endpoint**
   ```
   GET http://localhost:{PORT}/api/hello
   ```
   Returns:
   ```json
   {
     "message": "Hello from Acme Corporation!",
     "subdomain": "acme",
     "timestamp": "2024-01-15T10:30:00.000Z",
     "info": "This is a simple API endpoint for Acme Corporation"
   }
   ```

2. **Info Endpoint**
   ```
   GET http://localhost:{PORT}/api/info
   ```
   Returns:
   ```json
   {
     "tenantName": "Acme Corporation",
     "subdomain": "acme",
     "port": 3001,
     "status": "active",
     "version": "1.0.0"
   }
   ```

### Deleting a Tenant

1. Click the **"Delete"** button next to a tenant
2. Confirm deletion
3. The tenant's files and database entry are removed

## 📁 Project Structure

```
saas-trial/
├── mother-server/           # Control panel
│   ├── server.js           # Backend API
│   ├── public/
│   │   └── index.html      # Dashboard UI
│   ├── package.json
│   └── node_modules/
│
├── tenant-template/         # Template for new tenants
│   ├── backend/
│   │   ├── server.js       # Tenant API
│   │   ├── package.json
│   │   └── node_modules/
│   └── frontend/
│       └── index.html      # Tenant website
│
├── tenants/                # Created tenant instances
│   ├── acme/              # Example tenant
│   ├── client2/
│   └── ...
│
├── data/
│   └── mother.db          # SQLite database
│
└── setup.sh               # Setup script
```

## 🔧 How It Works

### Architecture Flow

```
1. User submits form on Mother Server
           ↓
2. Mother Server validates input
           ↓
3. Creates tenant record in database
           ↓
4. Copies tenant-template to tenants/{subdomain}
           ↓
5. Customizes files (replaces {{TENANT_NAME}}, etc.)
           ↓
6. Starts tenant backend process
           ↓
7. Updates tenant status to "active"
           ↓
8. User can access tenant site
```

### Key Technologies

- **Mother Server**: Express + SQLite
- **Tenant Backend**: Express (copied from template)
- **Tenant Frontend**: Static HTML (served by Express)
- **Database**: SQLite (simple, no setup needed)
- **Process Management**: Node.js child_process

## 🧪 Testing Scenarios

### Scenario 1: Create Multiple Tenants

```bash
# Create 3 tenants:
1. Name: "Tech Startup", Subdomain: "techstartup"
2. Name: "E-Commerce Store", Subdomain: "ecom"
3. Name: "Consulting Firm", Subdomain: "consulting"

# Access them:
http://localhost:3001 (techstartup)
http://localhost:3002 (ecom)
http://localhost:3003 (consulting)
```

### Scenario 2: Test Isolation

```bash
# Each tenant is completely isolated:
- Separate processes
- Separate ports
- Separate files
- No data shared between tenants
```

### Scenario 3: API Testing

```bash
# Use curl or browser:
curl http://localhost:3001/api/hello
curl http://localhost:3001/api/info

# Or use the "Test API" button on each tenant's site
```

## 🐛 Troubleshooting

### Port Already in Use

**Problem:** "Error: listen EADDRINUSE: address already in use"

**Solution:**
```bash
# Kill process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:3000 | xargs kill -9
```

### Tenant Not Starting

**Problem:** Tenant status stuck on "provisioning"

**Solution:**
1. Check terminal for errors
2. Try deleting and recreating the tenant
3. Make sure port is not already in use

### Cannot Access Tenant Site

**Problem:** "This site can't be reached"

**Solution:**
1. Check if tenant status is "active"
2. Verify the port number
3. Try `http://localhost:{PORT}` directly

### Database Locked

**Problem:** "Database is locked"

**Solution:**
1. Close all connections
2. Restart the mother server
3. Delete `data/mother.db` and restart (will lose data)

## 🎓 Learning Points

This trial demonstrates:

1. **Multi-Tenancy** - Multiple isolated instances
2. **Auto-Provisioning** - Automatic tenant creation
3. **Template System** - Copy and customize templates
4. **Process Management** - Running multiple services
5. **Database Design** - Tenant metadata storage
6. **API Design** - RESTful endpoints
7. **Frontend/Backend Separation** - Clear architecture

## 📈 Next Steps

After testing this trial, the production version adds:

- **Docker containers** - Better isolation
- **PostgreSQL** - Production database
- **Domain routing** - Real subdomains (client1.yoursaas.com)
- **Load balancing** - Handle thousands of tenants
- **Security** - Authentication, encryption, SSL
- **Monitoring** - Prometheus + Grafana
- **Backups** - Automated daily backups
- **Custom themes** - Per-tenant branding
- **Plugin system** - Extend functionality
- **Billing** - Stripe integration

## 🎉 Success Indicators

You'll know it's working when:

1. ✅ Mother server loads at http://localhost:3000
2. ✅ You can create a tenant
3. ✅ Tenant status changes to "active"
4. ✅ You can visit the tenant site
5. ✅ API endpoints return data
6. ✅ You can create multiple tenants
7. ✅ Each tenant is isolated

## 🆘 Need Help?

**Common Issues:**

1. **"Cannot find module"** → Run `npm install` in that folder
2. **"Port in use"** → Change port or kill the process
3. **"Permission denied"** → Run with sudo or admin rights
4. **"Database locked"** → Restart the server

**Still stuck?** Check the terminal output for detailed error messages.

## 🚀 Ready for Production?

Once this trial works perfectly, refer back to the main `Multi-Tenant-SaaS-Complete-Plan.md` document for the full production implementation with:

- Scalable infrastructure
- Enterprise security
- Advanced features
- Production deployment

## 📝 Notes

- This is a **simplified trial version**
- Not suitable for production use
- Demonstrates core concepts only
- Run on localhost only (no public access)
- Single server architecture
- No authentication/security
- Manual port management

Enjoy testing your multi-tenant SaaS platform! 🎉
