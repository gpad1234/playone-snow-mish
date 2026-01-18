#!/bin/bash

# Script to generate a secure JWT secret for production

echo "🔐 Generating secure JWT secret..."
echo ""

# Generate a 64-character random hex string
SECRET=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")

echo "✅ Generated secure JWT secret:"
echo ""
echo "JWT_SECRET=$SECRET"
echo ""
echo "📝 Add this to your backend/.env file or root .env file"
echo "⚠️  Keep this secret secure and never commit it to version control!"
echo ""
