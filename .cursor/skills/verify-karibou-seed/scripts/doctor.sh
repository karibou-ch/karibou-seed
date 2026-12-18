#!/usr/bin/env bash
# Read-only. Does not start ng, Karma, or Chrome.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../../../.." && pwd)"
cd "$ROOT"

fail() { echo "doctor: $*" >&2; exit 1; }

if [ -s "$HOME/.nvm/nvm.sh" ]; then
  # shellcheck disable=SC1091
  . "$HOME/.nvm/nvm.sh"
  nvm use >/dev/null
fi

expected="$(tr -d '[:space:]' < .nvmrc)"
actual="$(node -p "process.versions.node.split('.')[0]")"
if [ "$actual" != "$expected" ]; then
  fail "node $actual != .nvmrc $expected"
fi

if pgrep -af "ng test" | grep -F "$ROOT" | grep -v "doctor.sh" >/dev/null; then
  echo "doctor: ng test is already using $ROOT" >&2
  pgrep -af "ng test" | grep -F "$ROOT" >&2 || true # pragma: allowlist secret
  exit 1
fi

port4200="free"
if timeout 1 bash -c 'echo > /dev/tcp/127.0.0.1/4200' 2>/dev/null; then
  port4200="busy"
fi

echo "doctor: ok"
echo "root: $ROOT"
echo "node: $(node -v)"
echo "port 4200: $port4200 (left alone)"
