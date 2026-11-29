#!/bin/bash
f=$1
I=$(ffmpeg -hide_banner -nostats -i "$f" -af ebur128 -f null - 2>&1 | grep -o "I: *-\?[0-9.]* LUFS" | tail -1 | grep -o "\-\?[0-9.]*")
[ -z "$I" ] && { echo "skip $f"; exit 0; }
G=$(python3 -c "g=-16-($I);print(round(max(-12,min(12,g)),2))")
ffmpeg -loglevel error -y -i "$f" -af "volume=${G}dB,alimiter=limit=0.89:level=false" -ac 1 -ar 24000 -b:a 40k "${f%.mp3}.n.mp3" && mv "${f%.mp3}.n.mp3" "$f"
