#!/bin/bash

# Deployment script for Animal Behavior AI

echo "🚀 Starting deployment process..."

# Check if required tools are installed
command -v docker >/dev/null 2>&1 || { echo "❌ Docker is required but not installed. Aborting." >&2; exit 1; }
command -v docker-compose >/dev/null 2>&1 || { echo "❌ Docker Compose is required but not installed. Aborting." >&2; exit 1; }

# Check for .env file
if [ ! -f .env ]; then
    echo "⚠️  .env file not found in root directory"
    echo "⚠️  Please create .env with your configuration"
    exit 1
fi

# Stop existing containers
echo "🛑 Stopping existing containers..."
docker-compose down

# Build and start containers
echo "🏗️  Building and starting containers..."
docker-compose --env-file .env up --build -d

# Wait for services to be ready
echo "⏳ Waiting for services to start..."
sleep 10

# Check if services are running
if [ $(docker-compose ps -q | wc -l) -eq 2 ]; then
    echo "✅ Deployment successful!"
    echo "📊 Frontend: http://localhost"
    echo "🔌 Backend API: http://localhost:5000/api"
    echo "🗄️  SQLite Database: ./data/animal-behavior.db"
    echo ""
    echo "To view logs: docker-compose logs -f"
    echo "To stop: docker-compose down"
else
    echo "❌ Deployment failed. Check logs with: docker-compose logs"
    exit 1
fi
