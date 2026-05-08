#!/bin/sh
cd /home/z/my-project
while true; do
  rm -rf .next 2>/dev/null
  node node_modules/.bin/next dev -p 3000 --webpack 2>&1 | tee -a /home/z/my-project/dev.log
  sleep 3
done
