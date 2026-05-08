#!/bin/bash
cd /home/z/my-project
while true; do
  echo "[$(date)] Starting Next.js dev server on port 3000..." >> /home/z/my-project/dev.log
  node node_modules/.bin/next dev -p 3000 2>> /home/z/my-project/dev.log &
  SERVER_PID=$!
  echo "[$(date)] Server PID: $SERVER_PID" >> /home/z/my-project/dev.log
  sleep 8
  
  # Keepalive loop
  while kill -0 $SERVER_PID 2>/dev/null; do
    curl -s -o /dev/null http://localhost:3000/ 2>/dev/null
    sleep 5
  done
  
  echo "[$(date)] Server died, restarting in 3s..." >> /home/z/my-project/dev.log
  sleep 3
done
