#!/bin/bash

echo "========================================"
echo "🚀 Multi-Tenant SaaS - Setup"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed!"
    echo "Please install Node.js 18+ from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Create project structure
echo "📁 Creating directories..."
mkdir -p mother-server/public
mkdir -p tenant-template/frontend
mkdir -p tenant-template/backend
mkdir -p tenants
mkdir -p data

# Install mother-server dependencies
echo ""
echo "📦 Installing Mother Server dependencies..."
cd mother-server
npm install
cd ..

# Install tenant-template dependencies
echo ""
echo "📦 Installing Tenant Template dependencies..."
cd tenant-template/backend
npm install
cd ../..

echo ""
echo "========================================"
echo "✅ Setup Complete!"
echo "========================================"
echo ""
echo "📝 Next steps:"
echo "1. cd mother-server"
echo "2. npm start"
echo "3. Open http://localhost:3000 in your browser"
echo ""
