#!/bin/bash

echo "========================================"
echo "Social Media Dashboard - Setup Script"
echo "========================================"
echo ""

echo "Checking for Node.js..."
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo ""
    echo "Please download and install Node.js from:"
    echo "https://nodejs.org/"
    echo ""
    echo "After installing, run this script again."
    exit 1
fi

echo "Node.js found: $(node --version)"
echo ""
echo "Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo ""
    echo "ERROR: Installation failed!"
    echo "Please check the error messages above."
    exit 1
fi

echo ""
echo "========================================"
echo "Setup complete!"
echo "========================================"
echo ""
echo "To start the application, run: ./start.sh"
echo "Or type: npm start"
echo ""
