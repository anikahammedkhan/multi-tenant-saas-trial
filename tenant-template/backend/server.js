const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = {{PORT}};
const TENANT_NAME = '{{TENANT_NAME}}';
const SUBDOMAIN = '{{SUBDOMAIN}}';

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend static files
app.use(express.static(path.join(__dirname, '../frontend')));

// API endpoint - Hello World
app.get('/api/hello', (req, res) => {
  res.json({
    message: 'Hello from ' + TENANT_NAME + '!',
    subdomain: SUBDOMAIN,
    timestamp: new Date().toISOString(),
    info: 'This is a simple API endpoint for ' + TENANT_NAME
  });
});

// API endpoint - Tenant info
app.get('/api/info', (req, res) => {
  res.json({
    tenantName: TENANT_NAME,
    subdomain: SUBDOMAIN,
    port: PORT,
    status: 'active',
    version: '1.0.0'
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});

// Catch-all route - serve index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🎉 Tenant "${TENANT_NAME}" is running!`);
  console.log(`🌐 Frontend: http://localhost:${PORT}`);
  console.log(`🔌 API: http://localhost:${PORT}/api/hello`);
  console.log(`📊 Info: http://localhost:${PORT}/api/info\n`);
});
