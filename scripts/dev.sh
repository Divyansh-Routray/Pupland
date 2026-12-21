#!/usr/bin/env bash
# Run the Pupland dev environment: MongoDB in a container (podman, or docker) + the message wall server.
# Usage: bash scripts/dev.sh   (or: npm run dev)
# Env:   PORT (server, default 3000), MONGO_PORT (27017), MONGO_VOLUME (pupland-mongo-data),
#        MONGODB_DB (pupland), MONGODB_URI (uses an existing database instead of starting one),
#        WALL_PASSWORD (defaults to "pupland-dev" here; set '' to leave the board open)
set -euo pipefail
cd "$(dirname "$0")/.."

PORT="${PORT:-3000}"
MONGO_PORT="${MONGO_PORT:-27017}"
MONGODB_DB="${MONGODB_DB:-pupland}"
WALL_PASSWORD="${WALL_PASSWORD-pupland-dev}"
export WALL_PASSWORD
MONGO_IMAGE="${MONGO_IMAGE:-docker.io/library/mongo:7}"
MONGO_VOLUME="${MONGO_VOLUME:-pupland-mongo-data}"
CONTAINER_NAME="${CONTAINER_NAME:-pupland-mongo-dev}"

engine=""
for e in podman docker; do command -v "$e" >/dev/null 2>&1 && { engine=$e; break; }; done

container=""
cleanup() {
  [[ -n "$container" ]] && "$engine" rm -f "$container" >/dev/null 2>&1 || true
}
trap cleanup EXIT INT TERM

wait_for_port() {
  local port=$1
  for _ in $(seq 1 50); do
    if (exec 3<>"/dev/tcp/127.0.0.1/$port") 2>/dev/null; then return 0; fi
    sleep 0.2
  done
  return 1
}

if [[ -n "${MONGODB_URI:-}" ]]; then
  echo "MongoDB: using MONGODB_URI from the environment."
elif [[ -n "$engine" ]]; then
  if ! "$engine" image inspect "$MONGO_IMAGE" >/dev/null 2>&1; then
    echo "Pulling $MONGO_IMAGE with $engine…"
    "$engine" pull "$MONGO_IMAGE"
  fi
  "$engine" rm -f "$CONTAINER_NAME" >/dev/null 2>&1 || true
  "$engine" run --rm -d --name "$CONTAINER_NAME" \
    -p "$MONGO_PORT:27017" -v "$MONGO_VOLUME:/data/db" "$MONGO_IMAGE" >/dev/null
  container="$CONTAINER_NAME"
  if wait_for_port "$MONGO_PORT"; then
    export MONGODB_URI="mongodb://127.0.0.1:$MONGO_PORT/$MONGODB_DB"
    echo "MongoDB ($engine): $MONGODB_URI (volume $MONGO_VOLUME)"
  else
    echo "MongoDB container did not start; last log lines:"
    "$engine" logs "$container" 2>&1 | tail -5 || true
    echo "Falling back to in-memory messages."
    cleanup
    container=""
  fi
elif command -v mongod >/dev/null 2>&1; then
  mkdir -p .dev/mongo
  mongod --dbpath .dev/mongo --port "$MONGO_PORT" --bind_ip 127.0.0.1 --quiet >.dev/mongo.log 2>&1 &
  mongo_pid=$!
  if wait_for_port "$MONGO_PORT"; then
    export MONGODB_URI="mongodb://127.0.0.1:$MONGO_PORT/$MONGODB_DB"
    echo "MongoDB (mongod): $MONGODB_URI (data in .dev/mongo)"
    trap 'kill "$mongo_pid" 2>/dev/null || true' EXIT INT TERM
  else
    echo "mongod did not start (see .dev/mongo.log); falling back to in-memory messages."
    kill "$mongo_pid" 2>/dev/null || true
    mongo_pid=""
  fi
else
  echo "No podman, docker or mongod found: messages will be kept in memory for this run."
fi

echo "Pupland dev server: http://localhost:$PORT (message wall: http://localhost:$PORT/messages.html)"
if [[ -n "$WALL_PASSWORD" ]]; then
  echo "Message wall password: $WALL_PASSWORD (override with WALL_PASSWORD=..., or WALL_PASSWORD='' to leave the board open)"
else
  echo "Message wall is open: WALL_PASSWORD is empty."
fi
PORT="$PORT" node server/index.js
