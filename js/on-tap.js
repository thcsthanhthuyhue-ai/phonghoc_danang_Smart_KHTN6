/* 📚 ĐỀ CƯƠNG ÔN TẬP KHTN 6, 7, 8, 9 – học sinh làm trực tuyến, mỗi lần một đề khác nhưng đúng ma trận.
   Câu hỏi để trong thư mục on-tap: lop6.js, lop7.js, lop8.js, lop9.js; sửa trực tiếp trên GitHub được. Cách viết:
     @MC B|H|V tên yêu cầu     một ô "nhiều lựa chọn" của ma trận; dưới đó mỗi câu gồm:  ? câu hỏi   + phương án đúng   - ba phương án sai   ! giải thích
     @TF tên yêu cầu           một ô "đúng / sai"; mỗi tình huống:  # tình huống   rồi các ý  a+B … ! giải thích  (a, b, c, d; + đúng, - sai; B, H, V: mức độ)
     @SET B|H|V tên|lời dẫn    ô "trả lời ngắn" chọn nhận định:  + nhận định đúng   - nhận định sai ! vì sao sai   (máy rút 6 nhận định)
     @NUM B|H|V tên            ô "trả lời ngắn" tính toán: hàm sinh số liệu ở cuối file
   Thêm câu mới thì viết NỐI VÀO CUỐI ô để bài cũ của học sinh xem lại vẫn đúng. */
const OT = {}, OT_TEN = 'Ôn tập cuối học kì 1';
/* công thức hoá học: H2SO4 → H₂SO₄ */
const otHoa = s => s.replace(/(^|[^A-Za-z0-9&;])((?:\d+(?=[A-Z(]))?)((?:[A-Z][a-z]?\d*|\((?:[A-Z][a-z]?\d*)+\)\d*)+)(?![A-Za-z0-9])/g, (m, a, h, f) => /\d/.test(f) && !/^[A-Z]\d{3,}$/.test(f) ? a + h + f.replace(/\d+/g, '<sub>$&</sub>') : m);
function onTap(lop, txt, so) {
  const O = []; let o = null, c = null; const tach = s => { const i = s.indexOf(' ! '); return i < 0 ? [s, ''] : [s.slice(0, i), s.slice(i + 3)]; };
  for (const d of txt.split('\n').map(x => x.trim()).filter(Boolean)) {
    let m; const r = otHoa(d.slice(1).trim());
    if ((m = d.match(/^@(MC|TF|SET|NUM)\s+(.*)$/))) {
      const k = m[1]; let lv = 'H', t = m[2]; const x = /^([BHV]) (.*)$/.exec(t); if (x) { lv = x[1]; t = x[2]; } c = null; o = { k, lv, t, C: [] };
      if (k === 'SET') { const i = t.indexOf('|'); o.t = t.slice(0, i); o.d = otHoa(t.slice(i + 1)); o.D = []; o.S = []; } if (k === 'NUM') o.C = (so || {})[t] || []; O.push(o);
    } else if (o.k === 'MC') { if (d[0] === '?') { c = { q: r, o: [], e: '' }; o.C.push(c); } else if (d[0] === '+') c.o.unshift(r); else if (d[0] === '-') c.o.push(r); else if (d[0] === '!') c.e = r; }
    else if (o.k === 'TF') { if (d[0] === '#') { c = { c: r, y: { a: [], b: [], c: [], d: [] } }; o.C.push(c); } else if ((m = d.match(/^([abcd])([+-])([BHV]) (.*)$/))) { const [s, e] = tach(otHoa(m[4])); c.y[m[1]].push([s, m[2] === '+', m[3], e]); } }
    else if (o.k === 'SET') { const [s, e] = tach(r); (d[0] === '+' ? o.D : o.S).push([s, e]); }
  }
  OT[lop] = { tn: O };
}
/* số ngẫu nhiên lặp lại được: cùng một mã đề luôn sinh ra đúng một đề, nhờ vậy xem lại bài cũ vẫn đúng câu */
function otNgau(hat) {
  let s = 2166136261; for (const c of String(hat)) s = Math.imul(s ^ c.charCodeAt(0), 16777619); const n = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const lam = (x, k) => Math.round((x + Number.EPSILON * Math.sign(x) * 8) * 10 ** k) / 10 ** k, so = x => String(x).replace('.', ',').replace('-', '−'), r = { n, chon: a => a[Math.floor(n() * a.length)], xao: a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(n() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }, lam, so: x => String(x).replace('.', ','), tron: (x, k) => String(lam(x, k)).replace('.', ',') }; return r;
}
const otSoCach = o => o.k === 'SET' ? 1 : o.C.length;
/* mã đề: OT8_<hạt ngẫu nhiên>_<mỗi ô chọn câu thứ mấy> → bộ câu hỏi */
function otDe(id) {
  const m = String(id).match(/^OT(\d)_(\w+)_(\d+)$/), G = m && OT[m[1]]; if (!G) return undefined; const B = { title: otTen(m[1]), mc: [], tf: [], sa: [] };
  G.tn.forEach((o, j) => {
    const r = otNgau(m[2] + '.' + j), n = +(m[3][j] || 0), c = o.C[n % (o.C.length || 1)];
    if (o.k === 'MC') B.mc.push(Object.assign(MC(o.lv, c.q, c.o, c.e), { a: 0, yc: o.t }));
    if (o.k === 'TF') { let y; do { y = ['a', 'b', 'c', 'd'].map(k => r.chon(c.y[k])); } while (y.every(x => x[1] === y[0][1])); B.tf.push(Object.assign(TF(c.c, r.xao(y).map(x => [x[0], x[1], x[2], x[3]])), { yc: o.t })); }
    if (o.k === 'SET') { const dung = 2 + Math.floor(r.n() * 3), y = r.xao(r.xao(o.D).slice(0, dung).map(x => [...x, 1]).concat(r.xao(o.S).slice(0, 6 - dung).map(x => [...x, 0]))), a = y.map((x, i) => x[2] ? i + 1 : '').join('');
      B.sa.push(Object.assign(SA(o.lv, 'set', a, `${o.d}<br>${y.map((x, i) => `${i + 1}. ${x[0]}`).join('<br>')}<br><b>Hãy chọn các nhận định đúng và ghi đáp án là một dãy số theo thứ tự tăng dần từ nhỏ đến lớn.</b>`, `Các nhận định đúng: ${a.split('').join(', ')}.` + y.map((x, i) => x[2] || !x[1] ? '' : `<br>${i + 1}: ${x[1]}`).join('')), { yc: o.t })); }
    if (o.k === 'NUM') { let q, t = 0; do { q = c(r); t++; } while ((String(q.a).length > 4 || q.neu === false) && t < 60); B.sa.push(Object.assign(SA(o.lv, 'num', q.a, otHoa(q.q), otHoa(q.e), q.img), { yc: o.t })); }
  });
  return B;
}
const otCfg = () => ({ minutes: 60, show: true, en: { mode: 'none' } });
const otTen = l => `Đề cương KHTN ${l} – ${OT_TEN}`, laOT = t => /^OT\d$/.test(t || '');
/* ra đề mới: mỗi ô của ma trận lấy câu máy này ít gặp nhất, rồi mới chọn ngẫu nhiên */
function otRaDe(topic) {
  const l = topic.slice(2), G = OT[l], K = 'PDLA_onTap_daGap', D = store.get(K, {}), d = D[l] = D[l] || {}, chon = G.tn.map((o, j) => { const n = otSoCach(o), a = d[j] = Array.from({ length: n }, (_, i) => (d[j] || [])[i] || 0), it = Math.min(...a), U = a.map((x, i) => i).filter(i => a[i] === it), i = U[Math.floor(Math.random() * U.length)]; a[i]++; return i; }); store.set(K, D);
  const id = `${topic}_${Date.now().toString(36)}${Math.floor(Math.random() * 1296).toString(36)}_${chon.join('')}`, B = BANKS[id];
  return ['mc', 'tf', 'sa'].flatMap(p => shuffledIdx(B[p].length).map(i => ({ t: id, p, i })));
}
/* ---------- màn hình ---------- */
const otThe = () => `<h2 class="chhead" id="onTap">📚 Đề cương ôn tập KHTN 6, 7, 8, 9</h2><div class="tgrid">${[6, 7, 8, 9].filter(l => OT[l]).map(l => `<div class="tcard" data-t="OT${l}"><div class="ti">📘</div><h3>Đề cương ôn tập Khoa học tự nhiên ${l}</h3><p>${OT_TEN}. Mỗi lần làm là một đề khác, đúng ma trận.</p><div class="row"><button class="btn main" data-ot="${l}">📖 Vào ôn tập</button></div></div>`).join('')}</div>`;
function otMo(l) {
  const G = OT[l], nh = { MC: 'Nhiều lựa chọn', TF: 'Đúng / sai', SET: 'Trả lời ngắn', NUM: 'Trả lời ngắn' }, dem = k => G.tn.filter(o => k.includes(o.k)).length, mc = G.tn.filter(o => o.k === 'MC').reduce((s, o) => s + o.C.length, 0), tf = G.tn.filter(o => o.k === 'TF').reduce((s, o) => s + o.C.length, 0);
  modal('onTapBox', '📘 Đề cương ôn tập KHTN ' + l, `<div class="adm-tabs">${[6, 7, 8, 9].filter(x => OT[x]).map(x => `<button data-l="${x}" class="${x === +l ? 'on' : ''}">Lớp ${x}</button>`).join('')}</div>
   <h3>📝 ${OT_TEN}</h3><p>Mỗi đề: <b>${dem(['MC'])}</b> câu nhiều lựa chọn (3 điểm), <b>${dem(['TF'])}</b> câu đúng sai (2,5 điểm), <b>${dem(['SET', 'NUM'])}</b> câu trả lời ngắn (1,5 điểm). <b>Thang điểm 7.</b> Làm lại sẽ ra câu khác.</p>
   <div class="row"><button class="btn main bigbtn" id="otP">📝 Làm bài ôn tập</button><button class="btn warm" id="otX">🧪 Làm thử như thi</button></div>
   <p class="note"><b>Làm bài ôn tập:</b> xem đúng sai và giải thích sau từng câu, xem lại được câu trước. <b>Làm thử như thi:</b> tính giờ, nộp bài mới biết điểm. Em chọn tên trong danh sách lớp như khi làm bài kiểm tra.</p>
   <fieldset class="fs"><legend>👩‍🏫 Dành cho giáo viên</legend><div class="row"><button class="btn" id="otW">⬇ Tải đề cương KHTN ${l} (Word)</button></div><p class="note">Cần đăng nhập tài khoản giáo viên. File gồm nội dung ôn tập, một đề đúng ma trận, đáp án và lời giải ở trang riêng cuối file. Mỗi lần tải là một đề khác.</p></fieldset>
   <details class="howto"><summary>📋 Nội dung ôn tập (${G.tn.length} yêu cầu)</summary><ol>${G.tn.map(o => `<li>${esc(o.t)} <small>(${nh[o.k]})</small></li>`).join('')}</ol><p class="note">Ngân hàng: ${mc} câu nhiều lựa chọn, ${tf} tình huống đúng sai; câu tính toán đổi số liệu mỗi lần.</p></details>`, `<button class="btn ghost" onclick="closeModal('onTapBox')">Đóng</button>`);
  $$('#onTapBox [data-l]').forEach(b => b.onclick = () => otMo(b.dataset.l));
  $('#otW').onclick = e => otTai(l, e.currentTarget);
  $('#otP').onclick = () => { closeModal('onTapBox'); openStart('practice', 'OT' + l); }; $('#otX').onclick = () => { closeModal('onTapBox'); openStart('test', 'OT' + l); };
}
/* ---------- giáo viên tải đề cương ra Word (.docx) ---------- */
async function otLaGV() { // chỉ tài khoản giáo viên đã duyệt (hoặc quản trị) mới tải được
  if (window.GK && GK.quanTri && GK.quanTri()) return false; // bản demo giám khảo đang ở vai Học sinh: chuyển sang vai Quản trị tổng
  return CITY.on() ? await ptNhoDN() || await cityLogin() : adminLogin();
}
async function otTai(l, nut) {
  if (!await otLaGV()) return;
  const cu = nut.textContent; nut.disabled = true; nut.textContent = '⏳ Đang tạo file…';
  try { download(await otDocx(l), `De_cuong_on_tap_KHTN_${l}_${new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16).replace(/\D/g, '')}.docx`); toast('✔ Đã tải đề cương KHTN ' + l); }
  catch (e) { toast('✘ ' + e.message); }
  nut.disabled = false; nut.textContent = cu;
}
async function otDocx(l) {
  const cuL = LANG, cuT = TEX_DEC; LANG = 'vi'; TEX_DEC = ',';
  try {
    const G = OT[l].tn, X = otRaDe('OT' + l), B = BANKS[X[0].t], lay = p => X.filter(x => x.p === p).map(x => B[p][x.i]), DO = 'C00000', XANH = '1F4E79';
    const doi = (t, bang) => t.replace(/[0-9+-]/g, c => bang['0123456789+-'.indexOf(c)]);
    const T = o => texChu(String(tr(o) == null ? '' : tr(o)).replace(/<sub>(.*?)<\/sub>/g, (m, t) => doi(t, '₀₁₂₃₄₅₆₇₈₉₊₋')).replace(/<sup>(.*?)<\/sup>/g, (m, t) => doi(t, '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻')));
    const muc = { B: 'Biết', H: 'Hiểu', V: 'Vận dụng' }, mc = lay('mc').map(q => ({ q, o: xaoTron(q.o.map((_, j) => j)) })), tf = lay('tf'), sa = lay('sa');
    const them = async ({ P, PL, pic }) => {
      const hinh = async q => { const src = await hinhPNG(q.img); return src ? pic(src) : ''; }, dau = (t, o) => P(t, Object.assign({ b: true, c: DO }, o)), LG = e => e && T(e) ? PL('Lời giải: ', T(e), { i: true, c: XANH }) : '', sang = '<w:p><w:r><w:br w:type="page"/></w:r></w:p>';
      let b = dau('A. NỘI DUNG ÔN TẬP', { sz: 28 }) + G.map((o, i) => P(`${i + 1}. ${T(o.t)} (${{ MC: 'nhiều lựa chọn', TF: 'đúng / sai' }[o.k] || 'trả lời ngắn'})`)).join('');
      b += sang + dau('B. ĐỀ ÔN TẬP', { sz: 28 }) + P('Thang điểm 7. Họ và tên: ………………………………………  Lớp: …………');
      b += dau(`PHẦN I. Trắc nghiệm nhiều lựa chọn (${mc.length} câu, 3 điểm)`); for (const [i, { q, o }] of mc.entries()) b += PL(`Câu ${i + 1}. `, T(q.q)) + await hinh(q) + o.map((k, j) => P(`${'ABCD'[j]}. ${T(q.o[k])}`)).join('');
      b += dau(`PHẦN II. Trắc nghiệm đúng sai (${tf.length} câu, 2,5 điểm)`); for (const [i, q] of tf.entries()) b += PL(`Câu ${i + 1}. `, T(q.ctx)) + await hinh(q) + q.s.map((x, j) => P(`${'abcd'[j]}) ${T(x[0])}`)).join('');
      b += dau(`PHẦN III. Trắc nghiệm trả lời ngắn (${sa.length} câu, 1,5 điểm)`); for (const [i, q] of sa.entries()) b += PL(`Câu ${i + 1}. `, T(q.q)) + await hinh(q) + P('Trả lời: ………………………');
      b += sang + dau('C. ĐÁP ÁN VÀ LỜI GIẢI (dành cho giáo viên)', { sz: 28 }) + dau('PHẦN I');
      mc.forEach(({ q, o }, i) => { b += PL(`Câu ${i + 1}: `, `${'ABCD'[o.indexOf(q.a || 0)]}  [${muc[q.lv] || ''}]`, { c: DO }) + LG(q.e); });
      b += dau('PHẦN II'); tf.forEach((q, i) => { b += PL(`Câu ${i + 1}: `, q.s.map((x, j) => `${'abcd'[j]}) ${x[1] ? 'Đúng' : 'Sai'}`).join('   '), { c: DO }) + q.s.map((x, j) => x[3] && T(x[3]) ? PL(`${'abcd'[j]}) `, T(x[3]), { i: true, c: XANH }) : '').join(''); });
      b += dau('PHẦN III'); sa.forEach((q, i) => { b += PL(`Câu ${i + 1}: `, `${String(q.a).replace('.', ',')}  [${muc[q.lv] || ''}]`, { c: DO }) + LG(q.e); });
      return b;
    };
    return await bankToDocx({ title: `ĐỀ CƯƠNG ÔN TẬP KHOA HỌC TỰ NHIÊN ${l}`, _phu: OT_TEN, mc: [], tf: [], sa: [], _them: them });
  } finally { LANG = cuL; TEX_DEC = cuT; }
}
/* ---------- xếp hạng: điểm cao hơn đứng trước; bằng điểm thì ai làm nhanh hơn đứng trước; mỗi em tính lần tốt nhất ---------- */
const otGio = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const otSo = (a, b) => b.score - a.score || a.dur - b.dur;
const otHang = L => { L.sort(otSo); L.forEach((x, i) => x.hang = i && !otSo(L[i - 1], x) ? L[i - 1].hang : i + 1); return L; };
/* học sinh xem: 10 bạn đầu lớp, không hiện tên bạn khác (máy chủ chỉ cho học sinh xem điểm, không cho xem tên) */
function otBangHang(lop, rec, em) {
  const L = otHang(lop.map(x => Object.assign({}, x))), toi = L.find(x => x.key === rec.key), H = L.slice(0, 10); if (toi && !H.includes(toi)) H.push(toi); const huy = ['🥇', '🥈', '🥉'], tot = em.score !== rec.score || em.dur !== rec.dur;
  return `<h4 style="margin:12px 0 6px">🏆 Bảng xếp hạng lớp ${esc(rec.lop)} – ${rec.mode === 'test' ? 'làm thử như thi' : 'làm bài ôn tập'}</h4><div class="adm-wrap"><table class="adm-table ot-hang"><thead><tr><th>Hạng</th><th>Học sinh</th><th>Điểm /7</th><th>Thời gian</th></tr></thead><tbody>${H.map(x => `<tr${x === toi ? ' style="background:#fff3c4;font-weight:800"' : ''}><td>${huy[x.hang - 1] || ''} ${x.hang}</td><td class="l">${x === toi ? '👉 ' + esc(rec.name) : 'Bạn cùng lớp'}</td><td>${num2(x.score)}</td><td>${otGio(x.dur)}</td></tr>`).join('')}</tbody></table></div><small>Thời gian ghi phút:giây. Xếp theo điểm trước; bằng điểm thì ai làm nhanh hơn đứng trên. Mỗi bạn tính lần làm tốt nhất.${tot ? ` Lần tốt nhất của em: <b>${num2(em.score)}</b> điểm, ${fmtDurL(em.dur)}.` : ''}</small>`;
}
/* giáo viên xem: mỗi em một dòng, có tên */
function otTongHop(a) {
  const M = new Map(); a.filter(r => !r.khongTinh && r.mode !== 'card').forEach(r => { const k = r.key || norm(r.name) + '|' + norm(r.sbd) + '|' + norm(r.truong), x = M.get(k); if (!x) M.set(k, { r, n: 1, moi: r }); else { x.n++; if (otSo(r, x.r) < 0) x.r = r; if (r.submitAt > x.moi.submitAt) x.moi = r; } });
  const L = otHang([...M.values()].map(x => ({ score: +x.r.score, dur: +x.r.dur, r: x.r, n: x.n, moi: x.moi }))), C = {}; L.forEach(x => (C[norm(x.r.truong) + '|' + norm(x.r.lop)] = C[norm(x.r.truong) + '|' + norm(x.r.lop)] || []).push(x)); L.forEach(x => x.chung = x.hang); Object.values(C).forEach(c => { otHang(c); c.forEach(x => x.trongLop = x.hang); }); L.forEach(x => x.hang = x.chung); return L;
}
function otXepHang(a, bo) {
  const de = [...new Set(a.map(r => r.topic))]; if (!a.length) return toast('Chưa có kết quả'); if (de.length > 1) return toast('Hãy chọn một đề ở ô "Tất cả đề" rồi bấm lại để xếp hạng');
  const L = otTongHop(a); if (!L.length) return toast('Chưa có bài nào được tính điểm'); const ten = a[0].topicName, D = ['Hạng', 'Hạng trong lớp', 'Họ và tên', 'Số báo danh', 'Lớp', 'Điểm cao nhất', 'Thời gian làm', 'Số lần làm', 'Điểm lần gần nhất', 'Nộp lần gần nhất'], dong = x => [x.hang, x.trongLop, x.r.name, x.r.sbd, x.r.lop, r2(x.score), fmtDur(x.dur), x.n, r2(x.moi.score), fmtStamp(x.moi.submitAt)], huy = ['🥇', '🥈', '🥉'];
  modal('otHangBox', '🏆 Xếp hạng', `<h3 style="margin-top:0">${esc(ten)}</h3><p class="note">${bo ? esc(bo) + ' · ' : ''}<b>${L.length}</b> học sinh. Xếp theo điểm trước; bằng điểm thì ai làm nhanh hơn đứng trên. Em làm nhiều lần thì tính lần tốt nhất.${laOT(a[0].topic) ? ' <b>Thang điểm 7.</b>' : ''}</p><div class="adm-wrap"><table class="adm-table"><thead><tr>${D.map(t => `<th>${t}</th>`).join('')}</tr></thead><tbody>${L.map(x => `<tr>${dong(x).map((v, i) => `<td${i === 2 ? ' class="l"' : ''}>${i ? esc(typeof v === 'number' ? String(v).replace('.', ',') : v) : (huy[v - 1] || '') + ' <b>' + v + '</b>'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`, `<button class="btn main" id="otHx">⬇ Excel</button><button class="btn ghost" onclick="closeModal('otHangBox')">Đóng</button>`);
  $('#otHx').onclick = () => { const n = new Date(); download(buildXlsx({ name: 'XepHang', title: 'BẢNG XẾP HẠNG – ' + ten.toUpperCase(), sub: [(laOT(a[0].topic) ? 'Thang điểm 7 · ' : '') + (bo ? bo + ' · ' : '') + 'Kết xuất lúc ' + fmtStamp(n.toISOString())], head: D, widths: [8, 10, 26, 12, 8, 11, 16, 9, 11, 22], rows: L.map(dong) }), `XepHang_${ten.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^\w]+/g, '_')}.xlsx`); };
}
