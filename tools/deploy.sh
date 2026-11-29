#!/bin/bash
# Publishes the app: runs every test first, and only if all pass, pushes book-chapters and
# fast-forwards main (GitHub Pages serves main).   usage: tools/deploy.sh [quick]
set -e; cd "$(dirname "$0")/.."
[ "$(git branch --show-current)" = book-chapters ] || { echo "Work on the book-chapters branch."; exit 1; }
[ -z "$(git status --porcelain)" ] || { echo "Commit your changes first."; exit 1; }
tests/run-all.sh "$1" || { echo "Not published: fix the failing tests first."; exit 1; }
git push -q origin book-chapters
git checkout -q main && git merge -q --ff-only book-chapters && git push -q origin main && git checkout -q book-chapters
echo "✅ published: $(git log --oneline -1)"
