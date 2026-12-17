#!/usr/bin/env bash
# Sino v208 部署后一键验收 — Muse KV 部署生效后运行，输出逐项 PASS/FAIL。
# 用法: bash verify-live.sh [base-url]  默认 https://sinosourcinghub.com
BASE="${1:-https://sinosourcinghub.com}"; CB="$(date +%s)"; P=0; F=0
ok(){ echo "PASS $1"; P=$((P+1)); }; bad(){ echo "FAIL $1 (got $2)"; F=$((F+1)); }
echo "=== RU/TH 11 offline: expect 301 to language home ==="
while read -r from to; do
  [ -z "$from" ] && continue
  code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 "$BASE$from?cb=$CB")
  loc=$(curl -sI --max-time 10 "$BASE$from?cb=$CB" | tr -d '\r' | grep -i '^location:' | head -1 | sed 's/^[Ll]ocation: *//')
  [ "$code" = "301" ] && case "$loc" in *"$to"*) ok "$from -> $to";; *) bad "$from location=$loc" "want $to";; esac || bad "$from" "$code"
done <<'LIST'
/ru/blog/how-a-china-sourcing-agent-works/ /ru/
/ru/blog/door-to-door-russia-central-asia/ /ru/
/ru/blog/own-tir-fleet-door-to-door/ /ru/
/ru/blog/quality-inspection-piece-by-piece/ /ru/
/ru/blog/oem-odm-private-label-china/ /ru/
/ru/blog/six-part-import-quote/ /ru/
/ru/blog/ /ru/
/th/blog/how-a-china-sourcing-agent-works/ /th/
/th/blog/quality-inspection-piece-by-piece/ /th/
/th/blog/oem-odm-private-label-china/ /th/
/th/blog/ /th/
LIST
echo "=== EN 7 live: expect 200 ==="
for p in /en/blog/how-a-china-sourcing-agent-works/ /en/blog/door-to-door-russia-central-asia/ /en/blog/own-tir-fleet-door-to-door/ /en/blog/quality-inspection-piece-by-piece/ /en/blog/oem-odm-private-label-china/ /en/blog/six-part-import-quote/ /en/blog/; do
  code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 "$BASE$p"); [ "$code" = "200" ] && ok "$p" || bad "$p" "$code"
done
echo "=== sitemap: no RU/TH blog URLs ==="
sm=$(curl -s --max-time 15 "$BASE/sitemap.xml?cb=$CB")
n=$(printf '%s' "$sm" | grep -cE '/(ru|th)/blog/'); [ "$n" = "0" ] && ok "sitemap clean" || bad "sitemap has $n RU/TH blog URLs" "$n"
echo "=== RESULT: PASS=$P FAIL=$F ==="
[ "$F" = "0" ] && echo "ALL GREEN" || echo "NOT READY - deploy not applied or incomplete"
