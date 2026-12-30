<p align="center">
  <a href="https://www.piloterr.com?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=warontherocks-scraper"><img src="images/banner.png" alt="War on the Rocks Scraper API by Piloterr – scrape War on the Rocks data as JSON" width="100%"></a>
</p>

# War on the Rocks Scraper API

[![Discord](https://img.shields.io/badge/Discord-Join%20the%20community-5865F2?logo=discord&logoColor=white)](https://discord.gg/CFj3ph8aHU) [![Get API key](https://img.shields.io/badge/Piloterr-Get%20a%20free%20API%20key-111827)](https://app.piloterr.com/register?utm_source=github&utm_medium=referral&utm_campaign=warontherocks-scraper) [![API docs](https://img.shields.io/badge/Docs-OpenAPI-0EA5E9)](https://app.piloterr.com/openapi) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

The **Piloterr War on the Rocks Scraper API** lets you extract public data from War on the Rocks as **clean, structured JSON** — no proxies, headless browsers or HTML parsing to maintain. Endpoints available in production:

- **War on the Rocks Article API** — Get a War on the Rocks article from its URL as JSON: title, summary, authors, publication date, section, image and text.
- **War on the Rocks Search API** — Search War on the Rocks by keyword or list its front page, and get each story's title, link and picture when found, as JSON.

Use it for media monitoring, news aggregation, sentiment analysis, market intelligence or grounding LLM answers with fresh articles.

| Endpoint | Path | Credits | What you get |
|---|---|---|---|
| [War on the Rocks Article API](#war-on-the-rocks-article-api) | `/v2/warontherocks/article` | 100 | Get a War on the Rocks article from its URL as JSON |
| [War on the Rocks Search API](#war-on-the-rocks-search-api) | `/v2/warontherocks/search` | 100 | Search War on the Rocks by keyword or list its front page, and get each story's title, link and picture when found, as JSON. |

## Table of contents

- [How it works](#how-it-works)
- [War on the Rocks Article API](#war-on-the-rocks-article-api)
- [War on the Rocks Search API](#war-on-the-rocks-search-api)
- [Code examples in other languages](#code-examples-in-other-languages)
- [Practical use cases](#practical-use-cases)
- [Why Piloterr?](#why-piloterr)
- [FAQ](#faq)
- [Official SDKs](#official-sdks)
- [Related scrapers](#related-scrapers)
- [Support](#support)

## How it works

1. **Create a free Piloterr account** and copy your API key from the [dashboard](https://app.piloterr.com/register?utm_source=github&utm_medium=referral&utm_campaign=warontherocks-scraper).
2. **Send a `GET` (or `POST`) request** to `https://api.piloterr.com/v2/...` with the header `x-api-key: YOUR_API_KEY`.
3. **Receive structured JSON** — Piloterr handles rendering, proxies, retries and parsing.

```bash
export PILOTERR_API_KEY="your-api-key"
pip install requests        # Python
# TypeScript: Node.js 18+ (native fetch), run with `npx tsx file.ts`
```

> Every endpoint accepts both `GET` (query string) and `POST` (JSON body with the same fields).

## War on the Rocks Article API

Get a War on the Rocks article from its URL as JSON: title, summary, authors, publication date, section, image and text.

`GET | POST https://api.piloterr.com/v2/warontherocks/article` · **100 credits per request** · [Full reference](https://app.piloterr.com/openapi)

### Request parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | string | ✅ | URL of a warontherocks.com article, or its path starting with /. |

### Python example

```python
import json
import os
import requests

response = requests.get(
    "https://api.piloterr.com/v2/warontherocks/article",
    headers={"x-api-key": os.environ["PILOTERR_API_KEY"]},
    params={
        "query": "https://warontherocks.com/ukraines-medics-are-innovating-on-the-battlefield-while-u-s-military-medicine-is-missing-in-action/",
    },
    timeout=120,
)
response.raise_for_status()
data = response.json()

print(json.dumps(data, indent=2, ensure_ascii=False)[:2000])
```

### TypeScript example

```typescript
type WarOnTheRocksArticle = {
  url?: string;
  title?: string;
  authors?: string[];
  section?: string;
  image_url?: string;
  paragraphs?: string[];
  description?: string;
  published_at?: string;
  updated_at?: string;
};

const params = new URLSearchParams({
  "query": "https://warontherocks.com/ukraines-medics-are-innovating-on-the-battlefield-while-u-s-military-medicine-is-missing-in-action/",
});

const response = await fetch(`https://api.piloterr.com/v2/warontherocks/article?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY! },
});
if (!response.ok) throw new Error(`Piloterr error ${response.status}: ${await response.text()}`);

const data = (await response.json()) as WarOnTheRocksArticle;

console.log(JSON.stringify(data, null, 2).slice(0, 2000));
```

<details>
<summary><b>POST variant</b></summary>

```http
POST https://api.piloterr.com/v2/warontherocks/article
x-api-key: YOUR_API_KEY
Content-Type: application/json

{"query": "https://warontherocks.com/ukraines-medics-are-innovating-on-the-battlefield-while-u-s-military-medicine-is-missing-in-action/"}
```
</details>

### Output example

Example response from the API reference, abridged — real values depend on the page you scrape.

```json
{
  "url": "https://warontherocks.com/ukraines-medics-are-innovating-on-the-battlefield-while-u-s-military-medicine-is-missing-in-action/",
  "title": "Ukraine’s Medics Are Innovating on the Battlefield While U.S. Military Medicine Is Missing in Action",
  "authors": [
    "example",
    "example"
  ],
  "section": "Commentary",
  "image_url": "https://warontherocks.com/wp-content/uploads/2026/12/1000w_q95-1-1.jpeg?v=1797625085",
  "paragraphs": [
    "Over four years of total war, Ukraine has become the world’s most compelling and consequential test bed for battlefield medicine. Old-sch…",
    "Yet U.S. military medical engagement in these conflicts has been peripheral just when medical readiness has become an urgent need. U.S. m…"
  ],
  "description": "Over four years of total war, Ukraine has become the world’s most compelling and consequential test bed for battlefield medicine. Old-sch…",
  "published_at": "2026-12-28T08:30:11+00:00"
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `url` | string | Address of the article. |
| `title` | string | Headline of the article. |
| `authors` | string[] | Names of the authors. |
| `section` | string | Section of the site. |
| `image_url` | string | Main image of the article. |
| `paragraphs` | string[] | Text of the page, one paragraph per item. |
| `description` | string | Summary given by the page. |
| `published_at` | string | Publication date, ISO 8601. |
| `updated_at` | string | Last update date, when the page gives one. |

## War on the Rocks Search API

Search War on the Rocks by keyword or list its front page, and get each story's title, link and picture when found, as JSON.

`GET | POST https://api.piloterr.com/v2/warontherocks/search` · **100 credits per request** · [Full reference](https://app.piloterr.com/openapi)

### Request parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | string | — | Keyword, a warontherocks.com page URL, or empty for the front page. |
| `page` | number | — | Page number, starting at 1. A keyword search only has page 1. |

### Python example

```python
import json
import os
import requests

response = requests.get(
    "https://api.piloterr.com/v2/warontherocks/search",
    headers={"x-api-key": os.environ["PILOTERR_API_KEY"]},
    params={
        "query": "drones",
    },
    timeout=120,
)
response.raise_for_status()
data = response.json()

print(json.dumps(data, indent=2, ensure_ascii=False)[:2000])
```

### TypeScript example

```typescript
type WarOnTheRocksSearch = {
  results?: {
    url?: string;
    title?: string;
    image_url?: string;
  }[];
  pagination?: {
    next?: unknown;
    page?: number;
    per_page?: number;
    total_pages?: unknown;
    total_results?: unknown;
  };
};

const params = new URLSearchParams({
  "query": "drones",
});

const response = await fetch(`https://api.piloterr.com/v2/warontherocks/search?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY! },
});
if (!response.ok) throw new Error(`Piloterr error ${response.status}: ${await response.text()}`);

const data = (await response.json()) as WarOnTheRocksSearch;

console.log(JSON.stringify(data, null, 2).slice(0, 2000));
```

<details>
<summary><b>POST variant</b></summary>

```http
POST https://api.piloterr.com/v2/warontherocks/search
x-api-key: YOUR_API_KEY
Content-Type: application/json

{"query": "drones"}
```
</details>

### Output example

Example response from the API reference, abridged — real values depend on the page you scrape.

```json
{
  "results": [
    {
      "url": "https://warontherocks.com/episode/unspent-rounds/49200/the-complex-factors-that-shape-public-views-of-drones-in-warfare/",
      "title": "The Complex Factors that Shape Public Views of Drones in Warfare",
      "image_url": "https://warontherocks.com/wp-content/uploads/2026/12/f38e6075-0994-4b91-95f7-0e40a5b555e3-1400x1400-1-238x238.jpg?v=1797889990"
    },
    {
      "url": "https://warontherocks.com/drones-are-only-one-tool-in-the-cartels-expanding-lethal-arsenal/",
      "title": "Drones Are Only One Tool in the Cartel’s Expanding Lethal Arsenal",
      "image_url": "https://warontherocks.com/wp-content/uploads/2026/12/A_Drone-356x224.png?v=1796758073"
    }
  ],
  "pagination": {
    "next": null,
    "page": 1,
    "per_page": 40,
    "total_pages": null,
    "total_results": null
  }
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `results[]` | object[] | Stories found, each with title, url and image_url when read. |
| `results[].url` | string |  |
| `results[].title` | string |  |
| `results[].image_url` | string |  |
| `pagination` | object | page, per_page (stories returned), total_results and total_pages (null for a keyword) and next. |
| `pagination.next` | null |  |
| `pagination.page` | integer |  |
| `pagination.per_page` | integer |  |
| `pagination.total_pages` | null |  |
| `pagination.total_results` | null |  |

## Code examples in other languages

Ready-to-run examples live in the [`examples/`](examples) folder. Each one reads your key from the `PILOTERR_API_KEY` environment variable.

| Language | Article | Search |
|---|---|---|
| cURL (Bash) | [`article`](examples/curl/article.sh) | [`search`](examples/curl/search.sh) |
| PHP | [`article`](examples/php/article.php) | [`search`](examples/php/search.php) |
| C# | [`article`](examples/csharp/Article.cs) | [`search`](examples/csharp/Search.cs) |
| Go | [`article`](examples/go/article.go) | [`search`](examples/go/search.go) |
| Java | [`article`](examples/java/ArticleExample.java) | [`search`](examples/java/SearchExample.java) |
| Ruby | [`article`](examples/ruby/article.rb) | [`search`](examples/ruby/search.rb) |
| Node.js | [`article`](examples/nodejs/article.mjs) | [`search`](examples/nodejs/search.mjs) |

## Practical use cases

- **Media monitoring** — Track mentions of your brand, competitors or topics as soon as stories are published.
- **News aggregation** — Build feeds and digests from front pages, sections and keyword searches.
- **NLP & sentiment analysis** — Run classification, entity extraction or sentiment models on clean article text.
- **Market intelligence** — Follow sector news for research, alerts and reports.
- **LLM grounding** — Feed AI agents and RAG pipelines with fresh, structured articles.

## Why Piloterr?

- **No infrastructure** — no proxies, headless browsers or CAPTCHA solving to run yourself.
- **Structured JSON** — stable, documented fields instead of brittle HTML selectors.
- **Pay per request** — transparent credit cost per endpoint, failed requests are retried for you.
- **One API key, hundreds of sources** — War on the Rocks plus many other e-commerce, search and company data endpoints in the [Piloterr library](https://www.piloterr.com/library?utm_source=github&utm_medium=referral&utm_campaign=warontherocks-scraper).
- **Any language** — plain HTTPS + JSON, with examples for Python, TypeScript, cURL, PHP, C#, Go, Java, Ruby and Node.js.
- **Run it over a list** — [Piloterr Dataflow](https://github.com/piloterr/dataflow) calls this API for every row of a CSV or a list, once or on a schedule, and returns the results as a file, an alert or a webhook.

## FAQ

### Is it legal to scrape War on the Rocks?

Collecting publicly available data is generally allowed in many jurisdictions, but rules depend on your country, the data you collect and how you use it. Avoid personal data unless you have a lawful basis, respect the website's terms where they apply, and get legal advice for your specific use case. This is not legal advice. Article text is usually protected by copyright: monitoring headlines and links is common, but republishing full articles generally requires the publisher's permission.

### Do I need proxies or a headless browser?

No. Piloterr handles rendering, proxy rotation and retries on its side. You only send an HTTPS request with your `x-api-key` header and receive JSON.

### How much does a request cost?

Credits per call: `/v2/warontherocks/article` **100**, `/v2/warontherocks/search` **100**. See the [Piloterr website](https://www.piloterr.com?utm_source=github&utm_medium=referral&utm_campaign=warontherocks-scraper) for plans.

### What data does the War on the Rocks API return?

Each endpoint returns structured JSON: **War on the Rocks Article** — `url`, `title`, `authors`, `section`, `image_url`, `paragraphs`; **War on the Rocks Search** — `results[]`, `results[].url`, `results[].title`, `results[].image_url`, `pagination`, `pagination.next`.

### How do I paginate War on the Rocks results?

Use the `page` parameter and keep requesting while the response indicates more results.

### Which languages are supported?

Any language that can make an HTTP request. This README shows Python and TypeScript; the [`examples/`](examples) folder contains cURL, PHP, C#, Go, Java, Ruby and Node.js.

## Official SDKs

Use Piloterr from your own language with a typed client:

| SDK | Package | Install |
| --- | --- | --- |
| Node.js | [`@piloterr/sdk`](https://www.npmjs.com/package/@piloterr/sdk) | `npm install @piloterr/sdk` |
| Python | [`piloterr`](https://pypi.org/project/piloterr/) | `pip install piloterr` |
| Go | [`piloterr-go`](https://pkg.go.dev/github.com/piloterr/piloterr-go) | `go get github.com/piloterr/piloterr-go` |
| .NET | [`Piloterr`](https://www.nuget.org/packages/Piloterr) | `dotnet add package Piloterr` |
| Ruby | [`piloterr`](https://rubygems.org/gems/piloterr) | `gem install piloterr` |
| PHP | [`piloterr/sdk`](https://packagist.org/packages/piloterr/sdk) | `composer require piloterr/sdk` |
| Java | [`piloterr-java`](https://github.com/piloterr/piloterr-java) | build from source, see its README |
| CLI | [`@piloterr/cli`](https://www.npmjs.com/package/@piloterr/cli) | `npm install -g @piloterr/cli` |
| MCP server | [`@piloterr/mcp`](https://www.npmjs.com/package/@piloterr/mcp) | `npx -y @piloterr/mcp` |

## Related scrapers

- [20 Minutes Scraper API](https://github.com/piloterr/20minutes-scraper)
- [ABC News Australia Scraper API](https://github.com/piloterr/abcnetau-scraper)
- [Actu-Environnement Scraper API](https://github.com/piloterr/actuenvironnement-scraper)
- [Al Jazeera Scraper API](https://github.com/piloterr/aljazeera-scraper)
- [Al-Monitor Scraper API](https://github.com/piloterr/almonitor-scraper)
- [Ars Technica Scraper API](https://github.com/piloterr/arstechnica-scraper)
- [All Piloterr scrapers on GitHub](https://github.com/piloterr)

## Support

- 💬 Join the [Piloterr Discord](https://discord.gg/CFj3ph8aHU) to ask questions and share what you build.
- 📚 Browse the [API reference (OpenAPI)](https://app.piloterr.com/openapi) and the [Piloterr library](https://www.piloterr.com/library?utm_source=github&utm_medium=referral&utm_campaign=warontherocks-scraper).
- 🔑 [Get your API key](https://app.piloterr.com/register?utm_source=github&utm_medium=referral&utm_campaign=warontherocks-scraper).

---

<p align="center">
  <a href="https://www.piloterr.com?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=warontherocks-scraper">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="images/logo-dark.svg">
      <img src="images/logo.svg" alt="Piloterr" height="32">
    </picture>
  </a>
  <br>
  <sub>Built by <a href="https://www.piloterr.com?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=warontherocks-scraper">Piloterr</a> — web scraping APIs for e-commerce, search, real estate and more, one API key.</sub>
</p>

<sub>War on the Rocks is a trademark of its respective owner. This repository is not affiliated with or endorsed by War on the Rocks. Examples are released under the MIT license.</sub>
