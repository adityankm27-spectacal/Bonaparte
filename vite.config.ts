import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Loads .env.local etc. — including non-VITE_ vars — for server-side use only.
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    server: {
      port: process.env.PORT ? Number(process.env.PORT) : 5180,
      strictPort: false,
      proxy: {
        // Open Food Facts blocks browser CORS, so proxy the request server-side in dev.
        // Uses the reliable "search-a-licious" service (search.openfoodfacts.org).
        '/off': {
          target: 'https://search.openfoodfacts.org',
          changeOrigin: true,
          rewrite: (p) => p.replace(/^\/off/, ''),
          headers: { 'User-Agent': 'TheUltimateFitness/1.0 (dev)' },
        },
        // Nutritionix — the App ID/Key are injected here so they never reach the browser.
        // Set NUTRITIONIX_APP_ID / NUTRITIONIX_APP_KEY in .env.local, plus
        // VITE_FOOD_PROVIDER=nutritionix to switch the app to this provider.
        '/nutritionix': {
          target: 'https://trackapi.nutritionix.com',
          changeOrigin: true,
          rewrite: (p) => p.replace(/^\/nutritionix/, ''),
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => {
              if (env.NUTRITIONIX_APP_ID) proxyReq.setHeader('x-app-id', env.NUTRITIONIX_APP_ID)
              if (env.NUTRITIONIX_APP_KEY) proxyReq.setHeader('x-app-key', env.NUTRITIONIX_APP_KEY)
              proxyReq.setHeader('x-remote-user-id', '0')
            })
          },
        },
      },
    },
  }
})
