#!/bin/bash
# copy the current app into /tmp/srv/c and expose its inner functions for the regression run
rm -rf /tmp/srv/c && cp -r /home/claude/calibrationakhnatontrade.github.io/certificates /tmp/srv/c
python3 - <<'P'
s=open('/tmp/srv/c/app.js').read()
s=s.replace("var CFG = window.APP_CONFIG || {};","var CFG = window.APP_CONFIG || {}; setTimeout(function(){ window.__T = { findOldCert: findOldCert, LOC: LOC, S: S, CIX: typeof CIX!=='undefined'?CIX:null, cixRun: typeof cixRun!=='undefined'?cixRun:null, cixHits: typeof cixHits!=='undefined'?cixHits:null, oldFileItems: oldFileItems, readingsSheet: readingsSheet, newItem: newItem, saveProjects: saveProjects, isTimer: isTimer, renderSetPage: renderSetPage, dfmtSet: dfmtSet, calShow: calShow, selDatesSheet: selDatesSheet, pallDateSheet: pallDateSheet, LSx: LS, eqExport: eqExport, devFill: devFill, eqDiffs: eqDiffs, EQ: EQ, eqDiffSheet: eqDiffSheet, libOpenPage: libOpenPage, renderLib: renderLib, resAsk: resAsk, libPop: libPop, dsLibSheet: dsLibSheet, libEd: libEd, libSee: libSee, renderLaunch: renderLaunch, poSheet: poSheet, poHeal: poHeal, prMode: prMode, genDefaults: genDefaults, dupBanner: dupBanner, dupFind: dupFind, intervalMonths: intervalMonths, poRead: poRead, poParse: poParse, anyPages: typeof anyPages!=='undefined'?anyPages:null, misList: misList, calRangeText: calRangeText, tCertEd: typeof tCertEd!=='undefined'?tCertEd:null, render: render, normItem: typeof normItem!=='undefined'?normItem:null }; }, 0);",1)
open('/tmp/srv/c/app.js','w').write(s)
P
