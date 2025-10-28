#!/usr/bin/env bash
set -euo pipefail
OUT="prisma/schema.prisma"
cat prisma/schema/base.prisma > "$OUT"
echo >> "$OUT"
cat prisma/schema/enums.prisma >> "$OUT"
echo >> "$OUT"
for f in prisma/schema/*.prisma; do
  bn="$(basename "$f")"
  if [[ "$bn" == "base.prisma" || "$bn" == "enums.prisma" ]]; then
    continue
  fi
  echo >> "$OUT"
  cat "$f" >> "$OUT"
done
echo "Merged → $OUT"
