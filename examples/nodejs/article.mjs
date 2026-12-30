// War on the Rocks Article API – Node.js example (Node 18+, native fetch, ES module)
// Usage: PILOTERR_API_KEY=your-key node article.mjs

const params = new URLSearchParams({
  "query": "https://warontherocks.com/ukraines-medics-are-innovating-on-the-battlefield-while-u-s-military-medicine-is-missing-in-action/",
});

const response = await fetch(`https://api.piloterr.com/v2/warontherocks/article?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY },
  signal: AbortSignal.timeout(120_000),
});

if (!response.ok) {
  console.error(`Piloterr error ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
