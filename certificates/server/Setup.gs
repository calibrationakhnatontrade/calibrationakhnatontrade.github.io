/* Calibration Akhnaton – one-time move from bishoy.loza@gmail.com (3 Dec 2026).
   The old Akhnaton files were shared with this account; moveAll() copies them into one Drive folder "Calibration Akhnaton"
   (all names start with "Calibration Akhnaton"), then copies every job, its history and the device photos (migrateFromOld).
   Nothing on the old account is changed. Run moveAll from the editor; run it again if it says "run again". */
var OLD = { jobsSheet: '1RvUPVILegi33Rlnh5Q5tkD1BppjiQOuRkhiBvC1YipM', photos: '1WBesbki7KkUIsWK4-yCtu58dI9AL3uCT',
  devSheet: '17Ge4w5MyfBuqUSXEo3GDcwcSRbi0wrrXCJzzdnBWdUc', dsSheet: '1DZYPtGAC5HW2KK2pccTjE4JBx4gBpLpG6v8zcIPKjOE' };
function rootDir() { var P = PropertiesService.getScriptProperties(), id = P.getProperty('ROOT'); if (id) { try { return DriveApp.getFolderById(id); } catch (x) {} }
  var f = DriveApp.createFolder('Calibration Akhnaton'); P.setProperty('ROOT', f.getId()); return f; }
function sub(name) { var r = rootDir(), it = r.getFoldersByName(name); return it.hasNext() ? it.next() : r.createFolder(name); }
function copyOnce(key, srcId, newName, dest) { var P = PropertiesService.getScriptProperties(), have = P.getProperty(key); if (have) return have;
  var c = DriveApp.getFileById(srcId).makeCopy(newName, dest); P.setProperty(key, c.getId()); return c.getId(); }
function copyTree(src, dest, t0) { var it = src.getFiles(); while (it.hasNext()) { var f = it.next(); if (dest.getFilesByName(f.getName()).hasNext()) continue; f.makeCopy(f.getName(), dest); if (Date.now() - t0 > 280000) return false; }
  var fi = src.getFolders(); while (fi.hasNext()) { var s = fi.next(), dl = dest.getFoldersByName(s.getName()), d = dl.hasNext() ? dl.next() : dest.createFolder(s.getName()); if (!copyTree(s, d, t0)) return false; } return true; }
function sharedByName(name, folder) { var it = folder ? DriveApp.getFoldersByName(name) : DriveApp.getFilesByName(name), me = Session.getEffectiveUser().getEmail();
  while (it.hasNext()) { var x = it.next(); try { if (x.getOwner() && x.getOwner().getEmail() !== me) return x; } catch (e) {} } return null; }
function moveAll() { var P = PropertiesService.getScriptProperties(), t0 = Date.now(), root = rootDir(), out = [];
  /* 1. this server's own sheet and folders go inside the root folder, with the new names */
  var s = book(); s.rename('Calibration Akhnaton – Jobs'); DriveApp.getFileById(s.getId()).moveTo(root); dir().setName('Calibration Akhnaton – Jobs files'); dir().moveTo(root); photoDir();
  /* 2. the devices data and the datasheets data (each server gets its new id in its own Script Properties) */
  out.push('DEVICES_SHEET=' + copyOnce('NEW_DEV_SHEET', OLD.devSheet, 'Calibration Akhnaton – Devices data', root));
  out.push('DATASHEETS_SHEET=' + copyOnce('NEW_DS_SHEET', OLD.dsSheet, 'Calibration Akhnaton – Datasheets', root));
  /* 3. the other Akhnaton documents */
  var docs = sub('Documents');
  ['Akhenaton - Kempinski Calibration Cover', 'EVA_Pharma_-_Water_treatment_QA_-_items', 'تقرير شهادات المعايرة المحدثة 2026 Cycle', 'شهادات المعايرة المحدثة بالكامل لعام 2026'].forEach(function (n) {
    if (docs.getFilesByName(n).hasNext()) return; var f = sharedByName(n, false); if (f) f.makeCopy(n, docs); else out.push('not found: ' + n); });
  var dt = sharedByName('Akhnaton Device Tracker', true); if (dt && !P.getProperty('DT_DONE')) { if (!copyTree(dt, sub('Devices files'), t0)) return 'Devices files: more to copy – run again'; P.setProperty('DT_DONE', '1'); }
  /* 4. the jobs, history, roles and device photos */
  P.setProperty('OLD_SS', OLD.jobsSheet); P.setProperty('OLD_PHOTO_DIR', OLD.photos);
  var m = migrateFromOld(OLD.jobsSheet, OLD.photos); out.push('JOBS: ' + m);
  Logger.log(out.join('\n')); return out.join('\n'); }
