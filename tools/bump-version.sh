#!/bin/bash
# Sets the app version everywhere it appears (page, css/js links, service-worker cache name).
# usage: tools/bump-version.sh 53
set -e; cd "$(dirname "$0")/.."; v=$1; [ -n "$v" ] || { echo "usage: $0 <number>"; exit 1; }
sed -i "s/var APPV='[0-9]*'/var APPV='$v'/; s/\(app\.css\|voxt\.js\|app\.js\|write\.js\)?v=[0-9]*/\1?v=$v/g" index.html
sed -i "s/const V='nisi-v[0-9]*'/const V='nisi-v$v'/" sw.js
grep -o "APPV='[0-9]*'\|?v=[0-9]*" index.html | sort -u; grep -o "nisi-v[0-9]*" sw.js
