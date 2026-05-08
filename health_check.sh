#!/bin/bash
echo "🚀 Starting E-commerce Health Check..."
echo "------------------------------------"

# Base URL
BASE_URL="http://localhost:3000"

# 1. Test Home Page (Server Side Render)
echo -n "Checking Home Page... "
STATUS=$(curl -s -o /dev/null -w "%{http_code}" $BASE_URL/)
if [ "$STATUS" == "200" ]; then
    echo "✅ OK (200)"
else
    echo "❌ FAILED ($STATUS)"
fi

# 2. Test Products Page
echo -n "Checking Products Page... "
STATUS=$(curl -s -o /dev/null -w "%{http_code}" $BASE_URL/products)
if [ "$STATUS" == "200" ]; then
    echo "✅ OK (200)"
else
    echo "❌ FAILED ($STATUS)"
fi

# 3. Test Products API (The one that was timing out)
echo -n "Checking Products API... "
STATUS=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL/api/products?q=Wireless")
if [ "$STATUS" == "200" ]; then
    echo "✅ OK (200)"
else
    echo "❌ FAILED ($STATUS)"
fi

# 4. Test Registration API
echo -n "Checking Registration API... "
TIMESTAMP=$(date +%s)
UNIQUE_EMAIL="test$TIMESTAMP@example.com"
UNIQUE_PHONE="12345678$TIMESTAMP"
REG_DATA="{\"name\":\"Test User\",\"email\":\"$UNIQUE_EMAIL\",\"phone\":\"$UNIQUE_PHONE\",\"password\":\"Password123!\"}"
STATUS=$(curl -s -o /dev/null -w "%{http_code}" -X POST -H "Content-Type: application/json" -d "$REG_DATA" $BASE_URL/api/auth/register)
if [ "$STATUS" == "200" ] || [ "$STATUS" == "201" ]; then
    echo "✅ OK ($STATUS)"
else
    echo "❌ FAILED ($STATUS)"
fi

# 5. Test Categories API (Checking if 404 persists)
echo -n "Checking Categories API... "
STATUS=$(curl -s -o /dev/null -w "%{http_code}" $BASE_URL/api/categories)
if [ "$STATUS" == "200" ]; then
    echo "✅ OK (200)"
else
    echo "⚠️  NOT FOUND ($STATUS) - This might be expected if the route isn't implemented yet."
fi

echo "------------------------------------"
echo "Health Check Complete."
