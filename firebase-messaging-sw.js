importScripts("https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAJ6MMsgtmKb9opkguQ2BnwUm4MUG51Fxk",
  authDomain: "atsugi-ayu-festival.firebaseapp.com",
  projectId: "atsugi-ayu-festival",
  databaseURL: "https://atsugi-ayu-festival-default-rtdb.firebaseio.com",
  storageBucket: "atsugi-ayu-festival.firebasestorage.app",
  messagingSenderId: "371571796436",
  appId: "1:371571796436:web:4703b40e3f1e5f648b8e41",
  measurementId: "G-7GR4XW690M"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(payload => {
  // notificationペイロードはFCM/ブラウザ側が自動表示します。
  // ここでshowNotificationすると同じ通知が2重表示されるため、手動表示しません。
  if (payload.notification) return;

  // data-only通知が来た場合だけService Worker側で表示します。
  const title = payload.data?.title || "あつぎ鮎まつり案内";
  const body = payload.data?.body || "新しいお知らせがあります。";
  const url = payload.data?.url || "./";

  return self.registration.showNotification(title, {
    body,
    icon: "./favicon.ico",
    badge: "./favicon.ico",
    data: { url }
  });
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const url = event.notification?.data?.url || "./";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
      for (const client of list) {
        if ("focus" in client) {
          client.navigate(url);
          return client.focus();
        }
      }
      return clients.openWindow(url);
    })
  );
});
