const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Initialize database
const db = new Database(path.join(__dirname, '../data/mother.db'));

// Create tenants table
db.exec(`
  CREATE TABLE IF NOT EXISTS tenants (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    subdomain TEXT UNIQUE NOT NULL,
    port INTEGER NOT NULL,
    status TEXT DEFAULT 'provisioning',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Get all tenants
app.get('/api/tenants', (req, res) => {
  try {
    const tenants = db.prepare('SELECT * FROM tenants ORDER BY created_at DESC').all();
    res.json(tenants);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new tenant
app.post('/api/tenants', async (req, res) => {
  const { name, subdomain } = req.body;

  // Validate
  if (!name || !subdomain) {
    return res.status(400).json({ error: 'Name and subdomain are required' });
  }

  if (!/^[a-z0-9-]+$/.test(subdomain)) {
    return res.status(400).json({ error: 'Subdomain must contain only lowercase letters, numbers, and hyphens' });
  }

  // Check if subdomain exists
  const existing = db.prepare('SELECT * FROM tenants WHERE subdomain = ?').get(subdomain);
  if (existing) {
    return res.status(400).json({ error: 'Subdomain already exists' });
  }

  try {
    // Get available port (starting from 3001)
    const tenants = db.prepare('SELECT MAX(port) as maxPort FROM tenants').get();
    const port = (tenants.maxPort || 3000) + 1;

    // Insert tenant
    const result = db.prepare(
      'INSERT INTO tenants (name, subdomain, port, status) VALUES (?, ?, ?, ?)'
    ).run(name, subdomain, port, 'provisioning');

    const tenantId = result.lastInsertRowid;

    // Start provisioning
    provisionTenant(tenantId, name, subdomain, port);

    res.json({
      id: tenantId,
      name,
      subdomain,
      port,
      status: 'provisioning',
      message: 'Tenant provisioning started'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete tenant
app.delete('/api/tenants/:id', (req, res) => {
  const { id } = req.params;

  try {
    const tenant = db.prepare('SELECT * FROM tenants WHERE id = ?').get(id);
    if (!tenant) {
      return res.status(404).json({ error: 'Tenant not found' });
    }

    // Delete tenant directory
    const tenantDir = path.join(__dirname, '../tenants', tenant.subdomain);
    if (fs.existsSync(tenantDir)) {
      fs.rmSync(tenantDir, { recursive: true, force: true });
    }

    // Delete from database
    db.prepare('DELETE FROM tenants WHERE id = ?').run(id);

    res.json({ message: 'Tenant deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Provision tenant (copy template and start services)
function provisionTenant(tenantId, name, subdomain, port) {
  console.log(`📦 Provisioning tenant: ${subdomain}`);

  const tenantDir = path.join(__dirname, '../tenants', subdomain);
  const templateDir = path.join(__dirname, '../tenant-template');

  try {
    // Create tenant directory
    fs.mkdirSync(tenantDir, { recursive: true });

    // Copy backend template
    const backendSrc = path.join(templateDir, 'backend');
    const backendDest = path.join(tenantDir, 'backend');
    copyDirectory(backendSrc, backendDest);

    // Copy frontend template
    const frontendSrc = path.join(templateDir, 'frontend');
    const frontendDest = path.join(tenantDir, 'frontend');
    copyDirectory(frontendSrc, frontendDest);

    // Customize frontend
    const indexPath = path.join(frontendDest, 'index.html');
    let html = fs.readFileSync(indexPath, 'utf8');
    html = html.replace(/{{TENANT_NAME}}/g, name);
    html = html.replace(/{{SUBDOMAIN}}/g, subdomain);
    fs.writeFileSync(indexPath, html);

    // Customize backend
    const serverPath = path.join(backendDest, 'server.js');
    let server = fs.readFileSync(serverPath, 'utf8');
    server = server.replace(/{{PORT}}/g, port);
    server = server.replace(/{{TENANT_NAME}}/g, name);
    server = server.replace(/{{SUBDOMAIN}}/g, subdomain);
    fs.writeFileSync(serverPath, server);

    // Copy node_modules
    const nodeModulesSrc = path.join(templateDir, 'backend', 'node_modules');
    const nodeModulesDest = path.join(backendDest, 'node_modules');
    if (fs.existsSync(nodeModulesSrc)) {
      copyDirectory(nodeModulesSrc, nodeModulesDest);
    }

    // Start tenant backend
    const tenantProcess = spawn('node', ['server.js'], {
      cwd: backendDest,
      detached: true,
      stdio: 'ignore'
    });
    tenantProcess.unref();

    // Update status
    db.prepare('UPDATE tenants SET status = ? WHERE id = ?').run('active', tenantId);

    console.log(`✅ Tenant ${subdomain} provisioned successfully on port ${port}`);
  } catch (error) {
    console.error(`❌ Failed to provision tenant ${subdomain}:`, error);
    db.prepare('UPDATE tenants SET status = ? WHERE id = ?').run('failed', tenantId);
  }
}

// Helper function to copy directory
function copyDirectory(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDirectory(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Mother Server running at http://localhost:${PORT}`);
  console.log(`📊 Dashboard: http://localhost:${PORT}`);
  console.log(`📝 API: http://localhost:${PORT}/api/tenants\n`);
});
