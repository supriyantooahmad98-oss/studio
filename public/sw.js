// Choose a cache name
const CACHE_NAME = 'cinec-aviation-stores-cache-v1';
// List the files to precache
const PRECACHE_ASSETS = [
    '/',
    '/index.html',
    '/checkout',
    '/dashboard',
    '/inventory',
    '/reports',
    '/users',
    // Add other assets like CSS, JS, images if needed
    // The build process will generate hashed assets, so this is a basic setup
    // For a real-world scenario, you'd integrate this with the build process
    // to get the exact filenames.
];


// When the service worker is installed, open a new cache and add all files to it
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Setting {cache: 'reload'} in the new request will ensure that the response
    // isn't fulfilled from the browser's HTTP cache; i.e., it will be from the network.
    await cache.addAll(PRECACHE_ASSETS.map(url => new Request(url, { cache: 'reload' })));
  })());
  // Force the waiting service worker to become the active service worker.
  self.skipWaiting();
});

// When the service worker is activated, remove any old caches
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    // Tell the active service worker to take control of the page immediately.
    self.clients.claim();
});


// When the browser fetches a URL, the service worker intercepts the request
self.addEventListener('fetch', event => {
    // Only handle GET requests
    if (event.request.method !== 'GET') {
        return;
    }
    
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);

      // Try to get the response from the cache
      const cachedResponse = await cache.match(event.request);
      if (cachedResponse) {
        // If we found a match in the cache, return it
        return cachedResponse;
      }

      // If we didn't find a match, try to fetch it from the network
      try {
        const networkResponse = await fetch(event.request);
        // If the fetch is successful, clone the response and store it in the cache
        if (networkResponse.ok) {
            const responseToCache = networkResponse.clone();
            await cache.put(event.request, responseToCache);
        }
        return networkResponse;
      } catch (error) {
        // If the fetch fails (e.g., user is offline), you could return a fallback page
        console.error('Fetch failed; returning offline page instead.', error);
        // For now, we just let the browser's default offline error show.
        // A more advanced implementation could return a custom offline page:
        // return caches.match('/offline.html');
        return new Response('You are offline. Some content may not be available.', {
            status: 408,
            headers: { 'Content-Type': 'text/plain' },
        });
      }
    })());
});
