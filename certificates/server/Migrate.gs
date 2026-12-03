/* One-time move from the old Google account (Bishoy, 3 Dec 2026). The old "Akhnaton Certificates – Jobs" sheet and its Drive folder are shared with this account;
   migrateFromOld(oldSheetId, oldPhotoFolderId) copies every job file, the History, Roles and Settings, and the device photos into this account's own sheet and folder.
   The old copies are not touched. Run it once from the editor (Run ▸ migrateFromOld after filling the two ids in runMigration). */
function runMigration() { migrateFromOld(PropertiesService.getScriptProperties().getProperty('OLD_SS'), PropertiesService.getScriptProperties().getProperty('OLD_PHOTO_DIR')); }
function migrateFromOld(oldSheetId, oldPhotoDirId) {
  var O = SpreadsheetApp.openById(oldSheetId), s = book(), P = PropertiesService.getScriptProperties(), done = JSON.parse(P.getProperty('MIG_DONE') || '{}'), pmap = JSON.parse(P.getProperty('MIG_PHOTOS') || '{}'), t0 = Date.now();
  /* photos first: new ids replace the old ones inside the jobs */
  if (oldPhotoDirId && !done.photos) { var it = DriveApp.getFolderById(oldPhotoDirId).getFiles(); while (it.hasNext()) { var pf = it.next(); if (pmap[pf.getId()]) continue; var nf = photoDir().createFile(pf.getBlob().setName(pf.getName())); pmap[pf.getId()] = nf.getId(); if (Date.now() - t0 > 240000) { P.setProperty('MIG_PHOTOS', JSON.stringify(pmap)); return 'photos: more to copy – run again'; } }
    P.setProperty('MIG_PHOTOS', JSON.stringify(pmap)); done.photos = 1; P.setProperty('MIG_DONE', JSON.stringify(done)); }
  var J = s.getSheetByName('Jobs'), OJ = O.getSheetByName('Jobs').getDataRange().getValues().slice(1), have = {}, n = 0; rows(J).forEach(function (r) { have[String(r[0])] = 1; });
  for (var i = 0; i < OJ.length; i++) { var r = OJ[i].slice(0, 13); while (r.length < 13) r.push(''); var id = String(r[0]); if (!id || have[id]) continue; var json = '';
    if (r[10]) { try { json = DriveApp.getFileById(r[10]).getBlob().getDataAsString(); } catch (x) { json = ''; } }
    Object.keys(pmap).forEach(function (k) { if (json.indexOf(k) >= 0) json = json.split(k).join(pmap[k]); });
    if (json) { var f = dir().createFile(id + '.json', json, 'application/json'); r[10] = f.getId(); } else r[10] = '';
    J.appendRow(r); have[id] = 1; n++; if (Date.now() - t0 > 300000) return 'jobs: ' + n + ' copied – run again for the rest'; }
  ['History', 'Roles', 'Settings'].forEach(function (nm) { if (done[nm]) return; var os = O.getSheetByName(nm); if (!os) return; var v = os.getDataRange().getValues(); if (!v.length) return;
    var ns = s.getSheetByName(nm) || s.insertSheet(nm); ns.clear(); ns.getRange(1, 1, v.length, v[0].length).setValues(v); done[nm] = 1; });
  P.setProperty('MIG_DONE', JSON.stringify(done)); return 'done: ' + n + ' jobs, photos ' + Object.keys(pmap).length; }
