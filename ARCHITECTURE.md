# 🏗️ Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                                                               │
│                    USER'S BROWSER                             │
│                                                               │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTP Requests
                            │
        ┌───────────────────┴───────────────────┐
        │                                       │
        │                                       │
        ▼                                       ▼
┌───────────────────┐                  ┌───────────────────┐
│                   │                  │                   │
│  MOTHER SERVER    │                  │  TENANT SITES     │
│  (Port 3000)      │                  │  (Ports 3001+)    │
│                   │                  │                   │
│  - Dashboard UI   │                  │  - Frontend HTML  │
│  - Tenant API     │                  │  - Backend API    │
│  - Provisioning   │                  │  - Isolated       │
│                   │                  │                   │
└─────────┬─────────┘                  └─────────┬─────────┘
          │                                      │
          │                                      │
          │ Creates & Manages                    │ Runs
          │                                      │
          ▼                                      ▼
┌─────────────────────┐              ┌─────────────────────┐
│                     │              │                     │
│  SQLite Database    │              │  Tenant Files       │
│  (mother.db)        │              │  (tenants/)         │
│                     │              │                     │
│  - Tenant metadata  │              │  - Frontend code    │
│  - Status tracking  │              │  - Backend code     │
│  - Port mapping     │              │  - node_modules     │
│                     │              │                     │
└─────────────────────┘              └─────────────────────┘
```

## Request Flow

### Creating a New Tenant

```
1. User fills form
   ↓
2. POST /api/tenants
   ↓
3. Validate input
   ↓
4. Insert to database (status: provisioning)
   ↓
5. Copy tenant-template → tenants/{subdomain}
   ↓
6. Replace {{TENANT_NAME}}, {{SUBDOMAIN}}, {{PORT}}
   ↓
7. Spawn Node.js process for backend
   ↓
8. Update database (status: active)
   ↓
9. Return success to user
```

### Accessing a Tenant Site

```
User → http://localhost:3001
   ↓
Tenant Backend (Express)
   ↓
Serves static files from frontend/
   ↓
Returns index.html
   ↓
User sees customized page
```

### Calling Tenant API

```
User → http://localhost:3001/api/hello
   ↓
Tenant Backend receives request
   ↓
Processes request (reads TENANT_NAME, etc.)
   ↓
Returns JSON response
```

## Data Flow

```
┌──────────────┐
│  Form Input  │
└──────┬───────┘
       │
       ▼
┌──────────────────────┐
│  Validation Layer    │
│  - Check format      │
│  - Check duplicates  │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│  Database Layer      │
│  - Insert tenant     │
│  - Assign port       │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│  Provisioning Layer  │
│  - Copy template     │
│  - Customize files   │
│  - Start process     │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│  Running Tenant      │
│  - Frontend live     │
│  - Backend live      │
│  - API accessible    │
└──────────────────────┘
```

## File System Structure

```
saas-trial/
│
├── mother-server/                    # Control plane
│   ├── server.js                    # Main server logic
│   ├── public/
│   │   └── index.html               # Dashboard UI
│   ├── package.json
│   └── node_modules/
│
├── tenant-template/                  # Blueprint for tenants
│   ├── backend/
│   │   ├── server.js                # Tenant backend template
│   │   ├── package.json
│   │   └── node_modules/
│   └── frontend/
│       └── index.html               # Tenant frontend template
│
├── tenants/                         # Live tenant instances
│   ├── client1/                     # Auto-created
│   │   ├── backend/
│   │   │   └── server.js           # Customized copy
│   │   └── frontend/
│   │       └── index.html          # Customized copy
│   ├── client2/
│   └── client3/
│
├── data/
│   └── mother.db                    # SQLite database
│
└── setup.sh / setup.bat             # Setup scripts
```

## Database Schema

```sql
CREATE TABLE tenants (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,              -- "Acme Corporation"
  subdomain TEXT UNIQUE NOT NULL,  -- "acme"
  port INTEGER NOT NULL,           -- 3001, 3002, 3003...
  status TEXT,                     -- "provisioning", "active", "failed"
  created_at DATETIME
);
```

### Example Data:

| id | name | subdomain | port | status | created_at |
|----|------|-----------|------|--------|------------|
| 1 | Acme Corp | acme | 3001 | active | 2024-01-15 10:00:00 |
| 2 | Tech Co | tech | 3002 | active | 2024-01-15 10:05:00 |
| 3 | Store | shop | 3003 | active | 2024-01-15 10:10:00 |

## Process Management

```
Terminal Window
    │
    ├── Mother Server Process (PID: 1234)
    │   └── Port: 3000
    │
    └── Spawned Tenant Processes
        ├── Tenant 1 Process (PID: 1235)
        │   └── Port: 3001
        ├── Tenant 2 Process (PID: 1236)
        │   └── Port: 3002
        └── Tenant 3 Process (PID: 1237)
            └── Port: 3003
```

Each tenant runs as a separate Node.js process, completely isolated.

## API Endpoints

### Mother Server API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Dashboard UI |
| GET | `/api/tenants` | List all tenants |
| POST | `/api/tenants` | Create new tenant |
| DELETE | `/api/tenants/:id` | Delete tenant |

### Tenant API (per tenant)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Tenant frontend |
| GET | `/api/hello` | Hello world endpoint |
| GET | `/api/info` | Tenant information |
| GET | `/health` | Health check |

## Security Considerations (Trial Version)

⚠️ **This is a trial version - NOT production ready!**

**What's Missing:**
- No authentication
- No SSL/TLS
- No input sanitization
- No rate limiting
- No process monitoring
- No error recovery
- No logging
- Single server only

**For Production, Add:**
- JWT authentication
- HTTPS with SSL
- Input validation (Zod)
- Rate limiting (Redis)
- PM2 for process management
- Proper error handling
- Winston for logging
- Multi-server architecture

## Scaling Path

### Current (Trial):
- Single server
- Manual port assignment
- File-based storage
- Process spawning

### Production:
- Docker containers
- Load balancer
- PostgreSQL database
- Kubernetes orchestration
- Auto-scaling
- Multi-region

## Key Concepts Demonstrated

1. **Multi-Tenancy** - Multiple isolated instances from one codebase
2. **Template System** - Copy-paste architecture for rapid provisioning
3. **Process Isolation** - Separate processes for security
4. **Port Management** - Dynamic port allocation
5. **Database Design** - Metadata storage pattern
6. **REST API** - Standard API design
7. **Full Stack** - Frontend + Backend + Database

## Customization Points

You can easily customize:

1. **Tenant Template** (`tenant-template/`)
   - Change frontend design
   - Add more API endpoints
   - Add database per tenant
   - Add authentication

2. **Mother Server** (`mother-server/`)
   - Add more management features
   - Add monitoring dashboard
   - Add billing integration
   - Add user management

3. **Database Schema** (`server.js`)
   - Add more tenant fields
   - Add usage tracking
   - Add billing info
   - Add configuration storage

## Performance Characteristics

**Provisioning Time:** ~2-3 seconds per tenant

**Limits (on typical laptop):**
- ~50 tenants before CPU bottleneck
- ~100 tenants before memory bottleneck
- Port range: 3001-65535 (65,534 possible tenants)

**For production scale:**
- Use containers (thousands per server)
- Use load balancer (millions possible)
- Use database per tenant (better isolation)

---

This architecture demonstrates the core concepts of a multi-tenant SaaS platform in the simplest possible way!
