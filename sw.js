
importScripts(
 "https://www.gstatic.com/firebasejs/10.8.0/firebase-app-compat.js",
 "https://www.gstatic.com/firebasejs/10.8.0/firebase-messaging-compat.js"
);

const firebaseConfig = {
 apiKey:"AIzaSyD_aCPPBZ6fTH56A7ghHCY5owLALVM15kY",
 authDomain:"yummy-mlbb-1c669.firebaseapp.com",
 projectId:"yummy-mlbb-1c669",
 storageBucket:"yummy-mlbb-1c669.firebasestorage.app",
 messagingSenderId:"566180371191",
 appId:"1:566180371191:web:06e886f6f2225aeb3391f2"
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

messaging.onBackgroundMessage(payload => {
 const title =
  payload.notification?.title || "Yummy MLBB ပြိုင်ပွဲ";

 const options = {
  body:
   payload.notification?.body ||
   payload.data?.body ||
   "အသိပေးချက်အသစ် ရောက်ရှိလာပါပြီ။",
  icon: "./icon.svg",
  badge: "./icon.svg",
  data: {
   url: payload.data?.url ||
    "https://ffffyyfcvggggcccxd-code.github.io/yummy-mlbb/"
  }
 };

 return self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", event => {
 event.notification.close();

 const targetUrl =
  event.notification.data?.url ||
  "https://ffffyyfcvggggcccxd-code.github.io/yummy-mlbb/";

 event.waitUntil(
  clients.matchAll({
   type: "window",
   includeUncontrolled: true
  }).then(clientList => {
   for (const client of clientList) {
    if ("focus" in client) {
     client.navigate(targetUrl);
     return client.focus();
    }
   }
   return clients.openWindow(targetUrl);
  })
 );
});

self.addEventListener("install", event => {
 self.skipWaiting();
});

self.addEventListener("activate", event => {
 event.waitUntil((async () => {
  const keys = await caches.keys();

  await Promise.all(
   keys
    .filter(key => key !== "yummy-mlbb-v1")
    .map(key => caches.delete(key))
  );

  await self.clients.claim();
 })());
});
