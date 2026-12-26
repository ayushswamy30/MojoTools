import { defineCloudflareConfig } from '@opennextjs/cloudflare'
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache'

export default defineCloudflareConfig({
  // Prerendered pages ship with the deploy. Read-only: R1 needs R2 or KV here before it can use
  // revalidation (DECISIONS D36). Without a cache every page answers 500.
  incrementalCache: staticAssetsIncrementalCache,
  // Serve prerendered pages without starting the Next.js server, to save CPU time.
  enableCacheInterception: true,
})
