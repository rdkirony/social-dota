#!/bin/sh

set -eu

cd /workspace

app_pid=""

checksum_sources() {
  {
    if [ -f pom.xml ]; then
      sha256sum pom.xml
    fi

    find src/main src/test -type f 2>/dev/null | sort | while IFS= read -r file; do
      sha256sum "$file"
    done
  } | sha256sum | cut -d' ' -f1
}

compile_app() {
  mvn -DskipTests compile
}

start_app() {
  mvn -DskipTests spring-boot:run &
  app_pid=$!
}

stop_app() {
  if [ -n "${app_pid}" ] && kill -0 "${app_pid}" 2>/dev/null; then
    kill "${app_pid}" 2>/dev/null || true
    wait "${app_pid}" || true
  fi
  app_pid=""
}

cleanup() {
  stop_app
}

trap cleanup EXIT INT TERM

echo "Compiling API for development..."
compile_app

current_checksum="$(checksum_sources)"
echo "Starting API development container with automatic restart..."
start_app

while true; do
  sleep 2

  next_checksum="$(checksum_sources)"
  if [ "${next_checksum}" != "${current_checksum}" ]; then
    echo "Change detected in API sources. Recompiling and restarting..."
    if compile_app; then
      current_checksum="${next_checksum}"
      stop_app
      start_app
    else
      echo "Compilation failed. Waiting for the next change before retrying..."
    fi
  fi

  if [ -n "${app_pid}" ] && ! kill -0 "${app_pid}" 2>/dev/null; then
    echo "API process stopped unexpectedly. Restarting..."
    start_app
  fi
done
