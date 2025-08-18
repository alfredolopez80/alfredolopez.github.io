#!/usr/bin/env bash
# Simple static server for local preview on port 8080
# Requires Python 3

set -euo pipefail

PORT=${PORT:-8080}

echo "Serving $(pwd) at http://127.0.0.1:${PORT}"
python3 -m http.server "${PORT}"


