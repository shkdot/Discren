# Google Search Console Indexing

## What this project can and cannot fix

The site does not call the Google Indexing API. A quota error shown in Search Console is controlled by Google and cannot be reset from this app. The exact error and the Search Console property or API project determine which quota is involved; a first-request error alone does not establish an account penalty or a fixed waiting period.

Google's [Indexing API](https://developers.google.com/search/apis/indexing-api/v3/using-api) is limited to pages with `JobPosting` or livestream `BroadcastEvent` structured data. It is not the submission method for this site's normal business pages. Do not rotate accounts or projects to get around a quota.

## Recommended workflow for this site

Submit `https://discren.vercel.app/sitemap.xml` once in **Google Search Console → Sitemaps**. The sitemap and `robots.txt` already cover the site's implemented, indexable routes. The homepage directory links to those same live pages; it should not link to routes that return the not-found page.

Google decides whether and when to crawl and index submitted URLs. A sitemap helps discovery but does not guarantee indexing, and its `changefreq` and `priority` values do not force a crawl. Check the URL Inspection report for the affected URL and use **Request indexing** sparingly after meaningful page changes. If a quota error persists, use the specific quota details in Search Console or Google Cloud/API Console to identify the service and project; this repository cannot diagnose account-level quota state.

The `sitemap:help` npm script only prints the sitemap URL; it does not submit or ping Google.
