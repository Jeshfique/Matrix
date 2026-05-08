#!/bin/bash
cd /home/z/my-project
while true; do
  node node_modules/.bin/next dev -p 3000 &
  SERVER_PID=$!
  sleep 8
  
  # Keepalive loop
  while kill -0 $SERVER_PID 2>/dev/null; do
    curl -s -o /dev/null http://localhost:3000/ 2>/dev/null
    sleep 5
  done
  
  echo "Server died, restarting..." >> /home/z/my-project/dev.log
  sleep 3
done
