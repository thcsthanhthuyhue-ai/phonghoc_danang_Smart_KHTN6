/* 📚 ĐỀ CƯƠNG ÔN TẬP KHTN 6, 7, 8, 9 – học sinh làm trực tuyến, mỗi lần một đề khác nhưng đúng ma trận.
   Câu hỏi để trong thư mục on-tap: lop6.js, lop7.js, lop8.js, lop9.js; sửa trực tiếp trên GitHub được. Cách viết:
     @MC B|H|V tên yêu cầu     một ô "nhiều lựa chọn" của ma trận; dưới đó mỗi câu gồm:  ? câu hỏi   + phương án đúng   - ba phương án sai   ! giải thích
     @TF tên yêu cầu           một ô "đúng / sai"; mỗi tình huống:  # tình huống   rồi các ý  a+B … ! giải thích  (a, b, c, d; + đúng, - sai; B, H, V: mức độ)
     @SET B|H|V tên|lời dẫn    ô "trả lời ngắn" chọn nhận định:  + nhận định đúng   - nhận định sai ! vì sao sai   (máy rút 6 nhận định)
     @NUM B|H|V tên            ô "trả lời ngắn" tính toán: hàm sinh số liệu ở cuối file
     @TL điểm|tên              ô tự luận:  ? câu hỏi   = gợi ý trả lời
   Thêm câu mới thì viết NỐI VÀO CUỐI ô để bài cũ của học sinh xem lại vẫn đúng. */
const OT = {}, OT_TEN = 'Ôn tập cuối học kì 1';
/* công thức hoá học: H2SO4 → H₂SO₄ */
const otHoa = s => s.replace(/(^|[^A-Za-z0-9&;])((?:\d+(?=[A-Z(]))?)((?:[A-Z][a-z]?\d*|\((?:[A-Z][a-z]?\d*)+\)\d*)+)(?![A-Za-z0-9])/g, (m, a, h, f) => /\d/.test(f) && !/^[A-Z]\d{3,}$/.test(f) ? a + h + f.replace(/\d+/g, '<sub>$&</sub>') : m);
function onTap(lop, txt, so) {
  const O = []; let o = null, c = null; const tach = s => { const i = s.indexOf(' ! '); return i < 0 ? [s, ''] : [s.slice(0, i), s.slice(i + 3)]; };
  for (const d of txt.split('\n').map(x => x.trim()).filter(Boolean)) {
    let m; const r = otHoa(d.slice(1).trim());
    if ((m = d.match(/^@(MC|TF|SET|NUM|TL)\s+(.*)$/))) {
      const k = m[1]; let lv = 'H', t = m[2]; const x = /^([BHV]) (.*)$/.exec(t); if (x && k !== 'TL') { lv = x[1]; t = x[2]; } c = null; o = { k, lv, t, C: [] };
      if (k === 'SET') { const i = t.indexOf('|'); o.t = t.slice(0, i); o.d = otHoa(t.slice(i + 1)); o.D = []; o.S = []; } if (k === 'TL') { const i = t.indexOf('|'); o.diem = t.slice(0, i); o.t = t.slice(i + 1); } if (k === 'NUM') o.C = (so || {})[t] || []; O.push(o);
    } else if (o.k === 'MC') { if (d[0] === '?') { c = { q: r, o: [], e: '' }; o.C.push(c); } else if (d[0] === '+') c.o.unshift(r); else if (d[0] === '-') c.o.push(r); else if (d[0] === '!') c.e = r; }
    else if (o.k === 'TF') { if (d[0] === '#') { c = { c: r, y: { a: [], b: [], c: [], d: [] } }; o.C.push(c); } else if ((m = d.match(/^([abcd])([+-])([BHV]) (.*)$/))) { const [s, e] = tach(otHoa(m[4])); c.y[m[1]].push([s, m[2] === '+', m[3], e]); } }
    else if (o.k === 'SET') { const [s, e] = tach(r); (d[0] === '+' ? o.D : o.S).push([s, e]); }
    else if (o.k === 'TL') { if (d[0] === '?') { c = { q: r, a: '' }; o.C.push(c); } else if (d[0] === '=') c.a = r; }
  }
  OT[lop] = { tn: O.filter(x => x.k !== 'TL'), tl: O.filter(x => x.k === 'TL') };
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
   <h3>📝 ${OT_TEN}</h3><p>Mỗi đề: <b>${dem(['MC'])}</b> câu nhiều lựa chọn (3 điểm), <b>${dem(['TF'])}</b> câu đúng sai (2,5 điểm), <b>${dem(['SET', 'NUM'])}</b> câu trả lời ngắn (1,5 điểm) và phần tự luận (3 điểm) để tự làm rồi so với gợi ý. Làm lại sẽ ra câu khác.</p>
   <div class="row"><button class="btn main bigbtn" id="otP">📝 Làm bài ôn tập</button><button class="btn warm" id="otX">🧪 Làm thử như thi</button><button class="btn" id="otT">✍️ Tự luận</button></div>
   <p class="note"><b>Làm bài ôn tập:</b> xem đúng sai và giải thích sau từng câu, xem lại được câu trước. <b>Làm thử như thi:</b> tính giờ, nộp bài mới biết điểm. Em chọn tên trong danh sách lớp như khi làm bài kiểm tra.</p>
   <details class="howto"><summary>📋 Nội dung ôn tập (${G.tn.length} yêu cầu trắc nghiệm, ${G.tl.length} yêu cầu tự luận)</summary><ol>${G.tn.concat(G.tl).map(o => `<li>${esc(o.t)} <small>(${o.k === 'TL' ? 'Tự luận ' + o.diem + ' điểm' : nh[o.k]})</small></li>`).join('')}</ol><p class="note">Ngân hàng: ${mc} câu nhiều lựa chọn, ${tf} tình huống đúng sai; câu tính toán đổi số liệu mỗi lần.</p></details>`, `<button class="btn ghost" onclick="closeModal('onTapBox')">Đóng</button>`);
  $$('#onTapBox [data-l]').forEach(b => b.onclick = () => otMo(b.dataset.l));
  $('#otP').onclick = () => { closeModal('onTapBox'); openStart('practice', 'OT' + l); }; $('#otX').onclick = () => { closeModal('onTapBox'); openStart('test', 'OT' + l); }; $('#otT').onclick = () => otTuLuan(l);
}
function otTuLuan(l) {
  const K = 'PDLA_onTap_tuLuan', D = store.get(K, {}), G = OT[l], V = G.tl.map((o, j) => { const k = l + '.' + j, i = ((D[k] === undefined ? -1 : D[k]) + 1) % o.C.length; D[k] = i; return o.C[i]; }); store.set(K, D);
  modal('otTL', '✍️ Tự luận KHTN ' + l + ' – ' + OT_TEN, `<p class="note">Em làm ra giấy trước, xong mới bấm xem gợi ý. Phần này không chấm điểm tự động.</p>${V.map((c, i) => `<div class="qq"><p class="qt"><b class="n">Câu ${i + 1} (${G.tl[i].diem} điểm).</b> ${c.q}</p><details class="howto"><summary>💡 Xem gợi ý trả lời</summary><p>${c.a}</p></details></div>`).join('')}`, `<button class="btn" id="otTd">🔄 Đề tự luận khác</button><button class="btn ghost" onclick="closeModal('otTL')">Đóng</button>`);
  $('#otTd').onclick = () => otTuLuan(l);
}
