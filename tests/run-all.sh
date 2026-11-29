#!/bin/bash
# Runs every test one after the other (in parallel they slow each other down and time out).
# Exit code 0 only when everything passes.  Usage: tests/run-all.sh [quick]
cd "$(dirname "$0")/.." || exit 1
fail=0
run(){ echo "▶ $*"; node "$@" || fail=1; }
run tests/games.test.js el
run tests/road.test.js el
run tests/voice.test.js el
run tests/layout.test.js
if [ "$1" != "quick" ]; then
  run tests/games.test.js en
  run tests/road.test.js en
  run tests/voice.test.js en
  run tests/keypad.test.js
fi
if [ $fail = 0 ]; then echo "✅ all tests passed"; else echo "❌ some tests failed"; fi
exit $fail
