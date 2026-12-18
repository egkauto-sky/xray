try{importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:"AIzaSyD9rP8Q-6AnAry4e7o74U2dEP8sb9AGKZg",authDomain:"jeonjataek-alarm.firebaseapp.com",projectId:"jeonjataek-alarm",storageBucket:"jeonjataek-alarm.firebasestorage.app",messagingSenderId:"458890503314",appId:"1:458890503314:web:5dbe35954d03cfa1dc324b"});
firebase.messaging().onBackgroundMessage(p=>{const d=p.data||{};return self.registration.showNotification(d.title||'세관전자택 수하물검색',{body:d.body||'',icon:'icon-192.png',requireInteraction:true,data:{url:d.url||self.registration.scope}})})}catch(e){}
self.addEventListener('notificationclick',e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.url)||self.registration.scope;e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l)if(c.url.indexOf(u)===0&&'focus' in c)return c.focus();return clients.openWindow(u)}))});
const C='xray-v10',F=['./','./index.html','./manifest.webmanifest','./icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>c.put(u,r))))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))))});
