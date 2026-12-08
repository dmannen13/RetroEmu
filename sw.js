self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  // Låter alla anrop gå direkt ut på nätet som vanligt
});
