/* Calibration Akhnaton – one-time move of this browser's saved data from the old address (3 Dec 2026).
   The old address opens this page with #akhmove and hands over its saved data (settings, invoice drafts, local jobs, photos)
   by postMessage; it is written here once, then the app starts normally. Nothing is sent anywhere else. */
(function () {
  var OLD = 'https://bishoyloza-sketch.github.io';
  if (location.hash.indexOf('#akhmove') !== 0 || !window.opener) return;
  try { window.stop(); } catch (e) {}
  var box = document.createElement('div');
  box.style.cssText = 'position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:#13294b;color:#fff;font:600 20px system-ui,sans-serif;direction:rtl;text-align:center;padding:24px;z-index:99999';
  box.textContent = 'جارٍ نقل بياناتك المحفوظة إلى الرابط الجديد…';
  (document.body || document.documentElement).appendChild(box);
  var done = function (msg) { box.textContent = msg; setTimeout(function () { location.replace(location.pathname); }, 1200); };
  var putIdb = function (name, stores) { return new Promise(function (ok) {
    var names = Object.keys(stores || {}); if (!names.length) return ok();
    var r = indexedDB.open(name, 1);
    r.onupgradeneeded = function () { names.forEach(function (s) { if (!r.result.objectStoreNames.contains(s)) r.result.createObjectStore(s); }); };
    r.onerror = function () { ok(); };
    r.onsuccess = function () { var db = r.result, have = names.filter(function (s) { return db.objectStoreNames.contains(s); });
      if (!have.length) { db.close(); return ok(); }
      var t = db.transaction(have, 'readwrite');
      have.forEach(function (s) { var st = t.objectStore(s), kv = stores[s] || {}; (kv.keys || []).forEach(function (k, i) { st.put(kv.vals[i], k); }); });
      t.oncomplete = function () { db.close(); ok(); }; t.onerror = function () { db.close(); ok(); }; }; }); };
  window.addEventListener('message', function (e) {
    if (e.origin !== OLD || !e.data || e.data.t !== 'akhmove-data') return;
    var d = e.data, n = 0;
    try { Object.keys(d.ls || {}).forEach(function (k) { localStorage.setItem(k, d.ls[k]); n++; }); } catch (x) {}
    var dbs = d.idb || {};
    Object.keys(dbs).reduce(function (p, name) { return p.then(function () { return putIdb(name, dbs[name]); }); }, Promise.resolve()).then(function () {
      try { localStorage.setItem('akh.movedIn', new Date().toISOString()); } catch (x) {}
      try { e.source.postMessage({ t: 'akhmove-done', n: n }, OLD); } catch (x) {}
      done('تمّ نقل بياناتك ✓');
    });
  });
  try { window.opener.postMessage({ t: 'akhmove-ready' }, OLD); } catch (e) { done('تعذّر الاتصال بالرابط القديم'); }
  setTimeout(function () { if (!localStorage.getItem('akh.movedIn')) done('لم تصل بيانات من الرابط القديم'); }, 20000);
})();
