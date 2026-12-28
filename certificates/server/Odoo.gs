/* Akhnaton Certificates – Odoo link (same Apps Script project as Jobs.gs)
   The browser cannot talk to Odoo directly (Odoo does not allow other sites), so the jobs server calls it.
   The API key is kept here in the Script Properties only – it is never sent back to the program.
   Only these are allowed: reading products, customers, price lists, payment terms and taxes,
   and creating a sale.order (always a draft quotation) or a draft customer invoice (account.move, never posted). Nothing in Odoo is edited or deleted. */
var ODOO_READ = { 'product.product': 1, 'res.partner': 1, 'product.pricelist': 1, 'account.payment.term': 1, 'account.tax': 1, 'sale.order': 1, 'account.move': 1, 'sale.order.line': 1, 'stock.picking': 1 }; /* server v7: order lines and deliveries can be read – the app shows Delivered / Quantity of goods (Bishoy, 28 Dec 2026) */
var ODOO_RM = { search_read: 1, read: 1, name_search: 1, search_count: 1 };

/* the Calibration department's Odoo ids (read from Odoo, order S06612, 2 Dec 2026) */
var CAL_ODOO = { so: { user_id: 30 /* Bishoy Ghobrial */, team_id: 8 /* Calibration */, warehouse_id: 3 /* Calibration */, analytic_account_id: 35 /* Calibration */, pricelist_id: 4 /* Calibration Price List (EGP) */, payment_term_id: 14 /* 120 DAYS – replaced by calTerm(): 60 DAYS */ } };
/* v1113: our payment terms are always 60 DAYS (Bishoy, 23 Dec 2026) – found in Odoo by name once and kept */
/* v1115: like every older calibration order and invoice – Immediate Payment (Bishoy, 23 Dec 2026) */
function calTerm() { var P = PropertiesService.getScriptProperties(), v = +P.getProperty('TERM_IMM'); if (v) return v; var R = odooKw('account.payment.term', 'search_read', [[['name', '=', 'Immediate Payment']]], { fields: ['id'], limit: 1 }) || []; var t = R[0] ? R[0].id : 1; P.setProperty('TERM_IMM', String(t)); return t; }
function odooCfg() { var c = {}; try { c = JSON.parse(PropertiesService.getScriptProperties().getProperty('ODOO_CFG') || '{}'); } catch (x) {} return c; }
function odooRpc(url, service, method, args) {
  var r = UrlFetchApp.fetch(String(url).replace(/\/+$/, '') + '/jsonrpc', { method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    payload: JSON.stringify({ jsonrpc: '2.0', method: 'call', id: 1, params: { service: service, method: method, args: args } }) });
  var t = r.getContentText(), j = null; try { j = JSON.parse(t); } catch (x) { throw new Error('Odoo answered ' + r.getResponseCode() + ': ' + t.slice(0, 200)); }
  if (j.error) throw new Error((j.error.data && j.error.data.message) || j.error.message || 'Odoo error');
  return j.result; }
function odooUid(force) { var P = PropertiesService.getScriptProperties(), c = odooCfg(), k = P.getProperty('ODOO_KEY');
  if (!k || !c.url || !c.db || !c.login) throw new Error('Odoo link is not set up yet');
  var u = +P.getProperty('ODOO_UID') || 0; if (u && !force) return u;
  u = odooRpc(c.url, 'common', 'authenticate', [c.db, c.login, k, {}]);
  if (!u) throw new Error('Odoo refused the login – check the e-mail, the database name and the API key'); P.setProperty('ODOO_UID', String(u)); return u; }
function odooKw(model, method, args, kw) { var c = odooCfg(), u = odooUid(); return odooRpc(c.url, 'object', 'execute_kw', [c.db, u, PropertiesService.getScriptProperties().getProperty('ODOO_KEY'), model, method, args || [], kw || {}]); }

function odooOp(b) { var P = PropertiesService.getScriptProperties();
  /* the files of the unpaid invoices (e-invoice, our Excel invoice as PDF, PO, letter) – kept in Drive so every phone and laptop can open them; the laptop linked to SharePoint puts them here and takes away the ones that are paid (Bishoy, 8 Dec 2026) */
  if (b.op === 'odooUnpList') { var it = unpDir().getFiles(), L = []; while (it.hasNext()) { var f = it.next(); L.push({ n: f.getName(), id: f.getId(), s: f.getSize(), t: f.getLastUpdated().getTime() }); } return { ok: true, files: L }; }
  if (b.op === 'odooUnpPut') { var nm = String(b.name || '').replace(/[\\\/:*?"<>|]+/g, ' ').slice(0, 140); if (!nm || !b.b64) return { error: 'name and file are needed' }; var ex = unpDir().getFilesByName(nm); while (ex.hasNext()) ex.next().setTrashed(true);
    var nf = unpDir().createFile(Utilities.newBlob(Utilities.base64Decode(String(b.b64)), String(b.mime || 'application/pdf'), nm)); return { ok: true, id: nf.getId() }; }
  if (b.op === 'odooUnpGet') { var g = DriveApp.getFileById(String(b.id)), inD = false, pi = g.getParents(), dId = unpDir().getId(); while (pi.hasNext()) if (pi.next().getId() === dId) inD = true; if (!inD) return { error: 'not an unpaid invoice file' };
    return { ok: true, b64: Utilities.base64Encode(g.getBlob().getBytes()), mime: g.getMimeType(), name: g.getName() }; }
  if (b.op === 'odooUnpDel') { var keys = {}; (b.keys || []).forEach(function (k) { keys[String(k)] = 1; }); var it2 = unpDir().getFiles(), n = 0; while (it2.hasNext()) { var f2 = it2.next(); if (keys[f2.getName().split(' __ ')[0]]) { f2.setTrashed(true); n++; } } return { ok: true, n: n }; }
  if (b.op === 'odooSet') { var c = b.cfg || {}; P.setProperty('ODOO_CFG', JSON.stringify({ url: String(c.url || ''), db: String(c.db || ''), login: String(c.login || '') }));
    if (b.k) P.setProperty('ODOO_KEY', String(b.k)); P.deleteProperty('ODOO_UID'); return odooTest(); }
  if (b.op === 'odooTest') return odooTest();
  if (b.op === 'odooRead') { if (!ODOO_READ[b.model] || !ODOO_RM[b.method]) return { error: 'not allowed' }; return { ok: true, r: odooKw(b.model, b.method, b.args, b.kw) }; }
  if (b.op === 'odooQuote') { var v = b.vals || {}; if (!v.partner_id || !(v.order_line || []).length) return { error: 'customer and lines are needed' };
    var ok = { partner_id: 1, pricelist_id: 1, payment_term_id: 1, client_order_ref: 1, /* no note: Odoo puts the company's terms text, as on every older order */ validity_date: 1, date_order: 1, order_line: 1, user_id: 1, team_id: 1, warehouse_id: 1, analytic_account_id: 1 }, vals = {};
    Object.keys(v).forEach(function (k) { if (ok[k]) vals[k] = v[k]; });
    /* our department's choices on every order (Bishoy, 2 Dec 2026): Salesperson Bishoy Ghobrial · Sales Team Calibration · Warehouse Calibration · Analytic Account Calibration · Calibration Price List (EGP) · 120 DAYS unless the customer has its own terms */
    Object.keys(CAL_ODOO.so).forEach(function (k) { vals[k] = CAL_ODOO.so[k]; }); /* every calibration order carries the department's own choices – never the customer's 120 days */ vals.payment_term_id = calTerm();
    vals.order_line = v.order_line.map(function (l) { var x = l[2] || {}; return [0, 0, { product_id: +x.product_id, name: String(x.name || ''), product_uom_qty: +x.product_uom_qty || 1, price_unit: +x.price_unit || 0, tax_id: [[6, 0, (x.tax_ids || []).map(Number)]] }]; });
    var id = odooKw('sale.order', 'create', [vals]), rec = odooKw('sale.order', 'read', [[id], ['name', 'amount_untaxed', 'amount_total', 'state', 'payment_term_id', 'user_id', 'team_id', 'pricelist_id', 'warehouse_id']]);
    return { ok: true, id: id, rec: rec && rec[0] }; }
  /* a draft customer invoice (account.move) – made from the app's invoice draft; never posted here, Bishoy posts it inside Odoo (2 Dec 2026) */
  if (b.op === 'odooInvoice') { var I = b.inv || {}; if (!I.partner_id || !(I.lines || []).length) return { error: 'customer and lines are needed' };
    var jr = odooKw('account.journal', 'search_read', [[['code', '=', String(I.journal || 'CLINV')], ['type', '=', 'sale']]], { fields: ['id'], limit: 1 });
    var mv = { move_type: 'out_invoice', partner_id: +I.partner_id, ref: String(I.ref || ''), invoice_line_ids: I.lines.map(function (l) { return [0, 0, { product_id: +l.product_id, name: String(l.name || ''), quantity: +l.quantity || 1, price_unit: +l.price_unit || 0, tax_ids: [[6, 0, (l.tax_ids || []).map(Number)]] }]; }) };
    if (I.invoice_date) mv.invoice_date = String(I.invoice_date).slice(0, 10); if (jr && jr[0]) mv.journal_id = jr[0].id;
    mv.invoice_user_id = CAL_ODOO.so.user_id; mv.team_id = CAL_ODOO.so.team_id; mv.invoice_payment_term_id = calTerm();
    var id2; try { mv.invoice_line_ids.forEach(function (l) { l[2].analytic_distribution = {}; l[2].analytic_distribution[String(CAL_ODOO.so.analytic_account_id)] = 100; }); id2 = odooKw('account.move', 'create', [mv]); }
    catch (e1) { mv.invoice_line_ids.forEach(function (l) { delete l[2].analytic_distribution; l[2].analytic_account_id = CAL_ODOO.so.analytic_account_id; }); id2 = odooKw('account.move', 'create', [mv]); } /* Odoo 16+ analytic_distribution, older analytic_account_id */
    var r2 = odooKw('account.move', 'read', [[id2], ['name', 'amount_untaxed', 'amount_total', 'state']]);
    return { ok: true, id: id2, rec: r2 && r2[0] }; }
  /* v1112: the draft invoice made FROM the sales order (Bishoy, 23 Dec 2026): confirm the order if it is still a quotation, run Odoo's own "Create invoice" (regular invoice), then put our invoice date, reference and the CLINV journal on the draft. Never posted here – the accounts post it. */
  if (b.op === 'odooSoInvoice') { var sid = +b.so_id; if (!sid) return { error: 'sales order is needed' };
    var so = odooKw('sale.order', 'read', [[sid], ['name', 'state', 'invoice_ids']]); so = so && so[0]; if (!so) return { error: 'sales order not found' };
    var before = so.invoice_ids || [];
    if (before.length) { var ex = odooKw('account.move', 'read', [before, ['name', 'state', 'move_type']]).filter(function (m) { return m.move_type === 'out_invoice' && m.state !== 'cancel'; }); if (ex.length) return { ok: true, id: ex[0].id, rec: ex[0], already: 1 }; }
    if (so.state === 'draft' || so.state === 'sent') odooKw('sale.order', 'action_confirm', [[sid]]);
    /* v1113: our calibration products are services invoiced on delivered quantities – the work is done, so the delivered quantity is set to the ordered one first (as in Odoo by hand), otherwise Odoo says 'There is nothing to invoice' */
    /* server v7: only services (delivered by hand, qty_delivered_method 'manual') get their delivered quantity set; goods (delivered by the store – 'stock_move') are never touched, and no invoice is made while the store has not delivered them (Bishoy, 28 Dec 2026) */
    var OL = []; try { OL = odooKw('sale.order.line', 'search_read', [[['order_id', '=', sid]]], { fields: ['id', 'product_uom_qty', 'qty_delivered', 'display_type', 'qty_delivered_method'] }) || []; } catch (e7) { OL = []; }
    var notDel = OL.filter(function (l) { return !l.display_type && l.qty_delivered_method === 'stock_move' && (+l.qty_delivered || 0) < (+l.product_uom_qty || 0); });
    if (notDel.length) return { error: 'not delivered: the store has not delivered ' + so.name + ' in Odoo yet (' + notDel.map(function (l) { return (+l.qty_delivered || 0) + ' / ' + (+l.product_uom_qty || 0); }).join(', ') + ') – the order is confirmed, so the store can deliver it now; make the draft invoice after the delivery', confirmed: 1, so: so.name };
    try { OL.forEach(function (l) { if (!l.display_type && l.qty_delivered_method !== 'stock_move' && (+l.qty_delivered || 0) < (+l.product_uom_qty || 0)) odooKw('sale.order.line', 'write', [[l.id], { qty_delivered: l.product_uom_qty }]); }); } catch (e6) {}
    var ctx = { context: { active_model: 'sale.order', active_ids: [sid], active_id: sid } };
    var wz = odooKw('sale.advance.payment.inv', 'create', [{ advance_payment_method: 'delivered' }], ctx);
    odooKw('sale.advance.payment.inv', 'create_invoices', [[wz]], ctx);
    var so2 = odooKw('sale.order', 'read', [[sid], ['invoice_ids']]), ids = ((so2 && so2[0] && so2[0].invoice_ids) || []).filter(function (x) { return before.indexOf(x) < 0; });
    if (!ids.length) return { error: 'Odoo made no invoice from ' + so.name + ' – open it in Odoo and press Create invoice' };
    var mid = ids[ids.length - 1], up = { invoice_payment_term_id: calTerm(), invoice_user_id: CAL_ODOO.so.user_id, team_id: CAL_ODOO.so.team_id }; if (b.invoice_date) up.invoice_date = String(b.invoice_date).slice(0, 10); if (b.ref) up.ref = String(b.ref);
    try { odooKw('account.move', 'write', [[mid], up]); } catch (e3) { try { delete up.team_id; odooKw('account.move', 'write', [[mid], up]); } catch (e5) {} }
    try { var jr2 = odooKw('account.journal', 'search_read', [[['code', '=', 'CLINV'], ['type', '=', 'sale']]], { fields: ['id'], limit: 1 }); if (jr2 && jr2[0]) odooKw('account.move', 'write', [[mid], { journal_id: jr2[0].id }]); } catch (e4) {}
    var r3 = odooKw('account.move', 'read', [[mid], ['name', 'state', 'amount_untaxed', 'amount_total', 'journal_id']]);
    return { ok: true, id: mid, rec: r3 && r3[0] }; }
  /* v1115: put right an order the app made (reference / payment terms / the company's terms text) – only our own orders, only these three fields */
  if (b.op === 'odooSoSet') { var o = odooKw('sale.order', 'read', [[+b.id], ['user_id', 'name']]); o = o && o[0]; if (!o || !o.user_id || o.user_id[0] !== CAL_ODOO.so.user_id) return { error: 'not one of our orders' };
    var w = {}; if (b.ref != null) w.client_order_ref = String(b.ref); if (b.term) w.payment_term_id = calTerm(); if (b.noteFrom) { var src = odooKw('sale.order', 'read', [[+b.noteFrom], ['note', 'user_id']]); if (src && src[0] && src[0].user_id && src[0].user_id[0] === CAL_ODOO.so.user_id) w.note = src[0].note; }
    odooKw('sale.order', 'write', [[+b.id], w]); var r4 = odooKw('sale.order', 'read', [[+b.id], ['name', 'client_order_ref', 'payment_term_id']]); return { ok: true, rec: r4 && r4[0] }; }
  return { error: 'unknown odoo op' }; }
function odooTest() { var c = odooCfg(), has = !!PropertiesService.getScriptProperties().getProperty('ODOO_KEY'), o = { ok: true, cfg: c, hasKey: has };
  try { o.version = odooRpc(c.url, 'common', 'version', []).server_version; } catch (x) { o.err = String(x.message || x); return o; }
  if (!has) { o.err = 'No API key yet'; return o; }
  try { o.uid = odooUid(true); var me = odooKw('res.users', 'read', [[o.uid], ['name']]); o.name = me && me[0] && me[0].name; } catch (x) { o.err = String(x.message || x); }
  return o; }
function unpDir() { var P = PropertiesService.getScriptProperties(), id = P.getProperty('UNP_DIR'); if (id) { try { return DriveApp.getFolderById(id); } catch (x) {} }
  var f = dir().createFolder('Unpaid invoices'); P.setProperty('UNP_DIR', f.getId()); return f; }
