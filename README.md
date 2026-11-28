# Exam Guider: Online APK (3 steps)

1. Backend (free): Cloudflare -> Workers -> Create -> paste worker.js -> Settings -> Variables -> add secret ANTHROPIC_API_KEY (get key at console.anthropic.com). Copy the worker URL.
2. Open index.html, replace https://YOUR-WORKER.workers.dev (line starting var API_URL) with that URL. Host index.html free on Cloudflare Pages or Netlify Drop (drag and drop) -> you get an https link.
3. APK: go to pwabuilder.com (or median.co), paste your https link, choose Android, download the signed APK.

Notes: never put the API key inside index.html or the APK. API usage is billed to your key; add a spending limit in the Anthropic console. Worker allows any origin; once the site URL is final, replace * in worker.js with it.