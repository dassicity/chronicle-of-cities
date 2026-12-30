#!/bin/bash
# usage: q.sh name 'query'
for ep in https://overpass-api.de/api/interpreter https://overpass.kumi.systems/api/interpreter https://overpass.private.coffee/api/interpreter; do
  code=$(curl -s -m 240 -A "atlas-builder/1.0" -o "raw/$1.json" -w "%{http_code}" --data-urlencode "data=$2" "$ep")
  if [ "$code" = "200" ] && head -c 200 "raw/$1.json" | grep -q '"version"'; then echo "$1 ok via $ep $(wc -c < raw/$1.json)"; exit 0; fi
  echo "$1 fail $code via $ep"
done
exit 1
