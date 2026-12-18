#!/usr/bin/env bash
# Manage the local MySQL server used by the dashboard (port 3307).
# Usage: scripts/db.sh start|stop|init|status
set -e

PORT=3307
SOCK=/tmp/mysql3307.sock
BIN="$(brew --prefix mysql 2>/dev/null)/bin"
[ -x "$BIN/mysqld" ] || BIN="$(dirname "$(command -v mysqld)")"
DATADIR="$(brew --prefix 2>/dev/null)/var/mysql"
ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
MYSQL=("$BIN/mysql" -u root -h 127.0.0.1 -P "$PORT")

running() { "$BIN/mysqladmin" -u root -h 127.0.0.1 -P "$PORT" ping >/dev/null 2>&1; }

start() {
  if running; then echo "MySQL already running on port $PORT"; return; fi
  "$BIN/mysqld" --datadir="$DATADIR" --port="$PORT" --mysqlx=OFF \
    --socket="$SOCK" --bind-address=127.0.0.1 >/tmp/mysql3307.log 2>&1 &
  for _ in $(seq 1 30); do running && { echo "MySQL started on 127.0.0.1:$PORT"; return; }; sleep 1; done
  echo "MySQL failed to start; see /tmp/mysql3307.log" >&2; exit 1
}

case "$1" in
  start)  start ;;
  stop)   running && "$BIN/mysqladmin" -u root -h 127.0.0.1 -P "$PORT" shutdown && echo "MySQL stopped" || echo "MySQL not running" ;;
  init)   start; "${MYSQL[@]}" < "$ROOT_DIR/schema.sql" && echo "Loaded schema.sql (tables recreated). Now open http://localhost:8000/genDB.php" ;;
  status) running && echo "running on port $PORT" || echo "not running" ;;
  *) echo "Usage: $0 start|stop|init|status" >&2; exit 1 ;;
esac
