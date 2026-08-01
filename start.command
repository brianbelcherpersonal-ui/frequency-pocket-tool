#!/bin/bash
# Frequency Pocket Tool — local browser launcher (double-click on macOS)
set -e
cd "$(dirname "$0")"
PORT=5173
URL="http://127.0.0.1:${PORT}/"

if lsof -nP -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; then
  echo "Server already running on port ${PORT}."
else
  echo "Starting Frequency Pocket Tool on ${URL}"
  # Background WEBrick; no Node/Python required
  ruby -run -ehttpd . -p"$PORT" -b 127.0.0.1 >/tmp/frequency-pocket-tool.log 2>&1 &
  # Wait until the port answers
  for _ in $(seq 1 40); do
    if curl -sf -o /dev/null "$URL"; then
      break
    fi
    sleep 0.15
  done
fi

open "$URL"
echo "Opened ${URL}"
echo "Leave this window open while you test. Close it when you are done (server keeps running in background)."
echo "To stop the server later: lsof -ti :${PORT} | xargs kill"
read -r -p "Press Enter to close this window…"
