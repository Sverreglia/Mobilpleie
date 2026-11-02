#!/bin/bash

# Gå til prosjektmappen
PROJECT_DIR="/c/Users/sverr/OneDrive/Dokumenter/Sverre/Mobilpleie/webprosjekt"

# Start frontend
echo "Starter frontend..."
cd "$PROJECT_DIR/frontend" || exit 1
npm run dev &
FRONTEND_PID=$!

# Start backend
echo "Starter backend..."
cd "$PROJECT_DIR/backend" || exit 1
./gradlew bootRun &
BACKEND_PID=$!

echo "Begge serverne er startet!"

# Stopp begge serverne når Ctrl+C trykkes
trap 'kill "$FRONTEND_PID" "$BACKEND_PID" 2>/dev/null' EXIT INT TERM

wait