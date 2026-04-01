# SmartGrow SEO & PWA Specification

> Search engine optimization, social sharing meta tags, and Progressive Web App configuration.
>
> Created: 2026-03-31
> Target: React + Vite + vite-plugin-pwa

---

## Part 1: SEO — Meta Tags & Structured Data

### HTML Head (place in `index.html`)

```html
<!DOCTYPE html>
<html lang="es-MX">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />

  <!-- Primary Meta -->
  <title>SmartGrow — Tu campo, tu misión. Agricultura inteligente gamificada.</title>
  <meta name="description" content="SmartGrow convierte el monitoreo agrícola en una aventura. Alertas en tiempo real, misiones diarias, tu PlantaGuardiana y mini-juegos educativos. Únete a miles de agricultores guardianes." />
  <meta name="keywords" content="agricultura inteligente, agtech, monitoreo de cultivos, gamificación agrícola, NDVI, alertas agrícolas, SmartGrow, PlantaGuardiana, misiones diarias" />
  <meta name="author" content="SmartGrow" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
  <meta name="theme-color" content="#131F24" media="(prefers-color-scheme: dark)" />
  <meta name="theme-color" content="#F0F3F5" media="(prefers-color-scheme: light)" />

  <!-- Canonical -->
  <link rel="canonical" href="https://app.smartgrow.mx/" />

  <!-- Open Graph (Facebook, WhatsApp, LinkedIn, iMessage) -->
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="SmartGrow" />
  <meta property="og:title" content="SmartGrow — Agricultura inteligente gamificada" />
  <meta property="og:description" content="Monitorea tu campo con alertas en tiempo real, completa misiones diarias y compite con otros guardianes. Tu PlantaGuardiana crece contigo." />
  <meta property="og:image" content="https://app.smartgrow.mx/og-image.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="SmartGrow — plataforma de agricultura gamificada con PlantaGuardiana" />
  <meta property="og:url" content="https://app.smartgrow.mx/" />
  <meta property="og:locale" content="es_MX" />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@SmartGrowMX" />
  <meta name="twitter:creator" content="@SmartGrowMX" />
  <meta name="twitter:title" content="SmartGrow — Agricultura inteligente gamificada" />
  <meta name="twitter:description" content="Monitorea tu campo, completa misiones y haz crecer a tu PlantaGuardiana. Agricultura + juego = retención." />
  <meta name="twitter:image" content="https://app.smartgrow.mx/og-image.png" />
  <meta name="twitter:image:alt" content="SmartGrow — plataforma de agricultura gamificada" />

  <!-- JSON-LD Structured Data -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "SmartGrow",
    "alternateName": "SmartGrow — Guardian del Campo",
    "url": "https://app.smartgrow.mx/",
    "description": "Plataforma de agricultura inteligente gamificada. Monitoreo de cultivos con alertas, misiones diarias, mini-juegos educativos y tu PlantaGuardiana.",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web, Android, iOS",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "MXN",
      "description": "Plan gratuito con funciones completas de monitoreo y gamificación"
    },
    "author": {
      "@type": "Organization",
      "name": "SmartGrow",
      "url": "https://smartgrow.mx",
      "logo": "https://app.smartgrow.mx/icons/icon-512x512.png"
    },
    "screenshot": "https://app.smartgrow.mx/og-image.png",
    "featureList": [
      "Alertas agrícolas en tiempo real",
      "Misiones diarias gamificadas",
      "Mini-juegos educativos (Riego, Plagas, Diagnóstico, Trivia)",
      "PlantaGuardiana — compañero virtual",
      "Ligas y tabla de clasificación",
      "Análisis satelital NDVI",
      "Modo offline para zonas rurales"
    ],
    "inLanguage": "es-MX",
    "isAccessibleForFree": true
  }
  </script>

  <!-- PWA Manifest -->
  <link rel="manifest" href="/manifest.webmanifest" />

  <!-- Favicons -->
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="icon" type="image/png" sizes="32x32" href="/icons/icon-32x32.png" />
  <link rel="icon" type="image/png" sizes="16x16" href="/icons/icon-16x16.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png" />

  <!-- Preconnect to critical origins -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="preconnect" href="https://YOUR_SUPABASE_PROJECT.supabase.co" />
</head>
```

### OG Image Requirements

- **Dimensions**: 1200 x 630 px (2:1.05 ratio).
- **Content**: SmartGrow logo, PlantaGuardiana character, tagline "Tu campo, tu mision", brand green (#58CC02) background with dark overlay.
- **File**: PNG, < 300 KB. Optimized with `pngquant` or `squoosh`.
- **Location**: `/public/og-image.png`.

### robots.txt

```
# SmartGrow robots.txt
User-agent: *
Allow: /
Disallow: /api/
Disallow: /dashboard/
Disallow: /v/
Sitemap: https://app.smartgrow.mx/sitemap.xml
```

Place at `/public/robots.txt`.

### Sitemap (basic)

Since SmartGrow is an SPA with authenticated routes, the sitemap is minimal -- only public-facing pages:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://app.smartgrow.mx/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://app.smartgrow.mx/pricing</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://app.smartgrow.mx/privacy</loc>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
  <url>
    <loc>https://app.smartgrow.mx/contact</loc>
    <changefreq>yearly</changefreq>
    <priority>0.4</priority>
  </url>
</urlset>
```

Place at `/public/sitemap.xml`.

---

## Part 2: PWA — Manifest, Service Worker & Offline Support

### manifest.webmanifest

```json
{
  "name": "SmartGrow — Guardian del Campo",
  "short_name": "SmartGrow",
  "description": "Agricultura inteligente gamificada. Monitorea tu campo, completa misiones y haz crecer a tu PlantaGuardiana.",
  "start_url": "/mi-campo?utm_source=pwa&utm_medium=homescreen",
  "scope": "/",
  "display": "standalone",
  "orientation": "portrait",
  "theme_color": "#131F24",
  "background_color": "#131F24",
  "lang": "es-MX",
  "dir": "ltr",
  "categories": ["business", "education", "productivity"],
  "icons": [
    {
      "src": "/icons/icon-48x48.png",
      "sizes": "48x48",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/icons/icon-72x72.png",
      "sizes": "72x72",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/icons/icon-96x96.png",
      "sizes": "96x96",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/icons/icon-128x128.png",
      "sizes": "128x128",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/icons/icon-144x144.png",
      "sizes": "144x144",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/icons/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/icons/icon-256x256.png",
      "sizes": "256x256",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/icons/icon-384x384.png",
      "sizes": "384x384",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/icons/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/icons/maskable-icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "maskable"
    }
  ],
  "screenshots": [
    {
      "src": "/screenshots/mi-campo-dark.png",
      "sizes": "1080x1920",
      "type": "image/png",
      "form_factor": "narrow",
      "label": "Mi Campo Hoy — vista principal en modo oscuro"
    },
    {
      "src": "/screenshots/misiones-dark.png",
      "sizes": "1080x1920",
      "type": "image/png",
      "form_factor": "narrow",
      "label": "Misiones diarias con PlantaGuardiana"
    }
  ],
  "shortcuts": [
    {
      "name": "Mi Campo",
      "short_name": "Campo",
      "url": "/mi-campo?utm_source=pwa_shortcut",
      "icons": [{ "src": "/icons/shortcut-campo.png", "sizes": "96x96" }]
    },
    {
      "name": "Misiones",
      "short_name": "Misiones",
      "url": "/misiones?utm_source=pwa_shortcut",
      "icons": [{ "src": "/icons/shortcut-misiones.png", "sizes": "96x96" }]
    },
    {
      "name": "Alertas",
      "short_name": "Alertas",
      "url": "/alerts?utm_source=pwa_shortcut",
      "icons": [{ "src": "/icons/shortcut-alertas.png", "sizes": "96x96" }]
    }
  ],
  "related_applications": [],
  "prefer_related_applications": false
}
```

Place at `/public/manifest.webmanifest`.

### vite-plugin-pwa Configuration

Add to `vite.config.ts`:

```typescript
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    // ... existing plugins (react, etc.)
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'favicon.svg',
        'robots.txt',
        'og-image.png',
        'sounds/*.webm',
        'sounds/*.mp3',
      ],
      manifest: false, // We provide our own manifest.webmanifest in /public

      workbox: {
        // Strategy: Cache-first for static assets, Network-first for API
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webm,mp3,woff2}'],
        globIgnores: ['**/node_modules/**'],

        runtimeCaching: [
          // App shell — cache first
          {
            urlPattern: /^https:\/\/app\.smartgrow\.mx\/$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'app-shell',
              expiration: { maxEntries: 1, maxAgeSeconds: 7 * 24 * 60 * 60 },
            },
          },
          // Google Fonts — cache first (they never change)
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-stylesheets',
              expiration: { maxEntries: 10, maxAgeSeconds: 365 * 24 * 60 * 60 },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-webfonts',
              expiration: { maxEntries: 30, maxAgeSeconds: 365 * 24 * 60 * 60 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          // Supabase API — network first with 48h cache fallback
          {
            urlPattern: /^https:\/\/.*\.supabase\.co\/rest\/v1\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'supabase-api',
              expiration: { maxEntries: 100, maxAgeSeconds: 48 * 60 * 60 },
              networkTimeoutSeconds: 5,
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          // Supabase Edge Functions — network only (no caching for mutations)
          {
            urlPattern: /^https:\/\/.*\.supabase\.co\/functions\/.*/i,
            handler: 'NetworkOnly',
          },
          // Image assets — cache first
          {
            urlPattern: /\.(?:png|jpg|jpeg|svg|gif|webp)$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'images',
              expiration: { maxEntries: 100, maxAgeSeconds: 30 * 24 * 60 * 60 },
            },
          },
        ],

        // Offline fallback
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\/api/, /^\/v\//],
      },

      devOptions: {
        enabled: false, // Only enable in production builds
      },
    }),
  ],
});
```

### Service Worker Strategy Summary

| Resource | Strategy | Cache Duration | Rationale |
|---|---|---|---|
| App shell (HTML, JS, CSS) | **Precache** (build-time) | Until next deploy | Vite hashes all chunks; new deploy = new SW |
| Google Fonts | Cache First | 1 year | Fonts never change once published |
| Sound files (.webm, .mp3) | **Precache** | Until next deploy | Small total (<500KB), needed for offline UX |
| Supabase REST API (`/rest/v1/`) | Network First, 5s timeout | 48 hours fallback | Critical for offline support in rural areas. Master Plan P3 item "Offline-First Caching" |
| Supabase Edge Functions | Network Only | None | Mutations must not be cached |
| Images | Cache First | 30 days | Static assets, large but infrequent |
| Navigation requests | Fallback to `/index.html` | -- | SPA routing; React Router handles client-side |

### Offline Fallback Page

The SPA shell (`index.html`) is always cached via precache. When the user is offline and navigates to any route, the service worker serves the cached shell. React Router renders the requested page.

For **data-dependent pages** (MiCampoHoy, Alerts, Misiones), the app should detect offline state and show a cached version:

```typescript
// src/hooks/useOffline.ts
import { useSyncExternalStore } from 'react';

function subscribe(callback: () => void) {
  window.addEventListener('online', callback);
  window.addEventListener('offline', callback);
  return () => {
    window.removeEventListener('online', callback);
    window.removeEventListener('offline', callback);
  };
}

function getSnapshot() {
  return navigator.onLine;
}

export function useOnlineStatus() {
  return useSyncExternalStore(subscribe, getSnapshot, () => true);
}
```

When `useOnlineStatus()` returns `false`, data hooks should:
1. Return the last cached response from the Workbox runtime cache.
2. Show a subtle banner: "Sin conexion -- mostrando datos recientes" (using `BRAND.orange` background).
3. Queue any write operations (mission completions, XP events) in IndexedDB for sync when online.

### Background Sync (future enhancement)

When Workbox Background Sync API is supported:

```typescript
// In the SW configuration, add to runtimeCaching for POST requests:
{
  urlPattern: /^https:\/\/.*\.supabase\.co\/rest\/v1\/.*/i,
  handler: 'NetworkOnly',
  method: 'POST',
  options: {
    backgroundSync: {
      name: 'supabase-post-queue',
      options: { maxRetentionTime: 48 * 60 }, // 48 hours in minutes
    },
  },
},
```

This queues failed POST requests (XP awards, mission completions) and retries them when connectivity returns. Critical for the Master Plan's "rural connectivity" requirement.

### Icon Generation

Generate all icon sizes from a single 1024x1024 source SVG/PNG:

```bash
# Using sharp-cli or similar
for size in 48 72 96 128 144 192 256 384 512; do
  npx sharp -i icon-source.png -o public/icons/icon-${size}x${size}.png resize $size $size
done

# Maskable icon (with safe zone padding — 40% of icon area)
npx sharp -i icon-source.png -o public/icons/maskable-icon-512x512.png \
  resize 512 512 --fit contain --background "#58CC02"

# Apple touch icon
npx sharp -i icon-source.png -o public/icons/apple-touch-icon.png resize 180 180
```

### Install Prompt

Implement a custom install prompt to encourage PWA installation:

```typescript
// src/hooks/useInstallPrompt.ts
import { useState, useEffect } from 'react';

export function useInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstallable, setIsInstallable] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const install = async () => {
    if (!deferredPrompt) return false;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    setIsInstallable(false);
    return outcome === 'accepted';
  };

  return { isInstallable, install };
}
```

Show the install prompt during the Day 7 celebration (the "Guardian Circle" moment from the Master Plan). This is the highest-motivation moment to ask for home screen installation.

---

## Checklist

### SEO
- [ ] `<title>` tag with branded keyword-rich title (under 60 characters)
- [ ] `<meta name="description">` under 155 characters, includes primary keywords
- [ ] `<meta name="robots">` set to `index, follow`
- [ ] `<link rel="canonical">` pointing to production URL
- [ ] Open Graph tags: `og:title`, `og:description`, `og:image` (1200x630), `og:url`, `og:type`, `og:locale`
- [ ] Twitter Card tags: `summary_large_image` with image
- [ ] JSON-LD `WebApplication` structured data
- [ ] `robots.txt` blocking `/api/` and `/v/` routes
- [ ] `sitemap.xml` with public routes
- [ ] OG image created and optimized (< 300 KB)
- [ ] `lang="es-MX"` on `<html>` element

### PWA
- [ ] `manifest.webmanifest` with all required fields
- [ ] Icons: 48, 72, 96, 128, 144, 192, 256, 384, 512 + maskable 512
- [ ] Apple touch icon 180x180
- [ ] `vite-plugin-pwa` installed and configured
- [ ] Service worker precaches app shell + sound files
- [ ] Runtime caching for Supabase API (NetworkFirst, 48h fallback)
- [ ] Runtime caching for Google Fonts (CacheFirst)
- [ ] Offline detection hook (`useOnlineStatus`)
- [ ] Offline banner UI component
- [ ] `theme-color` meta tags (dark and light variants)
- [ ] Custom install prompt hook (`useInstallPrompt`)
- [ ] Install prompt shown at Day 7 celebration
- [ ] PWA shortcuts for Mi Campo, Misiones, Alertas
- [ ] Screenshots for app store listing (mobile form factor)
