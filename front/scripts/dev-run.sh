#!/bin/sh

set -eu

cd /workspace

lockfile_hash_file="node_modules/.package-lock.sha256"
current_lockfile_hash="$(sha256sum package-lock.json | cut -d' ' -f1)"

if [ ! -d node_modules ] || [ ! -f "${lockfile_hash_file}" ] || [ "$(cat "${lockfile_hash_file}")" != "${current_lockfile_hash}" ]; then
  echo "Installing frontend dependencies..."
  npm ci
  printf '%s' "${current_lockfile_hash}" > "${lockfile_hash_file}"
fi

echo "Starting Angular development server inside Docker..."
npm run start:docker
