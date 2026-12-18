#!/usr/bin/env bash
# Read-only. Does not start ng, Karma, or Chrome.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../../../.." && pwd -P)"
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

# pgrep -a is "full command" on Linux and "ancestors" on macOS. Match -f on both,
# then compare the process cwd to this checkout.
ng_test_in_root() {
  local pids pid cmd cwd
  pids="$(pgrep -f "ng test" 2>/dev/null || :)"
  for pid in $pids; do
    if [ "$pid" = "$$" ] || [ "$pid" = "$PPID" ]; then
      continue
    fi
    cmd="$(ps -p "$pid" -o args= 2>/dev/null || :)"
    case "$cmd" in
      *pgrep*|*grep*) continue ;;
    esac
    case "$cmd" in
      *"ng test"*) ;;
      *) continue ;;
    esac
    cwd=""
    if [ -r "/proc/$pid/cwd" ]; then
      cwd="$(readlink "/proc/$pid/cwd" 2>/dev/null || :)"
    elif command -v lsof >/dev/null 2>&1; then
      cwd="$(lsof -a -p "$pid" -d cwd -Fn 2>/dev/null | awk '/^n/ {print substr($0,2); exit}')"
    fi
    if [ -n "$cwd" ]; then
      cwd="$(cd "$cwd" 2>/dev/null && pwd -P || printf '%s' "$cwd")"
    fi
    if [ "$cwd" = "$ROOT" ]; then
      echo "$pid $cmd"
      return 0
    fi
  done
  return 1
}

if ng_test_here="$(ng_test_in_root)"; then
  echo "doctor: ng test is already using $ROOT" >&2
  echo "$ng_test_here" >&2
  exit 1
fi

# ng serve defaults to localhost. Node may bind ::1 only.
# 0 = listening, 1 = nothing listening, 2 = the probe itself failed.
# Non-zero returns stay under set +e: a bare return 1 with set -e exits the shell.
port_busy() {
  local port="$1" ss_out ss_status py
  set +e
  if command -v ss >/dev/null 2>&1; then
    ss_out="$(ss -ltnH "sport = :${port}" 2>/dev/null)"
    ss_status=$?
    if [ "$ss_status" -eq 0 ]; then
      if [ -n "$ss_out" ]; then
        return 0
      fi
      return 1
    fi
  fi
  if ! command -v python3 >/dev/null 2>&1; then
    return 2
  fi
  python3 -c '
import socket, sys
port = int(sys.argv[1])
pairs = ((socket.AF_INET, "127.0.0.1"), (socket.AF_INET6, "::1"))
saw_refusal = 0
for family, host in pairs:
    sock = socket.socket(family, socket.SOCK_STREAM)
    sock.settimeout(1)
    try:
        sock.connect((host, port))
    except ConnectionRefusedError:
        saw_refusal = 1
    except OSError:
        pass
    else:
        sys.exit(0)
    finally:
        sock.close()
sys.exit(1 if saw_refusal else 2)
' "$port"
  py=$?
  return "$py"
}

set +e
port_busy 4200
probe=$?
set -e
case "$probe" in
  0) port4200="busy" ;;
  1) port4200="free" ;;
  *) port4200="unknown" ;;
esac

echo "doctor: ok"
echo "root: $ROOT"
echo "node: $(node -v)"
echo "port 4200: $port4200 (127.0.0.1 and ::1, left alone; start ng serve only when free)"
