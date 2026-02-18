#!/bin/bash

# Payment Frontend - Quick Start Script
# This script helps you get the project running quickly

echo "🚀 Payment Checkout Frontend - Quick Start"
echo "=========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "📥 Please install Node.js from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found!"
    echo "Please run this script from the payment-frontend directory"
    exit 1
fi

echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""
echo "✅ Dependencies installed successfully!"
echo ""
echo "🎨 Project is ready!"
echo ""
echo "To start the development server, run:"
echo "  npm run dev"
echo ""
echo "Then open your browser to: http://localhost:5173"
echo ""
echo "📚 Documentation:"
echo "  - README.md       - Setup and usage guide"
echo "  - GIT_GUIDE.md    - Git commands and GitHub setup"
echo "  - DEPLOYMENT.md   - Deployment options"
echo "  - STRUCTURE.md    - Project structure details"
echo ""
echo "🌐 Language Support:"
echo "  - English (default)"
echo "  - Russian (Русский)"
echo ""
echo "💡 Test the discount code: INSIGHTS10 (10% off)"
echo ""
echo "Happy coding! 🎉"
