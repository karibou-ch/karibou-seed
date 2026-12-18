#!/usr/bin/env bash
# Read-only. Does not start ng, Karma, or Chrome.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../../../.." && pwd)"
cd "$ROOT"

fail() { echo "doctor: $*" >&2; exit 1; }

expected="$(tr -d '[:space:]' < .nvmrc)"
actual="$(node -p "process.versions.node.split('.')[0]" 2>/dev/null || echo missing)"

# nvm.sh is not safe under nounset or errexit. Relax both only for the source and nvm use.
if [ "$actual" != "$expected" ] && [ -s "$HOME/.nvm/nvm.sh" ]; then
  set +eu
  # shellcheck disable=SC1091
  . "$HOME/.nvm/nvm.sh"
  nvm use >/dev/null
  nvm_status=$?
  set -eu
  if [ "$nvm_status" -ne 0 ]; then
    fail "nvm use failed for .nvmrc $expected"
  fi
  actual="$(node -p "process.versions.node.split('.')[0]")"
fi

if [ "$actual" != "$expected" ]; then
  fail "node $actual != .nvmrc $expected"
fi

if pgrep -af "ng test" | grep -F "$ROOT" | grep -v "doctor.sh" >/dev/null; then
  echo "doctor: ng test is already using $ROOT" >&2
  pgrep -af "ng test" | grep -F "$ROOT" >&2 || :
  exit 1
fi

# ng serve defaults to localhost. Node may bind ::1 only. Probe both stacks.
port_busy() {
  local port="$1"
  if command -v ss >/dev/null 2>&1; then
    if ss -ltnH "sport = :${port}" 2>/dev/null | grep -q .; then
      return 0
    fi
    return 1
  fi
  python3 -c '
import socket, sys
port = int(sys.argv[1])
pairs = ((socket.AF_INET, "127.0.0.1"), (socket.AF_INET6, "::1"))
for family, host in pairs:
    sock = socket.socket(family, socket.SOCK_STREAM)
    sock.settimeout(1)
    try:
        sock.connect((host, port))
    except OSError:
        pass
    else:
        sys.exit(0)
    finally:
        sock.close()
sys.exit(1)
' "$port"
}

port4200="free"
if port_busy 4200; then
  port4200="busy"
fi

echo "doctor: ok"
echo "root: $ROOT"
echo "node: $(node -v)"
echo "port 4200: $port4200 (127.0.0.1 and ::1, left alone)"
