// Handle service worker requests gracefully
export default defineEventHandler(() => {
  // Return a minimal valid service worker that does nothing
  return new Response(
    `// WealthWise - Placeholder Service Worker
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', () => {
  self.clients.claim();
});
`,
    {
      headers: {
        'Content-Type': 'application/javascript',
        'Cache-Control': 'no-cache'
      }
    }
  );
})




