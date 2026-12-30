#!/usr/bin/env bash
# War on the Rocks Article API – cURL example
# Usage: PILOTERR_API_KEY=your-key ./article.sh
set -euo pipefail

curl -sS --fail-with-body -G "https://api.piloterr.com/v2/warontherocks/article" \
  -H "x-api-key: ${PILOTERR_API_KEY}" \
  --data-urlencode query=https://warontherocks.com/ukraines-medics-are-innovating-on-the-battlefield-while-u-s-military-medicine-is-missing-in-action/
