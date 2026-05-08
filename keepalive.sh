#!/bin/bash
# Keepalive script that restarts the Next.js dev server when it dies
cd /home/z/my-project

while true; do
  echo "[$(date)] Starting Next.js dev server..." >> /home/z/my-project/dev.log
  
  # Start the server
  node node_modules/.bin/next dev -p 3000 >> /home/z/my-project/dev.log 2>&1 &
  SERVER_PID=$!
  
  echo "[$(date)] Server PID: $SERVER_PID" >> /home/z/my-project/dev.log
  
  # Wait for the server to be ready
  for i in $(seq 1 30); do
    if curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
      echo "[$(date)] Server is ready!" >> /home/z/my-project/dev.log
      break
    fi
    sleep 1
  done
  
  # Wait for the server to die
  while kill -0 $SERVER_PID 2>/dev/null; do
    sleep 2
  done
  
  echo "[$(date)] Server died (PID: $SERVER_PID), restarting in 3s..." >> /home/z/my-project/dev.log
  sleep 3
done
