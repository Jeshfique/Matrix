#!/bin/bash
cd /home/z/my-project
while true; do
    echo "[$(date)] Starting Next.js server..." >> /home/z/my-project/keep-alive.log
    node node_modules/.bin/next dev -p 3000 2>> /home/z/my-project/keep-alive.log &
    SERVER_PID=$!
    echo "[$(date)] Server PID: $SERVER_PID" >> /home/z/my-project/keep-alive.log
    
    # Wait for server to be ready
    for i in $(seq 1 20); do
        if curl -s -o /dev/null http://localhost:3000/ 2>/dev/null; then
            echo "[$(date)] Server ready" >> /home/z/my-project/keep-alive.log
            break
        fi
        sleep 1
    done
    
    # Keepalive loop - also keeps the server busy
    while kill -0 $SERVER_PID 2>/dev/null; do
        curl -s -o /dev/null http://localhost:3000/ 2>/dev/null
        sleep 10
    done
    
    echo "[$(date)] Server died, restarting in 3s..." >> /home/z/my-project/keep-alive.log
    sleep 3
done
