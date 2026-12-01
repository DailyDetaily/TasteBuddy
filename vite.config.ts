import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'path';

export default defineConfig(({ command }) => ({
  define: {
    'import.meta.env.TB_SOURCE_LINK_BASE': JSON.stringify(command === 'serve'
      ? `vscode://file/${encodeURI(__dirname)}/`
      : 'https://github.com/DailyDetaily/TasteBuddy/blob/main/'),
  },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['symbol.png'],
      manifest: {
        name: 'Taste Buddy',
        short_name: 'TasteBuddy',
        description: 'Premium dining personalization app.',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
        orientation: 'portrait',
        scope: '/',
        start_url: '/',
        icons: [
          {
            src: '/icons/symbol-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/icons/symbol-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: '/icons/symbol-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webp,json}', 'plating/Pretendard-Regular.otf'],
        globIgnores: ['**/ocr/**', 'plating/**/*.{png,jpg,svg,webp,json,js,html,css}', 'onboarding-assets/**', 'onboarding-screens.html', 'assets/{PlatingSite,DesignSystemPage,DesignSystemPreviewPage,FigmaWorksPreviewPage,TbaAdminPage,SheetPresentationPreview}-*'],
        runtimeCaching: [{urlPattern: /\/ocr\/v7\//, handler: 'CacheFirst', options: {cacheName:'tastebuddy-ocr-v7',expiration:{maxEntries:20,maxAgeSeconds:31536000},cacheableResponse:{statuses:[200]}}}],
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
      },
      devOptions: {
        enabled: false,
      },
    }),
  ],
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
    alias: {
      'vaul@1.1.2': 'vaul',
      'sonner@2.0.3': 'sonner',
      'recharts@2.15.2': 'recharts',
      'react-resizable-panels@2.1.7': 'react-resizable-panels',
      'react-hook-form@7.55.0': 'react-hook-form',
      'react-day-picker@8.10.1': 'react-day-picker',
      'next-themes@0.4.6': 'next-themes',
      'lucide-react@0.487.0': 'lucide-react',
      'input-otp@1.4.2': 'input-otp',
      'figma:asset/c778d4444bb95d0a798d28fe5acdfe85cf6ffc14.png': path.resolve(__dirname, './src/assets/c778d4444bb95d0a798d28fe5acdfe85cf6ffc14.png'),
      'figma:asset/777e909742a49b40300efae16606c838a0d88ab0.png': path.resolve(__dirname, './src/assets/777e909742a49b40300efae16606c838a0d88ab0.png'),
      'figma:asset/2220fac5adaafaa71708a4ae95760913fe178d89.png': path.resolve(__dirname, './src/assets/2220fac5adaafaa71708a4ae95760913fe178d89.png'),
      'figma:asset/0681bae57cc99eb9acba0a48c532d82e73863896.png': path.resolve(__dirname, './src/assets/0681bae57cc99eb9acba0a48c532d82e73863896.png'),
      'embla-carousel-react@8.6.0': 'embla-carousel-react',
      'cmdk@1.1.1': 'cmdk',
      'class-variance-authority@0.7.1': 'class-variance-authority',
      '@radix-ui/react-tooltip@1.1.8': '@radix-ui/react-tooltip',
      '@radix-ui/react-toggle@1.1.2': '@radix-ui/react-toggle',
      '@radix-ui/react-toggle-group@1.1.2': '@radix-ui/react-toggle-group',
      '@radix-ui/react-tabs@1.1.3': '@radix-ui/react-tabs',
      '@radix-ui/react-switch@1.1.3': '@radix-ui/react-switch',
      '@radix-ui/react-slot@1.1.2': '@radix-ui/react-slot',
      '@radix-ui/react-slider@1.2.3': '@radix-ui/react-slider',
      '@radix-ui/react-separator@1.1.2': '@radix-ui/react-separator',
      '@radix-ui/react-select@2.1.6': '@radix-ui/react-select',
      '@radix-ui/react-scroll-area@1.2.3': '@radix-ui/react-scroll-area',
      '@radix-ui/react-radio-group@1.2.3': '@radix-ui/react-radio-group',
      '@radix-ui/react-progress@1.1.2': '@radix-ui/react-progress',
      '@radix-ui/react-popover@1.1.6': '@radix-ui/react-popover',
      '@radix-ui/react-navigation-menu@1.2.5': '@radix-ui/react-navigation-menu',
      '@radix-ui/react-menubar@1.1.6': '@radix-ui/react-menubar',
      '@radix-ui/react-label@2.1.2': '@radix-ui/react-label',
      '@radix-ui/react-hover-card@1.1.6': '@radix-ui/react-hover-card',
      '@radix-ui/react-dropdown-menu@2.1.6': '@radix-ui/react-dropdown-menu',
      '@radix-ui/react-dialog@1.1.6': '@radix-ui/react-dialog',
      '@radix-ui/react-context-menu@2.2.6': '@radix-ui/react-context-menu',
      '@radix-ui/react-collapsible@1.1.3': '@radix-ui/react-collapsible',
      '@radix-ui/react-checkbox@1.1.4': '@radix-ui/react-checkbox',
      '@radix-ui/react-avatar@1.1.3': '@radix-ui/react-avatar',
      '@radix-ui/react-aspect-ratio@1.1.2': '@radix-ui/react-aspect-ratio',
      '@radix-ui/react-alert-dialog@1.1.6': '@radix-ui/react-alert-dialog',
      '@radix-ui/react-accordion@1.2.3': '@radix-ui/react-accordion',
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'esnext',
    outDir: 'dist',
    rollupOptions: {
      output: {
        // Statically loaded vector data stays cacheable without inflating the
        // main app chunk beyond the existing PWA precache size limit.
        manualChunks(id) {
          if (id.endsWith('/splashLogoVector.json')) return 'splash-vector';
          // Current and archived sensory wording share one versioned catalog.
          // Keep it in its own cacheable chunk rather than increasing the PWA limit.
          if (id.endsWith('/dining-sensory-v2.json')) return 'sensory-catalog';
        },
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 3001,
    strictPort: true,
    allowedHosts: ['.loca.lt', '.tunnelmole.net'],
    open: true,
    watch: {
      ignored: [
        '**/tmp/**',
        '**/.tmp-playwright/**',
        '**/test-results/**',
        '**/dev-dist/**',
        '**/dist/**',
      ],
    },
  },
  preview: {
    host: '0.0.0.0',
    port: 3001,
    strictPort: true,
  },
}));
