/* =====================================================================
   TÀI KHOẢN DEMO DÀNH CHO GIÁM KHẢO
   - Vào bằng: link …/?giamkhao=1  hoặc  🔐 Quản trị → đăng nhập bằng tài khoản dưới đây.
   - Một tài khoản dùng được cả 4 vai: học sinh, giáo viên, quản trị trường, quản trị tổng.
   - AN TOÀN: đây là bản chạy thử tách riêng. Khi bật, mọi lệnh gửi tới Firebase được xử lí
     bằng dữ liệu giả lập ngay trong trình duyệt, KHÔNG đọc và KHÔNG ghi dữ liệu thật của các
     trường (chỉ đọc con số lượt truy cập); dữ liệu đang lưu trên máy (kết quả, danh sách lớp…) cũng không bị đụng tới.
     Vì vậy mật khẩu để công khai ở đây không mở được quyền nào trên hệ thống thật.
   - Đổi tên đăng nhập / mật khẩu: sửa 2 dòng TK, MK. Tắt chức năng: đổi BAT thành false.
   File này phải nạp ngay sau js/cau-hinh.js và trước các file khác.
   ===================================================================== */
(function () {
  const BAT = true, TK = 'giamkhao', MK = 'GiamKhao2026';
  const CO = 'GK_DEMO', DL = 'GK_DEMO_DB', VT = 'GK_DEMO_VAI', NHO = 'GKLS:', NHOS = 'GKSS:';
  const ss = window.sessionStorage, P = Storage.prototype;
  const G0 = { get: P.getItem, set: P.setItem, del: P.removeItem };
  const doc = k => { try { return G0.get.call(ss, k); } catch (_) { return null; } }, ghi = (k, v) => { try { G0.set.call(ss, k, v); return true; } catch (_) { return false; } };
  const q = new URLSearchParams(location.search);
  const doiLui = f => { const h = Date.now() + 2000, tai = () => { if (typeof NAV !== 'undefined' && (NAV.hen || NAV.cho || NAV.sau) && Date.now() < h) return setTimeout(tai, 40); f(); }; setTimeout(tai, 40); };
  const GK = window.GK = {
    on: false, TK,
    laTen: em => BAT && String(em || '').trim().toLowerCase() === TK,
    laTK: (em, pw) => GK.laTen(em) && pw === MK,
    vao() { if (GK.on) return bangVai(); ghi(CO, '1'); // cửa sổ đăng nhập vừa đóng: đợi trình duyệt lùi lịch sử xong rồi mới tải lại, nếu không lệnh tải lại bị huỷ
      doiLui(() => location.reload()); }
  };
  if (!BAT) return;
  /* Đang ở vai Học sinh mà bấm 🔐 Quản trị: vào thẳng vai Quản trị tổng, không bắt đăng nhập lại */
  GK.quanTri = () => { if (!GK.on || (doc(VT) || 'hs') !== 'hs') return false; doiVai('tong'); return true; };
  if (q.get('giamkhao') === '1') {
    ghi(CO, '1'); q.delete('giamkhao'); const s = q.toString();
    try { history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + location.hash); } catch (_) {}
  }
  if (doc(CO) !== '1') return;
  GK.on = true;

  /* ---------- 1. Tách riêng bộ nhớ trình duyệt: bản demo có ngăn riêng, mất khi đóng thẻ ---------- */
  const khoa = (o, k) => (o === ss ? NHOS : NHO) + k;
  P.getItem = function (k) { return G0.get.call(ss, khoa(this, k)); };
  P.setItem = function (k, v) { return G0.set.call(ss, khoa(this, k), v); };
  P.removeItem = function (k) { return G0.del.call(ss, khoa(this, k)); };
  const xoaDemo = tatCa => { for (const k of Object.keys(ss)) if (k.startsWith(NHO) || k.startsWith(NHOS) || k === DL || k === VT || (tatCa && k === CO)) G0.del.call(ss, k); };

  /* ---------- 2. Cấu hình giả: không còn apiKey / dự án thật trong bản demo ---------- */
  const TONG = 'quantritong@demo.khtn6';
  const FB_THAT = (window.APP_CFG && window.APP_CFG.fb) || {}; // chỉ dùng để ĐỌC số lượt truy cập thật
  const URL_WEB = (window.APP_CFG && window.APP_CFG.pubUrl) || '';
  window.APP_CFG = Object.assign({}, window.APP_CFG, { backend: 'firebase', sheetUrl: '', fb: { apiKey: 'DEMO', projectId: 'demo-giam-khao', super: TONG }, pubUrl: URL_WEB });
  window.GV_BANK_EMB = null; window.ROSTER_EMB = [];

  const VAI = {
    hs: { ten: 'Học sinh', i: '👨‍🎓', mo: 'Thí nghiệm ảo, luyện tập, kiểm tra online, xem điểm và vị thứ.' },
    gv: { ten: 'Giáo viên', i: '👩‍🏫', uid: 'gk-gv', email: 'giaovien@demo.khtn6', name: 'Giáo viên Demo', role: 'teacher', school: 's_demo_a', mo: 'Xem kết quả của trường, đăng đề Word/PDF, danh sách học sinh, mã làm bài, chấm bằng thẻ tương tác, phát đề bằng QR.' },
    qt: { ten: 'Quản trị trường', i: '⭐', uid: 'gk-qt', email: 'quantritruong@demo.khtn6', name: 'Quản trị trường Demo', role: 'school_admin', school: 's_demo_a', mo: 'Quyền giáo viên, thêm duyệt / thu hồi tài khoản giáo viên và xoá kết quả của trường.' },
    tong: { ten: 'Quản trị tổng', i: '🛡', uid: 'gk-tong', email: TONG, name: 'Quản trị tổng Demo', role: 'super', school: '*', mo: 'Toàn quyền: mọi trường, danh sách trường và giáo viên, đặt quản trị trường, cài đặt chung, kết nối máy chủ.' }
  };

  /* ---------- 3. Máy chủ giả lập (thay Firebase) ---------- */
  let DB = null, napP = null, hen = null, dem = 0;
  const luu = () => { clearTimeout(hen); hen = setTimeout(luuNgay, 150); };
  const luuNgay = () => { clearTimeout(hen); if (DB && !GK._bo && !ghi(DL, JSON.stringify(DB))) console.warn('Demo: bộ nhớ thẻ đã đầy – dữ liệu mới chỉ giữ tới khi tải lại trang'); };
  window.addEventListener('pagehide', luuNgay);
  const gio = () => new Date(Date.now()).toISOString().replace('Z', String(++dem % 1000).padStart(3, '0') + 'Z');
  const dat = (p, f) => { DB.d[p] = { f, t: gio() }; };
  const val = f => { const o = {}; Object.keys(f || {}).forEach(k => o[k] = CITY.dec(f[k])); return o; };
  const ra = p => ({ name: 'projects/demo-giam-khao/databases/(default)/documents/' + p, fields: DB.d[p].f, updateTime: DB.d[p].t });
  const tra = (code, j) => new Response(JSON.stringify(j), { status: code, headers: { 'Content-Type': 'application/json' } });
  const loi = (code, status) => tra(code, { error: { code, status, message: status } });
  const nap = () => napP || (napP = (async () => {
    try { DB = JSON.parse(doc(DL) || 'null'); } catch (_) { DB = null; }
    if (!DB) { DB = { d: {}, acc: {} }; await gieoDuLieu(); luuNgay(); }
  })());

  /* Phân quyền giống luật bảo mật thật (firestore.rules), để giám khảo thấy đúng giới hạn của từng vai */
  function duocPhep(uid, viec, path, moi) {
    const [c, id] = path.split('/'), u = DB.d['users/' + uid] ? val(DB.d['users/' + uid].f) : null, sup = uid === VAI.tong.uid;
    if (sup) return true;
    const cu = DB.d[path] ? val(DB.d[path].f) : null, gv = !!(u && u.approved), cua = s => gv && s === u.school, qt = s => cua(s) && u.role === 'school_admin';
    const o = cu || moi || {};
    if (viec === 'read') {
      if (c === 'results') return gv && (o.school === u.school || o.examSchool === u.school);
      if (c === 'users') return id === uid || qt(o.school);
      if (c === 'lopthe' || c === 'live') return cua(o.school);
      return c !== 'dirmail';
    }
    if (c === 'stats') return viec !== 'delete';
    if (c === 'results') return viec === 'create' || (viec === 'delete' && !!cu && (qt(cu.examSchool) || qt(cu.school) || (gv && cu.examOwner === uid)));
    if (c === 'board') return viec === 'create' || (viec === 'delete' && gv);
    if (c === 'claims') return viec === 'create' && moi.uid === uid && !!DB.d['dir/' + id];
    if (c === 'users') {
      if (viec === 'create') return id === uid && moi.role === 'teacher' && moi.approved === false;
      if (viec !== 'update' || !cu) return false;
      const doi = Object.keys(moi).filter(k => JSON.stringify(moi[k]) !== JSON.stringify(cu[k]));
      return (qt(cu.school) && id !== uid && doi.every(k => ['approved', 'approvedBy'].includes(k)))
        || (id === uid && doi.every(k => ['mustChange', 'approved', 'approvedBy', 'lastLogin'].includes(k)) && (!doi.includes('approved') || (DB.d['claims/' + cu.dirId] && val(DB.d['claims/' + cu.dirId].f).uid === uid)));
    }
    if (c === 'roster') return cua(id);
    if (['exams', 'exambank', 'lopthe', 'live'].includes(c)) return cua(o.school) && (!moi || moi.school === undefined || moi.school === o.school);
    return false; // schools, dir, dirmail, config: chỉ quản trị tổng
  }
  const soSanh = (a, op, b) => op === 'EQUAL' ? a === b : op === 'IN' ? (b || []).includes(a) : op === 'GREATER_THAN_OR_EQUAL' ? a >= b : op === 'LESS_THAN_OR_EQUAL' ? a <= b : false;
  const cap = (uid, email) => ({ localId: uid, email, idToken: 'gk.' + uid, refreshToken: 'gk', expiresIn: '31536000' });

  async function mayChu(url, opt) {
    await nap();
    const u = new URL(url), m = (opt.method || 'GET').toUpperCase(), body = typeof opt.body === 'string' && /^[[{]/.test(opt.body) ? JSON.parse(opt.body) : {};
    const uid = String((opt.headers || {}).Authorization || '').replace(/^Bearer gk\./, '');
    if (u.hostname === 'securetoken.googleapis.com') return loi(400, 'TOKEN_EXPIRED');
    if (u.hostname === 'identitytoolkit.googleapis.com') return taiKhoan(u.pathname.split(':').pop(), body);
    const duoi = decodeURIComponent(u.pathname.split('/documents')[1] || '');
    if (duoi === '/stats/visits') return luotThat();
    if (duoi === ':commit' && (body.writes || []).every(w => w.transform)) return tra(200, {}); // vào demo không làm tăng bộ đếm thật
    if (duoi === ':runQuery') {
      const s = body.structuredQuery, c = s.from[0].collectionId, w = s.where, F = !w ? [] : (w.compositeFilter ? w.compositeFilter.filters : [w]).map(x => x.fieldFilter);
      const kq = Object.keys(DB.d).filter(p => p.startsWith(c + '/') && F.every(f => { const v = DB.d[p].f[f.field.fieldPath]; return v !== undefined && soSanh(CITY.dec(v), f.op, CITY.dec(f.value)); }));
      if (kq.some(p => !duocPhep(uid, 'read', p))) return loi(403, 'PERMISSION_DENIED');
      return tra(200, kq.slice(0, s.limit || 1e5).map(p => ({ document: ra(p) })));
    }
    if (duoi === ':commit') {
      const W = body.writes || [], cat = n => n.split('/documents/')[1];
      for (const w of W) { const p = cat(w.delete || (w.update || {}).name || w.transform.document); if (!duocPhep(uid, w.delete ? 'delete' : DB.d[p] ? 'update' : 'create', p, w.update ? val(w.update.fields) : {})) return loi(403, 'PERMISSION_DENIED'); }
      for (const w of W) {
        if (w.delete) delete DB.d[cat(w.delete)];
        else if (w.update) dat(cat(w.update.name), w.update.fields);
        else { const p = cat(w.transform.document), f = Object.assign({}, (DB.d[p] || {}).f); w.transform.fieldTransforms.forEach(t => f[t.fieldPath] = { integerValue: String(+((f[t.fieldPath] || {}).integerValue || 0) + +t.increment.integerValue) }); dat(p, f); }
      }
      luu(); return tra(200, {});
    }
    const p = duoi.replace(/^\//, '');
    if (!p.includes('/')) { // cả một danh mục
      if (m === 'POST') {
        const id = u.searchParams.get('documentId') || 'x' + Date.now().toString(36), k = p + '/' + id;
        if (DB.d[k]) return loi(409, 'ALREADY_EXISTS'); if (!duocPhep(uid, 'create', k, val(body.fields))) return loi(403, 'PERMISSION_DENIED');
        dat(k, body.fields || {}); luu(); return tra(200, ra(k));
      }
      const kq = Object.keys(DB.d).filter(k => k.startsWith(p + '/')); if (kq.some(k => !duocPhep(uid, 'read', k))) return loi(403, 'PERMISSION_DENIED');
      return tra(200, { documents: kq.map(ra) });
    }
    if (m === 'GET') return !DB.d[p] ? loi(404, 'NOT_FOUND') : duocPhep(uid, 'read', p) ? tra(200, ra(p)) : loi(403, 'PERMISSION_DENIED');
    if (m === 'DELETE') { if (!duocPhep(uid, 'delete', p)) return loi(403, 'PERMISSION_DENIED'); delete DB.d[p]; luu(); return tra(200, {}); }
    const dk = u.searchParams.get('currentDocument.updateTime'); if (dk && (!DB.d[p] || DB.d[p].t !== dk)) return loi(400, 'FAILED_PRECONDITION');
    const mask = u.searchParams.getAll('updateMask.fieldPaths'), f = mask.length ? Object.assign({}, (DB.d[p] || {}).f) : {};
    if (mask.length) mask.forEach(k => { if (body.fields[k] === undefined) delete f[k]; else f[k] = body.fields[k]; }); else Object.assign(f, body.fields);
    if (!duocPhep(uid, DB.d[p] ? 'update' : 'create', p, val(f))) return loi(403, 'PERMISSION_DENIED');
    dat(p, f); luu(); return tra(200, ra(p));
  }
  function taiKhoan(viec, b) {
    const sai = m => tra(400, { error: { message: m } }), em = String(b.email || '').trim().toLowerCase();
    const cuaTok = () => { const id = String(b.idToken || '').replace(/^gk\./, ''); return Object.keys(DB.acc).find(e => DB.acc[e].uid === id); };
    if (viec === 'signUp') {
      if (!em) return tra(200, cap('an-danh', ''));
      if (DB.acc[em]) return sai('EMAIL_EXISTS'); DB.acc[em] = { uid: 'tk' + Date.now().toString(36), pw: b.password }; luu(); return tra(200, cap(DB.acc[em].uid, em));
    }
    if (viec === 'signInWithPassword') { const a = DB.acc[em]; return a && a.pw === b.password ? tra(200, cap(a.uid, em)) : sai('INVALID_LOGIN_CREDENTIALS'); }
    if (viec === 'lookup') return tra(200, { users: [{ emailVerified: true }] }); // bản demo: coi như đã bấm liên kết xác nhận email
    if (viec === 'update') {
      const e = cuaTok(); if (!e) return sai('TOKEN_EXPIRED'); if (Object.values(VAI).some(v => v.email === e)) return sai('Tài khoản giám khảo dùng chung nên giữ nguyên mật khẩu.');
      DB.acc[e].pw = b.password; luu(); return tra(200, cap(DB.acc[e].uid, e));
    }
    if (viec === 'delete') { const e = cuaTok(); if (e) delete DB.acc[e]; luu(); }
    return tra(200, {}); // sendOobCode: bản demo không gửi email
  }
  const fetch0 = window.fetch.bind(window);
  /* Ngoại lệ duy nhất có gọi máy chủ thật: ĐỌC số lượt truy cập, để con số giám khảo thấy là số thật, không phải số giả lập */
  async function luotThat() {
    try {
      const k = FB_THAT.apiKey, pid = FB_THAT.projectId, c = JSON.parse(G0.get.call(ss, 'PDLA_fb_anon') || 'null'); let tok = c && c.exp > Date.now() ? c.tok : '';
      if (!tok) {
        const r = await fetch0('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + k, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"returnSecureToken":true}' });
        tok = (await r.json()).idToken; if (tok) ghi('PDLA_fb_anon', JSON.stringify({ tok, exp: Date.now() + 50 * 60000 }));
      }
      const r = await fetch0(`https://firestore.googleapis.com/v1/projects/${pid}/databases/(default)/documents/stats/visits`, { headers: { Authorization: 'Bearer ' + tok } });
      return r.ok ? tra(200, await r.json()) : loi(503, 'UNAVAILABLE');
    } catch (_) { return loi(503, 'UNAVAILABLE'); }
  }
  window.fetch = (url, opt = {}) => {
    const s = String(url && url.url || url), h = (() => { try { return new URL(s, location.href); } catch (_) { return null; } })();
    if (h && h.origin === location.origin) return fetch0(url, opt);
    if (h && /^(data|blob):$/.test(h.protocol)) return fetch0(url, opt);
    if (h && /\.googleapis\.com$/.test(h.hostname)) return mayChu(s, opt).catch(e => { console.error('Demo:', e); return loi(500, 'Lỗi bản demo: ' + e.message); });
    return Promise.reject(new Error('Bản demo giám khảo không kết nối ra máy chủ ngoài'));
  };

  /* ---------- 4. Dữ liệu mẫu (tất cả là giả lập) ---------- */
  async function gieoDuLieu() {
    const maLop = await MDT.bam('DEMO26', '6/2'), rnd0 = Math.random; let h = 20261224;
    Math.random = () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; // cố định: máy nào mở demo cũng có cùng đề, cùng dữ liệu
    try {
      const them = (p, o) => dat(p, CITY.fields(o)), ngay = (n, g = 8, ph = 0) => { const d = new Date(); d.setDate(d.getDate() - n); d.setHours(g, ph, 0, 0); return d; };
      const S = [['s_demo_a', 'THCS Demo A', 'Phường Demo 1'], ['s_demo_b', 'THCS Demo B', 'Phường Demo 2'], ['s_demo_c', 'THCS Demo C', 'Xã Demo 3']];
      S.forEach(([id, name, area], i) => them('schools/' + id, { name, area, order: i + 1 }));
      them('config/schools', { json: JSON.stringify(S.map(([_id, name, area], i) => ({ _id, name, area, order: i + 1 }))), count: 3, updatedAt: new Date().toISOString() });
      /* giáo viên + tài khoản */
      Object.values(VAI).filter(v => v.uid).forEach(v => { DB.acc[v.email] = { uid: v.uid, pw: MK }; them('users/' + v.uid, { email: v.email, name: v.name, school: v.school, role: v.role, approved: true, mustChange: false, approvedBy: 'demo', createdAt: ngay(30).toISOString(), dirId: '' }); });
      [['Lê Demo Một', 'a', 'Khoa học tự nhiên', 1], ['Phạm Demo Hai', 'a', 'Khoa học tự nhiên', 0], ['Trần Demo Ba', 'a', 'Tin học', 0], ['Hoàng Demo Bốn', 'a', 'Toán', -1], ['Võ Demo Năm', 'a', 'Khoa học tự nhiên', -1], ['Đỗ Demo Sáu', 'b', 'Khoa học tự nhiên', 1], ['Bùi Demo Bảy', 'b', 'Công nghệ', 0], ['Ngô Demo Tám', 'c', 'Khoa học tự nhiên', -1]].forEach(([name, s, subject, tt], i) => {
        const school = 's_demo_' + s, id = school + '__' + slugId(name); them('dir/' + id, { school, name, subject });
        if (tt < 0) return; const uid = 'gk-u' + i; them('claims/' + id, { uid, school, at: ngay(9).toISOString() }); // tt: 1 đã duyệt, 0 chờ duyệt, -1 chưa đăng ký
        them('users/' + uid, { email: `gv${i + 1}@demo.khtn6`, name, school, role: 'teacher', approved: !!tt, approvedBy: tt ? 'auto' : '', mustChange: false, dirId: id, createdAt: ngay(9 - i).toISOString() });
      });
      /* học sinh */
      const HO = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Võ', 'Đặng', 'Bùi', 'Hồ', 'Ngô'], DEM = ['Văn', 'Thị', 'Minh', 'Gia', 'Ngọc', 'Đức', 'Khánh', 'Thanh'], TEN = ['An', 'Bình', 'Chi', 'Dũng', 'Giang', 'Hà', 'Huy', 'Khang', 'Lan', 'Linh', 'Long', 'Mai', 'Nam', 'Nhi', 'Phúc', 'Quân', 'Sơn', 'Thảo', 'Trang', 'Vy'];
      const lop = (sid, truong, l, n, pre, k) => TEN.slice(0, n).map((t, i) => Object.assign({ name: `${HO[(i * 3 + k) % 10]} ${DEM[(i * 5 + k) % 8]} ${t}`, sbd: pre + pad2(i + 1), lop: l, the: '', truong, _s: sid, _g: 0.45 + Math.random() * 0.5 }, sid === 's_demo_a' && l === '6/2' ? { mh: maLop } : {}));
      const A1 = lop('s_demo_a', 'THCS Demo A', '6/1', 18, '6A', 1), A2 = lop('s_demo_a', 'THCS Demo A', '6/2', 16, '6B', 4), B1 = lop('s_demo_b', 'THCS Demo B', '6/1', 14, '6C', 7);
      const sach = a => a.map(({ _s, _g, ...x }) => x);
      [['s_demo_a', A1.concat(A2)], ['s_demo_b', B1]].forEach(([sid, a]) => them('roster/' + sid, { school: sid, json: JSON.stringify(ganSoThe(sach(a), [])), count: a.length, updatedAt: ngay(8).toISOString(), by: TONG }));
      const hsThe = a => a.map((x, i) => ({ stt: i + 1, name: x.name, sbd: x.sbd }));
      [['6/1', A1], ['6/2', A2]].forEach(([l, a]) => { const id = lopThe.id('THCS Demo A', l); them('lopthe/' + lopThe.docId('s_demo_a', id), { school: 's_demo_a', id, truong: 'THCS Demo A', lop: l, hs: JSON.stringify(hsThe(a)), upd: ngay(7).toISOString(), owner: 'gk-gv' }); });
      /* đề của trường: lấy câu hỏi có sẵn, chuyển thành đề một ngôn ngữ như khi tải file Word */
      const mot = (x, l) => Array.isArray(x) ? x.map(y => mot(y, l)) : x && typeof x === 'object' ? ('vi' in x ? mot(x[l] === undefined ? x.vi : x[l], l) : Object.fromEntries(Object.keys(x).map(k => [k, mot(x[k], l)]))) : x;
      const T = TOPICS.filter(t => BANKS[t.id]), theo = n => T.find(t => t.id === n) || T[0];
      const lay = (ids, p, n, l) => pick(ids.flatMap(id => BANKS[id][p].filter(x => !x.img)), n).map(x => Object.assign(mot(JSON.parse(JSON.stringify(x)), l), l === 'en' ? { en: 1 } : {}));
      const deMau = (id, title, chon, sid, owner, teacher, n, them2 = {}) => {
        const bank = { title, mc: lay(chon, 'mc', 12, 'vi').concat(lay(chon, 'mc', 4, 'en')), tf: lay(chon, 'tf', 5, 'vi'), sa: lay(chon, 'sa', 6, 'vi') }, need = [Math.min(12, bank.mc.length), Math.min(5, bank.tf.length), Math.min(6, bank.sa.length)];
        const meta = Object.assign({ title, school: sid, grade: '6', classes: '', subject: 'Khoa học tự nhiên', date: ngay(n).toISOString().slice(0, 10), teacher, ownerUid: owner, minutes: 45, show: true, open: true, en: { mode: 'points', value: 1 }, need, nq: need[0] + need[1] + need[2], createdAt: ngay(n).toISOString() }, them2);
        them('exams/' + id, meta); them('exambank/' + id, { school: sid, json: JSON.stringify(bank) }); BANKS['EX_' + id] = bank; return Object.assign({ _id: id }, meta);
      };
      const nhom = n => T.filter(t => t.ch === n).map(t => t.id);
      const D1 = deMau('gkde1', 'Đề demo 1 – Kiểm tra Chương I (có 1 điểm tiếng Anh)', nhom(1), 's_demo_a', 'gk-gv', 'Giáo viên Demo', 6), D2 = deMau('gkde2', 'Đề demo 2 – Kiểm tra Chương II (đang đóng)', nhom(2), 's_demo_a', 'gk-u0', 'Lê Demo Một', 2, { open: false, minutes: 20 }), D3 = deMau('gkde3', 'Đề demo 3 – Trường B, Chương I', nhom(1), 's_demo_b', 'gk-u5', 'Đỗ Demo Sáu', 5);
      /* bài làm: chấm bằng đúng hàm chấm điểm của phần mềm */
      const lamBai = (hs, i, topic, mode, cfg, n) => {
        const items = buildPaper(topic, cfg), ord = {}, ans = {};
        items.forEach((x, k) => { const it = item(x), dung = () => Math.random() < hs._g; if (x.p === 'mc') { ord[k] = shuffledIdx(4); ans[k] = dung() ? it.a : (it.a + 1 + Math.floor(Math.random() * 3)) % 4; } else if (x.p === 'tf') ans[k] = it.s.map(s => dung() ? s[1] : !s[1]); else ans[k] = dung() ? it.a : '0'; });
        const g = grade({ items, ans, ord }), bd = ngay(n, 8, i), dur = 900 + Math.floor(Math.random() * 1500), roi = mode === 'test' && i % 13 === 7;
        const rec = { id: 'RGK' + n + hs._s.slice(-1) + hs.sbd + mode[0], mode, topic, topicName: cfg ? cfg.title : topicName(topic, 'vi'), lang: 'vi', name: hs.name, sbd: hs.sbd, lop: hs.lop, truong: hs.truong, free: false, khongTinh: mode === 'test' && hs.lop === '6/2' && i === 5,
          score: g.score, score10: g.score10, p1: g.p1, p2: g.p2, p3: g.p3, dur, startAt: bd.toISOString(), submitAt: new Date(+bd + dur * 1000).toISOString(), warns: roi ? 1 : 0, auto: roi ? 'away' : '', schoolId: hs._s, examSchool: cfg ? cfg.school : 'APP', examOwner: cfg ? cfg.ownerUid : '', examId: cfg ? cfg._id : '', enPts: cfg ? EN_PTS : 0, show: cfg ? !!cfg.show : undefined,
          paper: items.map(x => [x.t, x.p, x.i, x.en ? 1 : 0]), ord, ans, key: sha256hex(norm(hs.name) + '|' + norm(hs.sbd) + '|' + norm(hs.truong)).slice(0, 16) };
        them('results/' + rec.id, { json: JSON.stringify(rec), topic, mode, score: rec.score, submitAt: rec.submitAt, school: hs._s, examSchool: rec.examSchool, examOwner: rec.examOwner });
        if (!rec.khongTinh) them('board/' + rec.id, { topic, mode, key: rec.key, score: rec.score, dur, lop: hs.lop, truong: hs.truong });
      };
      A1.concat(A2).forEach((x, i) => lamBai(x, i, 'EX_gkde1', 'test', D1, 5)); B1.forEach((x, i) => lamBai(x, i, 'EX_gkde3', 'test', D3, 4));
      const b5 = theo('BAI5').id; A1.slice(0, 8).forEach((x, i) => lamBai(x, i, b5, 'test', null, 3)); A2.slice(0, 6).forEach((x, i) => lamBai(x, i, b5, 'practice', null, 1));
      /* phiên chấm thẻ: 1 phiên đã quét xong, 1 phiên mới để giám khảo tự trình chiếu và quét */
      const phien = (id, title, a, n, xong) => {
        const s = newSession({ title, src: 'bank', topic: nhom(1)[0], nq: 8, nds: 1, ntl: 1, lop: a[0].lop, hs: a.map((x, i) => ({ id: i + 1, name: x.name, sbd: x.sbd, lop: x.lop, truong: x.truong })) });
        s.id = id; s.school = 's_demo_a'; s.owner = 'gk-gv'; s.created = ngay(n, 9).toISOString(); s.cur = 0; const B = buocPhien(s);
        if (xong) s.ans = s.key.split('').map((key, k) => Object.fromEntries(a.map((x, i) => { const L = (B[k].p === 'tf' ? 'AB' : 'ABCD').replace(key, ''); return [i + 1, Math.random() < x._g ? key : L[Math.floor(Math.random() * L.length)]]; })));
        them('live/' + id, LIVE.toDoc(s));
      };
      phien('Sgk1', 'Demo – Lớp 6/1 đã chấm xong', A1, 2, true); phien('Sgk2', 'Demo – Lớp 6/2 chưa quét', A2, 0, false);
      ['EX_gkde1', 'EX_gkde2', 'EX_gkde3'].forEach(k => delete BANKS[k]);
    } finally { Math.random = rnd0; }
  }

  /* ---------- 5. Thanh chọn vai và bảng hướng dẫn giám khảo ---------- */
  const dangThi = () => { if (typeof EX !== 'undefined' && EX) { toast('Bài đang làm dở – hãy nộp bài trước khi đổi vai'); return true; } return false; };
  const dongHet = () => { try { clearInterval(PJ && PJ.t); PJ = null; } catch (_) {} document.querySelectorAll('.ov.show').forEach(o => closeModal(o.id)); };
  async function doiVai(r, mo = true) {
    if (!VAI[r] || dangThi()) return veThanh(); await nap(); dongHet(); CITY.logout(); CITY.clear(); ghi(VT, r);
    Object.assign(CADM, { tab: 'res', sch: null, res: [], hist: [] }); CADM.sel.clear();
    if (r !== 'hs') { const v = VAI[r]; CITY.save(cap(v.uid, v.email)); await CITY.profile(); sessionStorage.setItem('PDLA_city_ok', v.uid); }
    veThanh();
    if (['gv', 'cham'].includes(new URLSearchParams(location.search).get('app'))) return teacherApp();
    if (!mo) return; if (r === 'hs') { goHome(); toast('👨‍🎓 Vai học sinh: bấm 📝 Luyện tập hoặc 🧪 Kiểm tra'); } else openCityAdmin('res');
  }
  function bangVai() {
    if (dangThi()) return;
    closeModal('cLogin');
    modal('gkBox', '🧑‍⚖️ Tài khoản demo dành cho giám khảo', `<p>Chọn vai để vào thử. Có thể đổi vai bất cứ lúc nào ở <b>thanh vàng phía trên</b>.</p>
      <div class="gkv">${Object.keys(VAI).map(k => `<button type="button" data-gk="${k}"><b>${VAI[k].i} ${VAI[k].ten}</b><small>${VAI[k].mo}</small></button>`).join('')}</div>
      <ul class="tight"><li>Khi phần mềm hỏi mật khẩu để xác nhận (đăng đề, xoá, duyệt tài khoản…), nhập: <b class="mono">${MK}</b></li>
      <li><b>Xem danh sách học sinh và các em đã làm bài:</b> chọn vai <b>Giáo viên</b> hoặc <b>Quản trị</b> → thẻ 👥 Học sinh, 📊 Kết quả. Vai Học sinh không xem được hai mục này.</li>
      <li><b>Vai học sinh:</b> chọn trường <b>THCS Demo A</b>, gõ <b>Trần</b> hoặc <b>Nguyễn</b> rồi chọn tên trong danh sách.</li>
      <li><b>Chấm bằng thẻ:</b> vào vai giáo viên → 🪪 Lớp học tương tác. Đã có sẵn một phiên chấm xong và một phiên chưa quét. Hãy bấm 📷 Quét ngay trên máy có camera; điện thoại và máy tính trong bản demo không tự chuyển kết quả cho nhau.</li>
      <li>Trường, giáo viên, học sinh và điểm ở đây đều là <b>dữ liệu giả lập</b>. Mọi thay đổi chỉ nằm trong thẻ trình duyệt này và mất khi đóng thẻ.</li></ul>`, `<button class="btn main" onclick="closeModal('gkBox')">Đóng</button>`);
    document.querySelectorAll('#gkBox [data-gk]').forEach(b => b.onclick = () => doiVai(b.dataset.gk));
  }
  function veThanh() {
    const r = doc(VT) || 'hs'; let t = document.getElementById('gkBar'); if (t) { t.querySelector('select').value = r; return; }
    t = document.createElement('div'); t.id = 'gkBar'; document.body.appendChild(t);
    t.innerHTML = `<b class="gkt">🧑‍⚖️ DEMO <span>GIÁM KHẢO – dữ liệu giả lập</span></b><select aria-label="Chọn vai">${Object.keys(VAI).map(k => `<option value="${k}" ${k === r ? 'selected' : ''}>${VAI[k].i} ${VAI[k].ten}</option>`).join('')}</select><button data-v="hd" title="Hướng dẫn giám khảo">❔<span> Hướng dẫn</span></button><button data-v="lai" title="Đặt lại dữ liệu mẫu">↺<span> Đặt lại</span></button><button data-v="ra" title="Thoát bản demo">🚪<span> Thoát</span></button>`;
    t.querySelector('select').onchange = e => doiVai(e.target.value);
    const veLai = tatCa => { GK._bo = true; clearTimeout(hen); dongHet(); doiLui(() => { xoaDemo(tatCa); location.href = location.pathname + (tatCa ? '' : location.search); }); };
    t.querySelector('[data-v=hd]').onclick = bangVai;
    t.querySelector('[data-v=lai]').onclick = async () => { if (await confirmBox('Đặt lại bản demo?', 'Đưa toàn bộ dữ liệu mẫu về như ban đầu.', 'Đặt lại')) veLai(false); };
    t.querySelector('[data-v=ra]').onclick = async () => { if (await confirmBox('Thoát bản demo?', 'Trở về phần mềm thật. Dữ liệu thử sẽ bị xoá.', 'Thoát')) veLai(true); };
  }
  const css = document.createElement('style');
  css.textContent = `:root{--gkh:46px}body{padding-top:var(--gkh)!important}.ov{top:var(--gkh)!important;height:auto!important}
.ov>.panel{max-height:calc(100vh - var(--gkh) - 8px)!important}.ov.wmaxi>.panel{height:calc(100vh - var(--gkh))!important;max-height:none!important}
#gkBar{position:fixed;top:0;left:0;right:0;height:var(--gkh);z-index:2147483000;background:#ffd23f;color:#3b2500;display:flex;gap:8px;align-items:center;padding:0 10px;box-shadow:0 2px 6px rgba(0,0,0,.25);font-size:15px;box-sizing:border-box}
#gkBar .gkt{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#gkBar button,#gkBar select{font:inherit;font-weight:700;border:0;border-radius:8px;height:34px;padding:0 10px;background:#fff;color:#3b2500;cursor:pointer;white-space:nowrap}
.gkv{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;margin:10px 0}.gkv button{font:inherit;text-align:left;border:2px solid #cdbfdc;border-radius:12px;background:#fff;color:inherit;padding:12px;cursor:pointer}.gkv button:hover{border-color:#8e1f8f}.gkv b,.gkv small{display:block}.gkv small{margin-top:4px;color:#5b6478}
@media(max-width:760px){#gkBar button span,#gkBar .gkt span{display:none}#gkBar{gap:6px;padding:0 6px}}@media print{#gkBar{display:none}body{padding-top:0!important}}`;
  document.head.appendChild(css);

  /* Gọi khi phần mềm đã nạp xong (index.html) */
  GK.batDau = async () => {
    const link0 = QR.svg, qr0 = window.showQR; // link và mã QR phát ra từ bản demo mở đúng bản demo trên điện thoại
    const them = l => { try { const u = new URL(l); if (!URL_WEB || u.href.startsWith(new URL('.', URL_WEB).href) || u.origin === location.origin) u.searchParams.set('giamkhao', '1'); return u.href; } catch (_) { return l; } };
    QR.svg = (l, ...a) => link0.call(QR, them(l), ...a); window.showQR = (l, ...a) => qr0(them(l), ...a);
    const xn0 = window.cityReauth; window.cityReauth = w => xn0(`${w}<br><small>🧑‍⚖️ Bản demo – mật khẩu: <b class="mono">${MK}</b></small>`);
    document.title = 'DEMO giám khảo – ' + document.title; veThanh();
    await nap(); const r = doc(VT); if (!r) { ghi(VT, 'hs'); if (!location.hash && !q.get('app')) bangVai(); else if (['gv', 'cham'].includes(q.get('app'))) await doiVai('gv'); }
  };
})();
