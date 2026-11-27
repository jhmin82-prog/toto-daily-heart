/* 임시 검증용 서비스워커: 배포 확인 중 Firebase 요청을 차단합니다. 확인 후 삭제합니다. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (event) {
  var url = event.request.url || '';
  if (url.indexOf('firebase') !== -1 || url.indexOf('firebaseio') !== -1) {
    event.respondWith(Promise.reject(new TypeError('blocked-by-verify-sw')));
  }
});
