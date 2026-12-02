#!/bin/bash
# Start een lokale voorvertoning van de 432 Hz Smart DAC v10 website op http://127.0.0.1:8432/
DIR="$(cd "$(dirname "$0")" && pwd)"
PORT=8432
echo "🌐 Lokale website gestart op: http://127.0.0.1:$PORT/"
echo "   Engelse versie (zoals Jill hem ziet): http://127.0.0.1:$PORT/?lang=en"
echo "   Druk op Ctrl+C om te stoppen."
cd "$DIR"
exec python3 -m http.server "$PORT" --bind 127.0.0.1
