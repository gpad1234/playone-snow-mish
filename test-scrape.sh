#!/bin/bash

# Test script for local development
# Automatically logs in and uses token for scraping

API_URL="http://localhost:5000/api"
USERNAME="testuser"
PASSWORD="test123"

# Get token from login
echo "🔐 Logging in as $USERNAME..."
TOKEN_RESPONSE=$(curl -s -X POST "$API_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"$USERNAME\",\"password\":\"$PASSWORD\"}")

TOKEN=$(echo $TOKEN_RESPONSE | grep -o '"token":"[^"]*' | grep -o '[^"]*$')

if [ -z "$TOKEN" ]; then
  echo "❌ Login failed. Make sure backend is running and user exists."
  echo "Response: $TOKEN_RESPONSE"
  exit 1
fi

echo "✅ Token obtained"
echo ""

# Export token for use in other commands
export AUTH_TOKEN=$TOKEN

# Test scraping if URL provided
if [ -n "$1" ]; then
  echo "🔍 Scraping URL: $1"
  curl -X POST "$API_URL/scrape" \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
    -d "{\"url\":\"$1\"}"
  echo ""
else
  echo "📝 Token exported as AUTH_TOKEN"
  echo ""
  echo "Usage examples:"
  echo "  ./test-scrape.sh https://en.wikipedia.org/wiki/Gray_wolf"
  echo ""
  echo "Or use the token manually:"
  echo "  curl -X POST $API_URL/scrape \\"
  echo "    -H \"Authorization: Bearer $TOKEN\" \\"
  echo "    -H \"Content-Type: application/json\" \\"
  echo "    -d '{\"url\":\"YOUR_URL\"}'"
  echo ""
  echo "Your token: $TOKEN"
fi
