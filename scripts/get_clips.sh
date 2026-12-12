#!/bin/bash
# 11-12-2026 cap 
# Script that expects CLIENTID and CLIENTSEKRET to be exported in bash.
# example:
# export CLIENTID=aaaaabbbbbcccccc
# export CLIENTSEKRET=xxxxxxyyyyyzzzzz
# ./get_clips.sh
# cat clips.json

if [ -z "${CLIENTID:-}" ]; then
  echo "ERROR: CLIENTID environment variable is not set." >&2
  echo "  Export it first: export CLIENTID=your_twitch_client_id" >&2
  exit 1
fi

if [ -z "${CLIENTSEKRET:-}" ]; then
  echo "ERROR: CLIENTSEKRET environment variable is not set." >&2
  echo "  Export it first: export CLIENTSEKRET=your_twitch_client_secret" >&2
  exit 1
fi

# Where to write the output (default: clips.json, overridable via first arg)
OUT_FILE="${1:-clips.json}"

CURRENTYEAR="2026-01-01T00:00:00Z"
NEXTYEAR="2027-01-01T00:00:00Z"

echo "Fetching Twitch app access token..."

TOKEN_RESPONSE=$(curl -s -X POST "https://id.twitch.tv/oauth2/token" \
  -d "client_id=${CLIENTID}" \
  -d "client_secret=${CLIENTSEKRET}" \
  -d "grant_type=client_credentials")

TOKEN=$(echo "$TOKEN_RESPONSE" | jq -r '.access_token // empty')

if [ -z "$TOKEN" ]; then
  echo "ERROR: Failed to get access token. Response:" >&2
  echo "$TOKEN_RESPONSE" >&2
  exit 1
fi

echo "Token acquired. Looking up broadcaster ID for profoundpup..."

BROADCASTER_ID=$(curl -s "https://api.twitch.tv/helix/users?login=profoundpup" \
  -H "Client-ID: ${CLIENTID}" \
  -H "Authorization: Bearer ${TOKEN}" | jq -r '.data[0].id // empty')

if [ -z "$BROADCASTER_ID" ]; then
  echo "ERROR: Could not find broadcaster 'profoundpup'" >&2
  exit 1
fi

echo "Broadcaster ID: ${BROADCASTER_ID}"
echo "Fetching clips from ${CURRENTYEAR} onwards..."

ALL_CLIPS="[]"
CURSOR=""

while true; do
  URL="https://api.twitch.tv/helix/clips?broadcaster_id=${BROADCASTER_ID}&first=100&started_at=${CURRENTYEAR}&ended_at=${NEXTYEAR}"
  if [ -n "$CURSOR" ]; then
    URL="${URL}&after=${CURSOR}"
  fi

  PAGE=$(curl -s "$URL" \
    -H "Client-ID: ${CLIENTID}" \
    -H "Authorization: Bearer ${TOKEN}")

  # Append this page's clip data to our accumulator
  ALL_CLIPS=$(echo "$ALL_CLIPS" | jq --argjson page "$PAGE" '. + $page.data')

  # Get the next pagination cursor
  CURSOR=$(echo "$PAGE" | jq -r '.pagination.cursor // empty')

  if [ -z "$CURSOR" ]; then
    break
  fi

  # Be kind to Twitch rate limits between pages
  sleep 1
done

echo "$ALL_CLIPS" | jq '[.[] | {
  t: .title,
  v: .view_count,
  d: (.created_at[:10]),
  u: .url,
  n: .thumbnail_url 
}]' > "$OUT_FILE"

echo "Done. Wrote $(jq 'length' "$OUT_FILE") clips to ${OUT_FILE}"
