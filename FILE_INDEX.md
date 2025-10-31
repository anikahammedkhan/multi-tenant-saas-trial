# 📁 Project File Index

Complete guide to all files in the Multi-Tenant SaaS Trial project.

---

## 📄 Documentation Files

| File | Purpose | Read This... |
|------|---------|--------------|
| `QUICKSTART.md` | **START HERE** - 5-minute setup guide | First! |
| `README.md` | Complete documentation with examples | Second |
| `ARCHITECTURE.md` | System design and flow diagrams | To understand how it works |
| `TROUBLESHOOTING.md` | Solutions to common problems | When something breaks |
| `FILE_INDEX.md` | This file - explains all files | For reference |

---

## 🚀 Setup Scripts

| File | Platform | Purpose |
|------|----------|---------|
| `setup.sh` | Linux/Mac | Automated setup script |
| `setup.bat` | Windows | Automated setup script |

**What they do:**
- Check Node.js installation
- Create directory structure
- Install all dependencies
- Prepare the project to run

---

## 🎛️ Mother Server Files

### Core Files

| File | Purpose |
|------|---------|
| `mother-server/server.js` | Main backend server code |
| `mother-server/package.json` | Dependencies and scripts |
| `mother-server/public/index.html` | Dashboard UI |

### Details

**`server.js` - Main Backend (Express Server)**
- Handles all API endpoints
- Manages SQLite database
- Creates and deletes tenants
- Provisions new tenant instances
- Spawns tenant processes

**`package.json` - Dependencies**
```json
{
  "express": "Web server framework",
  "better-sqlite3": "Database driver",
  "body-parser": "Parse JSON requests",
  "cors": "Enable cross-origin requests"
}
```

**`public/index.html` - Dashboard**
- Beautiful UI with form and list
- Add new tenants
- View all tenants
- Visit tenant sites
- Delete tenants
- Real-time updates

---

## 📝 Tenant Template Files

### Structure

```
tenant-template/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── node_modules/
└── frontend/
    └── index.html
```

### Files

**`backend/server.js` - Tenant API Template**
- Express server for each tenant
- Serves frontend static files
- Provides API endpoints:
  - `/api/hello` - Hello world
  - `/api/info` - Tenant info
  - `/health` - Health check
- Uses placeholders: `{{TENANT_NAME}}`, `{{SUBDOMAIN}}`, `{{PORT}}`

**`backend/package.json` - Tenant Dependencies**
```json
{
  "express": "Web server",
  "cors": "Enable CORS"
}
```

**`frontend/index.html` - Tenant Website Template**
- Beautiful Hello World page
- Shows tenant information
- "Test API" button
- Custom branding per tenant
- Responsive design
- Uses placeholders: `{{TENANT_NAME}}`, `{{SUBDOMAIN}}`

---

## 📂 Runtime Directories

These folders are created automatically:

### `tenants/`

**Purpose:** Stores all provisioned tenant instances

**Structure:** (after creating tenants)
```
tenants/
├── client1/
│   ├── backend/
│   │   ├── server.js         # Customized copy
│   │   └── node_modules/     # Express dependencies
│   └── frontend/
│       └── index.html        # Customized copy
├── tech/
└── shop/
```

**What happens:**
1. When you create a tenant, mother server copies `tenant-template/`
2. Replaces all `{{PLACEHOLDERS}}` with actual values
3. Starts the backend server
4. Tenant is now live!

### `data/`

**Purpose:** Stores SQLite database

**Files:**
- `mother.db` - Main database file
- `mother.db-journal` - SQLite journal (temporary)

**Database contents:**
```sql
-- Tenants table
id | name          | subdomain | port | status  | created_at
1  | Acme Corp     | acme      | 3001 | active  | 2024-01-15...
2  | Tech Company  | tech      | 3002 | active  | 2024-01-15...
```

---

## 🔧 Generated Files

These are created during setup:

### Node Modules

**`mother-server/node_modules/`**
- Express and dependencies (~10 MB)
- SQLite3 native bindings
- Body parser
- CORS

**`tenant-template/backend/node_modules/`**
- Express and dependencies
- CORS
- Copied to each tenant on creation

### Package Lock

**`package-lock.json`** (auto-generated)
- Lock file for exact dependency versions
- Ensures consistent installations
- Don't edit manually

---

## 🚫 Git Ignore

**`.gitignore`** - Files to exclude from version control

**Ignores:**
- `node_modules/` - Dependencies (too large)
- `data/*.db` - Database files (contain data)
- `tenants/*/` - Tenant instances (auto-generated)
- `*.log` - Log files
- OS files (`.DS_Store`, `Thumbs.db`)

---

## 📊 File Size Reference

| Item | Size | Count |
|------|------|-------|
| Documentation | ~50 KB | 5 files |
| Source Code | ~30 KB | 4 files |
| node_modules (mother) | ~10 MB | 1 folder |
| node_modules (tenant) | ~5 MB | 1 folder |
| Per tenant | ~5 MB | varies |
| Database | ~10 KB | 1 file |
| **Total (empty)** | **~15 MB** | |
| **Total (10 tenants)** | **~65 MB** | |

---

## 🔄 File Relationships

### Provisioning Flow

```
tenant-template/
├── backend/server.js
│   └── COPIED TO → tenants/acme/backend/server.js
│       └── CUSTOMIZED with tenant data
│       └── STARTED as Node.js process
│
└── frontend/index.html
    └── COPIED TO → tenants/acme/frontend/index.html
        └── CUSTOMIZED with tenant name
        └── SERVED by tenant backend
```

### Data Flow

```
User Input (Form)
    ↓
mother-server/public/index.html
    ↓ POST /api/tenants
mother-server/server.js
    ↓ INSERT INTO
data/mother.db
    ↓ provision()
tenants/{subdomain}/
    ↓ spawn()
Node.js Process (Tenant Backend)
```

---

## 📝 Important File Locations

### URLs to Access Files

| Item | URL |
|------|-----|
| Mother Dashboard | `http://localhost:3000` |
| Tenant 1 Site | `http://localhost:3001` |
| Tenant 1 API | `http://localhost:3001/api/hello` |
| Tenant N Site | `http://localhost:300N` |

### Paths on Disk

| Item | Path |
|------|------|
| Project root | `./saas-trial/` |
| Mother code | `./mother-server/server.js` |
| Dashboard | `./mother-server/public/index.html` |
| Template | `./tenant-template/` |
| Tenants | `./tenants/` |
| Database | `./data/mother.db` |

---

## 🎨 Customization Guide

### To Customize Dashboard:

Edit: `mother-server/public/index.html`
- Change colors in `<style>` section
- Modify HTML structure
- Update JavaScript functions

### To Customize Tenant Template:

Edit: `tenant-template/frontend/index.html`
- This affects all NEW tenants
- Existing tenants won't change
- Use `{{TENANT_NAME}}` for dynamic content

Edit: `tenant-template/backend/server.js`
- Add more API endpoints
- Change response format
- Add middleware

### To Add Features:

Edit: `mother-server/server.js`
- Add new API endpoints
- Add database fields
- Add validation logic

---

## 🔍 Quick File Finder

**Need to find:**

| What | File |
|------|------|
| Mother server code | `mother-server/server.js` |
| Dashboard UI | `mother-server/public/index.html` |
| Tenant backend | `tenant-template/backend/server.js` |
| Tenant frontend | `tenant-template/frontend/index.html` |
| Database schema | `mother-server/server.js` (line ~20) |
| Provisioning logic | `mother-server/server.js` (line ~100) |
| API endpoints | `mother-server/server.js` (line ~30-80) |

---

## ✅ File Checklist

Before running, make sure you have:

- [ ] `setup.sh` or `setup.bat`
- [ ] `mother-server/server.js`
- [ ] `mother-server/package.json`
- [ ] `mother-server/public/index.html`
- [ ] `tenant-template/backend/server.js`
- [ ] `tenant-template/backend/package.json`
- [ ] `tenant-template/frontend/index.html`
- [ ] Documentation files (optional but helpful)

After setup, you should have:

- [ ] `mother-server/node_modules/`
- [ ] `tenant-template/backend/node_modules/`
- [ ] `tenants/` (empty initially)
- [ ] `data/` (empty initially)

---

## 📚 Reading Order

**For beginners:**
1. `QUICKSTART.md` - Get it running fast
2. `README.md` - Learn how to use it
3. `ARCHITECTURE.md` - Understand the design
4. `TROUBLESHOOTING.md` - When needed

**For developers:**
1. `ARCHITECTURE.md` - Understand the system
2. `mother-server/server.js` - Read the code
3. `tenant-template/` - See the templates
4. `README.md` - Usage examples

**For designers:**
1. `mother-server/public/index.html` - Dashboard UI
2. `tenant-template/frontend/index.html` - Tenant UI
3. Customize and create new templates

---

## 🎯 Key Files Summary

**Most Important:**
1. `mother-server/server.js` - 90% of the logic
2. `mother-server/public/index.html` - User interface
3. `tenant-template/backend/server.js` - Tenant backend
4. `tenant-template/frontend/index.html` - Tenant frontend

**Configuration:**
5. `mother-server/package.json` - Dependencies
6. `tenant-template/backend/package.json` - Tenant dependencies

**Documentation:**
7. `QUICKSTART.md` - Fast start
8. `README.md` - Complete guide
9. `ARCHITECTURE.md` - System design
10. `TROUBLESHOOTING.md` - Problem solving

---

Need help finding something? Use your editor's search feature (Ctrl/Cmd + F)!

---

Happy coding! 🚀
