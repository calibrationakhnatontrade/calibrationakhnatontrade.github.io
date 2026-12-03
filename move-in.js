/* Calibration Akhnaton – one-time move of this browser's saved data from the old address (3 Dec 2026).
   The old address forwards here once with #akhmove=<gzip+base64 of its saved settings, drafts and local jobs>.
   The # part never leaves the browser; it is removed from the address at once, written here, then the app starts normally. */
(function () {
  var h = location.hash;
  if (h.indexOf('#akhmove=') !== 0) return;
  try { window.stop(); } catch (e) {}
  try { history.replaceState(null, '', location.pathname); } catch (e) {}
  var box = document.createElement('div');
  box.style.cssText = 'position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:#13294b;color:#fff;font:600 20px system-ui,sans-serif;direction:rtl;text-align:center;padding:24px;z-index:99999';
  box.textContent = 'جارٍ نقل بياناتك المحفوظة إلى الرابط الجديد…';
  (document.body || document.documentElement).appendChild(box);
  var done = function (msg) { box.textContent = msg; setTimeout(function () { location.replace(location.pathname); }, 900); };
  var putProj = function (str) { return new Promise(function (ok) { if (!str) return ok();
    var r = indexedDB.open('akhc-store', 1); r.onupgradeneeded = function () { if (!r.result.objectStoreNames.contains('kv')) r.result.createObjectStore('kv'); };
    r.onerror = function () { ok(); };
    r.onsuccess = function () { var db = r.result, t = db.transaction('kv', 'readwrite'); t.objectStore('kv').put(str, 'projects'); t.oncomplete = function () { db.close(); ok(); }; t.onerror = function () { db.close(); ok(); }; }; }); };
  try {
    if (localStorage.getItem('akh.movedIn')) return done('بياناتك منقولة من قبل ✓');
    var b64 = h.slice(9).replace(/-/g, '+').replace(/_/g, '/'); while (b64.length % 4) b64 += '=';
    var bin = atob(b64), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text().then(function (txt) {
      var p = JSON.parse(txt), ls = p.ls || {};
      Object.keys(ls).forEach(function (k) { try { localStorage.setItem(k, ls[k]); } catch (e) {} });
      if (p.projects) { try { localStorage.setItem('akhc.projIdb', '1'); } catch (e) {} }
      return putProj(p.projects);
    }).then(function () { try { localStorage.setItem('akh.movedIn', new Date().toISOString()); } catch (e) {} done('تمّ نقل بياناتك ✓'); },
      function () { done('تعذّر نقل البيانات – يفتح البرنامج الآن'); });
  } catch (e) { done('تعذّر نقل البيانات – يفتح البرنامج الآن'); }
})();
