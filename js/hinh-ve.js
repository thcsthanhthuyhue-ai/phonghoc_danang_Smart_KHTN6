/* =====================================================================================
   HÌNH VẼ BỔ SUNG CHO NGÂN HÀNG CÂU HỎI (SVG, không cần mạng, không phụ thuộc phông máy)
   - ICON_VE.<KHOÁ>: hình nhỏ dùng trong ô đánh số, ví dụ { k: 'icons4', e: ['KH_CHAY', '🌳', 'DA'] }
       DA đá · QUANG quặng · GACH gạch · NUI núi · NAM nấm · DAU cốc dầu ăn · GIO gió · THAN than đá · CAN can dầu · BINHGAS bình gas
       KH_CHAY, KH_DOC, KH_DIEN, KH_VO, KH_NHIET, KH_SAC: kí hiệu cảnh báo (tam giác vàng)
       CAM_LUA, CAM_AN, CAM_UONG: biển cấm
   - IMGK.<tên>: hình lớn, gọi bằng { k: 'tên' }
   File này nạp SAU js/thu-vien.js và TRƯỚC các chương.
   ===================================================================================== */
{
  const canhBao = g => `<path d="M0 -46 L52 42 H-52Z" fill="#fdd835" stroke="#212121" stroke-width="6" stroke-linejoin="round"/>${g}`;
  const cam = g => `${g}<circle r="44" fill="none" stroke="#d32f2f" stroke-width="9"/><path d="M-31 -31 L31 31" stroke="#d32f2f" stroke-width="9"/>`;
  const nen = `<circle r="44" fill="#fff"/>`;
  Object.assign(ICON_VE, {
    VK: `<path d="M-34 -16 h46 a16 16 0 0 1 0 32 h-46 a16 16 0 0 1 0 -32z" fill="#ce93d8" stroke="#6a1b9a" stroke-width="4"/><path d="M-28 -7 h36 a7 7 0 0 1 0 14 h-36 a7 7 0 0 1 0 -14z" fill="#f3e5f5"/><path d="M-20 0 q6 -8 12 0 t12 0 t10 0" stroke="#4a148c" stroke-width="3" fill="none"/><path d="M28 0 q8 -12 14 0 t12 2" stroke="#6a1b9a" stroke-width="3" fill="none"/>`,
    DA: `<path d="M-46 26 L-40 -4 L-20 -28 L8 -32 L34 -14 L46 14 L40 30 Q0 40 -46 26Z" fill="#9e9e9e" stroke="#616161" stroke-width="3"/><path d="M-20 -28 L-12 -4 L-40 -4 M-12 -4 L20 4 L34 -14 M20 4 L16 34 M-12 -4 L-18 32" stroke="#757575" stroke-width="2.5" fill="none"/>`,
    QUANG: `<path d="M-46 26 L-38 -8 L-14 -30 L16 -28 L42 -4 L44 26 Q0 38 -46 26Z" fill="#b5532e" stroke="#7a3318" stroke-width="3"/>${[[-26, 2, 6], [-6, -12, 5], [14, -6, 7], [28, 12, 5], [-10, 14, 7], [10, 20, 5], [-32, 18, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f1c9a5"/>`).join('')}`,
    GACH: `<path d="M-46 -4 L-22 -24 H46 L24 -4Z" fill="#e57c52" stroke="#8d3b1e" stroke-width="3"/><path d="M-46 -4 H24 V28 H-46Z" fill="#c9562f" stroke="#8d3b1e" stroke-width="3"/><path d="M24 -4 L46 -24 V6 L24 28Z" fill="#a8431f" stroke="#8d3b1e" stroke-width="3"/>`,
    NUI: `<path d="M-54 34 L-14 -36 L6 -4 L20 -22 L54 34Z" fill="#78909c" stroke="#455a64" stroke-width="3" stroke-linejoin="round"/><path d="M-14 -36 L-26 -14 L-16 -18 L-10 -10 L-2 -18Z M20 -22 L12 -8 L20 -12 L28 -8Z" fill="#fff"/><path d="M-54 34 Q-20 22 0 32 T54 34Z" fill="#66bb6a"/>`,
    NAM: `<path d="M-40 -2 Q-36 -44 0 -44 Q36 -44 40 -2 Q0 12 -40 -2Z" fill="#bcaaa4" stroke="#6d4c41" stroke-width="3"/><path d="M-11 4 Q-6 24 -12 42 H12 Q6 24 11 4Z" fill="#efebe9" stroke="#6d4c41" stroke-width="3"/><path d="M-20 44 q-2 -16 8 -14 M20 44 q2 -16 -8 -14" stroke="#6d4c41" stroke-width="3" fill="none"/>`,
    DAU: `<path d="M-26 -36 L-20 40 H20 L26 -36" fill="#e3f2fd" fill-opacity=".5" stroke="#78909c" stroke-width="4"/><path d="M-24 -10 L-19 37 H19 L24 -10Z" fill="#f9c80e"/>`,
    THAN: `<path d="M-46 28 L-40 0 L-18 -14 L2 -30 L26 -16 L44 6 L46 28Z" fill="#263238" stroke="#000" stroke-width="3"/><path d="M-40 0 L-20 8 L-18 -14 M-20 8 L-14 28 M2 -30 L6 -4 L26 -16 M6 -4 L-4 14 L18 24 M6 -4 L30 8 L44 6 M30 8 L26 28" stroke="#607d8b" stroke-width="2.5" fill="none"/>`,
    CAN: `<path d="M-30 -22 H4 L14 -38 H28 V-22 H34 V40 H-30Z" fill="#1e88e5" stroke="#0d47a1" stroke-width="3" stroke-linejoin="round"/><path d="M-22 -14 H4 M-22 -14 V-4 H4" stroke="#0d47a1" stroke-width="4" fill="none"/><rect x="14" y="-46" width="14" height="9" fill="#263238"/><path d="M2 2 q14 18 0 26 q-14 -8 0 -26z" fill="#fff"/>`,
    BINHGAS: `<path d="M-28 -14 Q-28 -30 0 -30 Q28 -30 28 -14 V28 Q28 40 0 40 Q-28 40 -28 28Z" fill="#e53935" stroke="#8e0000" stroke-width="3"/><path d="M-16 -28 V-44 H16 V-28" stroke="#8e0000" stroke-width="5" fill="none"/><rect x="-6" y="-40" width="12" height="11" fill="#cfd8dc" stroke="#546e7a"/><path d="M-28 10 H28" stroke="#8e0000" stroke-width="2"/>`,
    GIO: `<path d="M-48 -16 H14 q20 0 20 -14 q0 -12 -12 -12 q-10 0 -11 9 M-48 4 H34 q16 0 16 14 q0 12 -13 12 q-9 0 -10 -8 M-48 24 H0 q12 0 12 9 q0 8 -9 8" stroke="#4fa3d1" stroke-width="7" stroke-linecap="round" fill="none"/>`,
    KH_CHAY: canhBao(`<path d="M0 -20 q20 18 14 36 q-3 12 -14 12 q-14 0 -15 -14 q0 -8 6 -14 q1 7 6 8 q-3 -14 3 -28z" fill="#212121"/><rect x="-20" y="30" width="40" height="4" fill="#212121"/>`),
    KH_DOC: canhBao(`<path d="M0 -20 a15 14 0 0 1 9 25 v6 h-18 v-6 a15 14 0 0 1 9 -25z" fill="#212121"/><circle cx="-6" cy="-6" r="4" fill="#fdd835"/><circle cx="6" cy="-6" r="4" fill="#fdd835"/><path d="M-3 5 v5 M3 5 v5" stroke="#fdd835" stroke-width="2"/><path d="M-22 16 L22 32 M22 16 L-22 32" stroke="#212121" stroke-width="6" stroke-linecap="round"/>`),
    KH_DIEN: canhBao(`<path d="M6 -24 L-14 10 H-1 L-7 34 L14 0 H1Z" fill="#212121"/>`),
    KH_VO: canhBao(`<path d="M-14 -14 H14 L12 6 Q8 14 0 14 Q-8 14 -12 6Z" fill="none" stroke="#212121" stroke-width="4"/><path d="M0 14 V30 M-11 32 H11" stroke="#212121" stroke-width="4"/><path d="M4 -14 L-3 -5 L4 1 L-2 11" stroke="#212121" stroke-width="3" fill="none"/>`),
    KH_NHIET: canhBao(`<path d="M-26 32 H26" stroke="#212121" stroke-width="6"/>${[-14, 0, 14].map(x => `<path d="M${x} 24 q-8 -9 0 -18 q8 -9 0 -18" stroke="#212121" stroke-width="5" fill="none"/>`).join('')}`),
    KH_SAC: canhBao(`<path d="M-20 30 L10 -8 Q18 -16 18 -2 Q16 10 -10 32Z" fill="#212121"/><path d="M-20 30 L-28 36" stroke="#212121" stroke-width="7"/>`),
    CAM_LUA: cam(nen + `<path d="M0 -30 q26 22 18 44 q-4 16 -18 16 q-18 0 -19 -18 q0 -10 8 -18 q1 9 7 11 q-3 -18 4 -35z" fill="#212121"/>`),
    CAM_AN: cam(nen + `<path d="M-24 -4 a24 18 0 0 1 48 0z" fill="#212121"/><rect x="-26" y="0" width="52" height="7" rx="3" fill="#212121"/><path d="M-24 11 h48 q0 12 -12 12 h-24 q-12 0 -12 -12z" fill="#212121"/>`),
    CAM_UONG: cam(nen + `<path d="M-15 -20 H15 L11 26 H-11Z" fill="none" stroke="#212121" stroke-width="5"/><path d="M-13 -4 H13 L10 24 H-10Z" fill="#212121"/><path d="M4 -20 L12 -34" stroke="#212121" stroke-width="4"/>`)
  });
}
/* biểu tượng dễ hiện thành ô vuông rỗng trên máy cũ → dùng hình vẽ */
const ICON_THAY = { '🪨': 'DA', '🧱': 'GACH', '🫗': 'DAU', '⛰': 'NUI', '⛰️': 'NUI', '⛏️': 'QUANG', '🌬️': 'GIO' };
const iconVe = (t, x, y, co = 62) => { const v = ICON_VE[ICON_THAY[t] || t]; return v ? `<g transform="translate(${x} ${y}) scale(${co / 62})">${v}</g>` : `<text x="${x}" y="${y + co * .36}" font-size="${co}" text-anchor="middle">${t === '🕶' ? '🕶️' : t}</text>`; };
IMGK.icons4 = ({ e = ['🌳', '🚲', '🐟', '🏠'] }) => {
  const n = e.length, W = n < 4 ? 20 + n * 135 : 560, b = n > 4 ? 540 / n : 135, w = b - 15, k = Math.min(1, w / 112);
  let s = svgOpen(W, 170) + `<rect width="${W}" height="170" fill="#fbf6ea"/>`;
  e.forEach((t, i) => { const x = 20 + i * b - (n > 4 ? 5 : 0); s += `<rect x="${x}" y="12" width="${w}" height="110" rx="14" fill="#fff" stroke="#c9b6d9" stroke-width="2"/>` + iconVe(t, x + w / 2, 68, 62 * k) + numLbl(x + w / 2, 155, i + 1); });
  return s + '</svg>';
};
/* khung 4 ô: ve(i) trả về nội dung vẽ trong ô rộng 135 × 130 */
const o4 = (ve, nenO = '#fff', H = 175) => svgOpen(560, H) + `<rect width="560" height="${H}" fill="#fbf6ea"/>` + [0, 1, 2, 3].map(i => `<svg x="${8 + i * 138}" y="8" width="130" height="${H - 45}" viewBox="0 0 130 ${H - 45}"><rect width="130" height="${H - 45}" fill="${nenO}"/>${ve(i)}</svg><rect x="${8 + i * 138}" y="8" width="130" height="${H - 45}" fill="none" stroke="#c9b6d9" stroke-width="2"/>` + numLbl(73 + i * 138, H - 14, i + 1)).join('') + '</svg>';
const dauTen = (x1, y1, x2, y2, c = '#c62828', w = 5) => { const a = Math.atan2(y2 - y1, x2 - x1), h = w * 2.8, bx = x2 - h * Math.cos(a), by = y2 - h * Math.sin(a), p = (r, t) => `${(bx - r * Math.sin(a) * t).toFixed(1)},${(by + r * Math.cos(a) * t).toFixed(1)}`; return `<line x1="${x1}" y1="${y1}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${c}" stroke-width="${w}"/><polygon points="${x2},${y2} ${p(w * 1.7, 1)} ${p(w * 1.7, -1)}" fill="${c}"/>`; };
const matNhin = (x, y, goc = 0) => `<g transform="translate(${x} ${y}) rotate(${goc})"><path d="M-17 0 Q0 -14 17 0 Q0 14 -17 0Z" fill="#fff" stroke="#333" stroke-width="2.5"/><circle cx="0" cy="0" r="6.5" fill="#5d4037"/><circle cx="0" cy="0" r="2.8" fill="#111"/></g>`;
const laCay = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-32 0 Q0 -22 32 0 Q0 22 -32 0Z" fill="#66bb6a" stroke="#2e7d32" stroke-width="2.5"/><path d="M-40 0 H30 M-12 0 l10 -9 M-12 0 l10 9 M6 0 l9 -7 M6 0 l9 7" stroke="#2e7d32" stroke-width="2" fill="none"/></g>`;
const kinhLup = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M26 0 H58" stroke="#5d4037" stroke-width="8" stroke-linecap="round"/><ellipse rx="27" ry="8" fill="#bbdefb" fill-opacity=".75" stroke="#455a64" stroke-width="4"/></g>`;

/* ---------- Bài 1: cây non và hòn đá, ngày 1 → ngày 20 ---------- */
IMGK.anim_grow = () => {
  const cay = (x, k) => `<g transform="translate(${x} 150) scale(${k})"><path d="M0 0 Q-4 -40 0 -92" stroke="#2e7d32" stroke-width="6" fill="none"/><path d="M0 -40 q-34 -20 -44 4 q26 14 44 -4z M0 -58 q34 -22 46 0 q-26 18 -46 0z M0 -92 q-24 -22 -34 -2 q14 18 34 2z M0 -92 q22 -24 34 -4 q-14 18 -34 4z" fill="#66bb6a" stroke="#2e7d32" stroke-width="2"/></g>`;
  const o = (x0, k, ngay) => `<rect x="${x0}" y="8" width="262" height="176" rx="10" fill="#f1f8e9" stroke="#aed581" stroke-width="2"/><rect x="${x0 + 1}" y="150" width="260" height="33" fill="#8d6e63"/>${cay(x0 + 75, k)}<g transform="translate(${x0 + 195} 128) scale(.8)">${ICON_VE.DA}</g>${numLbl(x0 + 75, 176, 1, '#fff')}${numLbl(x0 + 195, 176, 2, '#fff')}<text x="${x0 + 131}" y="204" font-size="16" font-weight="700" text-anchor="middle" fill="#33691e">${tr(L('Ngày thứ ', 'Day ', 'Jour '))}${ngay}</text>`;
  return svgOpen(560, 212) + `<rect width="560" height="212" fill="#fff"/>` + o(8, .35, 1) + `<g>${o(290, 1.2, 20)}</g></svg>`;
};
/* ---------- Bài 3: bốn cách dùng kính lúp ---------- */
IMGK.lup4 = () => o4(i => [
  () => laCay(60, 112, .9) + kinhLup(58, 82, .95) + matNhin(58, 34) + `<path d="M50 46 L36 78 M66 46 L80 78" stroke="#90a4ae" stroke-width="1.5" stroke-dasharray="4 3"/>`,
  () => `<g stroke="#f9a825" stroke-width="4">${[0, 1, 2, 3, 4, 5, 6, 7].map(a => `<path d="M${(100 + 22 * Math.cos(a * Math.PI / 4)).toFixed(1)} ${(30 + 22 * Math.sin(a * Math.PI / 4)).toFixed(1)} L${(100 + 30 * Math.cos(a * Math.PI / 4)).toFixed(1)} ${(30 + 30 * Math.sin(a * Math.PI / 4)).toFixed(1)}"/>`).join('')}</g><circle cx="100" cy="30" r="17" fill="#fdd835"/><g transform="translate(62 72) rotate(-45)">${kinhLup(0, 0, .85)}</g>` + matNhin(26, 108, -45) + `<path d="M36 98 L86 44" stroke="#90a4ae" stroke-width="1.5" stroke-dasharray="4 3"/>`,
  () => laCay(60, 150, .9) + kinhLup(58, 54, .95) + matNhin(58, 20) + `<path d="M14 62 V142 M8 62 h12 M8 142 h12" stroke="#c62828" stroke-width="2"/><text x="20" y="106" font-size="14" font-weight="700" fill="#c62828">1 m</text>`,
  () => `<path d="M0 112 Q40 96 70 108 T130 104 V170 H0Z" fill="#e6c27a"/>${[[20, 125], [44, 118], [80, 128], [104, 118], [60, 140], [112, 136], [30, 145]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#a67c2d"/>`).join('')}` + kinhLup(52, 104, .95)
][i](), '#fff', 210);
/* ---------- Bài 4: chỉnh ảnh từ mờ (a) sang rõ nét (b); các bộ phận kính hiển vi ---------- */
const vayHanh = (r, H) => { let g = ''; for (let i = -3; i < 4; i++) for (let j = -3; j < 4; j++) { const x = j * 46 + (i & 1 ? 23 : 0), y = i * 28; g += `<path d="M${x - 23} ${y - 8} L${x - 14} ${y - 14} H${x + 14} L${x + 23} ${y - 8} V${y + 8} L${x + 14} ${y + 14} H${x - 14} L${x - 23} ${y + 8}Z" fill="#f3e5f5" stroke="#8e24aa" stroke-width="2.5"/><circle cx="${x + 8}" cy="${y + 2}" r="4.5" fill="#6a1b9a"/>`; } return `<clipPath id="${H}"><circle r="${r}"/></clipPath><circle r="${r}" fill="#fffef4"/><g clip-path="url(#${H})">${g}</g><circle r="${r}" fill="none" stroke="#263238" stroke-width="5"/>`; };
IMGK.anim_focus = () => svgOpen(520, 230) + `<rect width="520" height="230" fill="#eceff1"/><defs><filter id="fzm" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter><clipPath id="fzc"><circle r="86"/></clipPath></defs>
  <g transform="translate(130 100)"><g clip-path="url(#fzc)"><g filter="url(#fzm)">${vayHanh(86, 'fza')}</g></g><circle r="86" fill="none" stroke="#263238" stroke-width="5"/></g>${dauTen(228, 100, 292, 100, '#8e1f8f', 7)}
  <g transform="translate(390 100)">${vayHanh(86, 'fzb')}</g><text x="130" y="218" font-size="20" font-weight="800" text-anchor="middle" fill="#6a1070">(a)</text><text x="390" y="218" font-size="20" font-weight="800" text-anchor="middle" fill="#6a1070">(b)</text></svg>`;
IMGK.khv6 = () => {
  const nh = (x1, y1, x2, y2, n) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#c62828" stroke-width="2"/>` + numLbl(x2 + (x2 > x1 ? 18 : -18), y2 + 7, n);
  return svgOpen(420, 350) + `<rect width="420" height="350" fill="#fdfbff"/>
  <path d="M110 318 H290 a14 14 0 0 0 0 -28 H110 a14 14 0 0 0 0 28z" fill="#455a64"/><path d="M262 292 Q318 210 262 118 L232 104 L222 126 L244 138 Q282 206 238 292Z" fill="#607d8b" stroke="#37474f" stroke-width="3"/>
  <g transform="rotate(-18 200 90)"><rect x="180" y="52" width="40" height="98" rx="5" fill="#78909c" stroke="#37474f" stroke-width="3"/><rect x="186" y="24" width="28" height="32" rx="4" fill="#263238"/></g>
  <ellipse cx="222" cy="156" rx="30" ry="11" fill="#90a4ae" stroke="#37474f" stroke-width="3"/><rect x="212" y="164" width="20" height="38" rx="3" fill="#cfd8dc" stroke="#37474f" stroke-width="3"/><path d="M200 162 l-14 26 l14 7 l12 -26z" fill="#b0bec5" stroke="#37474f" stroke-width="2"/>
  <rect x="150" y="214" width="124" height="11" fill="#263238"/><rect x="190" y="208" width="60" height="6" fill="#bbdefb" stroke="#1976d2"/><rect x="206" y="262" width="34" height="26" rx="5" fill="#ffecb3" stroke="#f9a825" stroke-width="3"/>
  <circle cx="284" cy="206" r="17" fill="#37474f" stroke="#111" stroke-width="2"/><circle cx="279" cy="250" r="10" fill="#90a4ae" stroke="#111" stroke-width="2"/>
  ${nh(178, 42, 90, 42, 1)}${nh(196, 156, 90, 126, 2)}${nh(214, 188, 90, 186, 3)}${nh(152, 220, 90, 238, 4)}${nh(289, 250, 350, 262, 5)}${nh(208, 276, 90, 284, 6)}</svg>`;
};
/* ---------- Bài 5: ảo giác hai đoạn thẳng; bốn vị trí đặt mắt (kèm số đọc được) ---------- */
IMGK.muilyer = () => {
  const d = (y, a, b, k) => `<path d="M130 ${y} H390 M${130 + k * 28} ${y - 22} L130 ${y} L${130 + k * 28} ${y + 22} M${390 - k * 28} ${y - 22} L390 ${y} L${390 - k * 28} ${y + 22}" stroke="#1a237e" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${k > 0 ? 108 : 84}" y="${y + 7}" font-size="22" font-weight="700" text-anchor="middle">${a}</text><text x="${k > 0 ? 412 : 436}" y="${y + 7}" font-size="22" font-weight="700" text-anchor="middle">${b}</text>`;
  return svgOpen(520, 190) + `<rect width="520" height="190" fill="#fff"/>` + d(50, 'A', 'B', 1) + d(140, 'C', 'D', -1) + '</svg>';
};
IMGK.eyes = () => {
  const X0 = 50, K = 62, ex = X0 + 5 * K, yV = 150, yT = 176, W = 600;
  let s = svgOpen(W, 240) + `<rect width="${W}" height="240" fill="#fbf6ea"/><rect x="${X0}" y="${yV}" width="${ex - X0}" height="26" rx="3" fill="#42a5f5" stroke="#1565c0" stroke-width="2"/><rect x="${X0 - 14}" y="${yT}" width="${8 * K + 28}" height="48" rx="4" fill="#fff8d8" stroke="#a88b3c" stroke-width="2"/>`;
  for (let mm = 0; mm <= 80; mm++) { const x = X0 + mm * K / 10, h = mm % 10 === 0 ? 17 : mm % 5 === 0 ? 12 : 7; s += `<line x1="${x}" y1="${yT}" x2="${x}" y2="${yT + h}" stroke="#222" stroke-width="${mm % 10 ? .8 : 1.5}"/>`; if (mm % 10 === 0) s += `<text x="${x}" y="${yT + 36}" font-size="15" text-anchor="middle">${mm / 10}</text>`; }
  [[130, 40, 1], [235, 30, 2], [ex, 26, 3], [500, 40, 4]].forEach(([x, y, n]) => { const k = (yT - y) / (yV - y), xt = x + (ex - x) * k, dung = n === 3; s += `<line x1="${x}" y1="${y + 8}" x2="${xt.toFixed(1)}" y2="${yT}" stroke="${dung ? '#1b7a43' : '#c62828'}" stroke-width="2" stroke-dasharray="6 4"/><circle cx="${xt.toFixed(1)}" cy="${yT}" r="3.5" fill="${dung ? '#1b7a43' : '#c62828'}"/>` + matNhin(x, y) + numLbl(x + (n < 3 ? -36 : 36), y + 7, n); });
  return s + `<text x="${X0 + 8 * K + 8}" y="${yT + 44}" font-size="12" text-anchor="end">cm</text></svg>`;
};
/* ---------- Bài 6: bốn loại cân ---------- */
IMGK.scales4 = () => {
  let s = svgOpen(600, 200) + `<rect width="600" height="200" fill="#fdfbff"/>`;
  s += `<rect x="20" y="112" width="110" height="50" rx="8" fill="#eceff1" stroke="#546e7a" stroke-width="2"/><rect x="33" y="100" width="84" height="12" rx="3" fill="#b0bec5" stroke="#78909c"/><rect x="36" y="124" width="78" height="26" rx="3" fill="#263238"/><text x="106" y="143" font-size="15" font-family="monospace" text-anchor="end" fill="#76ff03">${dec('0.00')} g</text><path d="M28 100 V52 H122 V100" fill="#e3f2fd" fill-opacity=".45" stroke="#90a4ae" stroke-width="2"/>` + numLbl(75, 190, 1);
  s += `<rect x="170" y="70" width="100" height="95" rx="16" fill="#43a047"/><circle cx="220" cy="118" r="36" fill="#fff"/>${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<line x1="${(220 + 29 * Math.cos(a)).toFixed(1)}" y1="${(118 + 29 * Math.sin(a)).toFixed(1)}" x2="${(220 + 34 * Math.cos(a)).toFixed(1)}" y2="${(118 + 34 * Math.sin(a)).toFixed(1)}" stroke="#333" stroke-width="2"/>`; }).join('')}<line x1="220" y1="118" x2="220" y2="92" stroke="#d32f2f" stroke-width="3"/><circle cx="220" cy="118" r="4" fill="#b71c1c"/><path d="M160 58 h120 l-10 12 h-100z" fill="#cfd8dc" stroke="#90a4ae" stroke-width="2"/>` + numLbl(220, 190, 2);
  s += `<rect x="388" y="20" width="10" height="126" fill="#90a4ae" stroke="#546e7a"/><rect x="334" y="20" width="96" height="8" fill="#78909c"/><rect x="346" y="50" width="60" height="28" rx="4" fill="#eceff1" stroke="#546e7a" stroke-width="2"/><path d="M352 64 h48 M356 58 v6 M366 58 v6 M376 58 v6 M386 58 v6 M396 58 v6" stroke="#333" stroke-width="1.5"/><rect x="372" y="62" width="7" height="10" fill="#d32f2f"/><path d="M308 146 h118 l8 18 h-134z" fill="#90caf9" stroke="#1565c0" stroke-width="2"/><path d="M328 141 q4 -16 16 -14 q8 2 4 14z M352 141 q-2 -16 12 -14 q14 2 10 14z" fill="#e3f2fd" stroke="#1565c0" stroke-width="1.5"/>` + numLbl(370, 190, 3);
  s += `<line x1="466" y1="70" x2="592" y2="70" stroke="#6d4c41" stroke-width="7"/>`; for (let i = 0; i < 10; i++) s += `<line x1="${506 + i * 8.5}" y1="63" x2="${506 + i * 8.5}" y2="73" stroke="#fff" stroke-width="1.5"/>`;
  s += `<line x1="492" y1="40" x2="492" y2="70" stroke="#555" stroke-width="3"/><path d="M484 40 q8 -16 16 0" stroke="#555" stroke-width="4" fill="none"/><path d="M476 72 L456 122 M476 72 L500 122" stroke="#555" stroke-width="1.5"/><path d="M448 122 h60 l-10 16 h-40z" fill="#bcaaa4" stroke="#6d4c41" stroke-width="2"/><line x1="560" y1="70" x2="560" y2="98" stroke="#555" stroke-width="2"/><path d="M550 98 h20 l5 28 h-30z" fill="#424242"/>` + numLbl(530, 190, 4);
  return s + '</svg>';
};
/* ---------- Bài 8: bốn cách đặt nhiệt kế; bốn loại nhiệt kế; thang Xen-xi-út ---------- */
IMGK.setups4 = () => {
  let s = svgOpen(560, 270) + `<rect width="560" height="270" fill="#fdfbff"/>`;
  [[1, 0, 221], [2, 0, 118], [3, 0, 186], [4, 34, 190]].forEach(([n, dx, by], i) => {
    const cx = 72 + i * 139, tx = cx + dx, top = by - 100;
    s += `<rect x="${cx - 43}" y="140" width="86" height="88" fill="#81d4fa" opacity=".75"/><rect x="${tx - 6}" y="${top}" width="12" height="100" rx="6" fill="#fff" stroke="#607d8b" stroke-width="1.5"/>${[0, 1, 2, 3, 4, 5].map(k => `<path d="M${tx - 5} ${top + 12 + k * 13} h5" stroke="#333"/>`).join('')}<rect x="${tx - 1.5}" y="${by - 58}" width="3" height="58" fill="#e53935"/><circle cx="${tx}" cy="${by}" r="8" fill="#e53935" stroke="#8e0000" stroke-width="1.5"/>`;
    s += `<path d="M${cx - 48} 112 L${cx - 45} 230 H${cx + 45} L${cx + 48} 112" fill="none" stroke="#546e7a" stroke-width="4" stroke-linejoin="round"/>` + numLbl(cx, 262, n);
  });
  return s + '</svg>';
};
IMGK.thermos4 = () => {
  let s = svgOpen(600, 225) + `<rect width="600" height="225" fill="#fdfbff"/>`;
  s += `<rect x="60" y="24" width="20" height="142" rx="10" fill="#fff" stroke="#607d8b" stroke-width="1.5"/><path d="M64 160 h12 v18 a6 6 0 0 1 -12 0z" fill="#90a4ae" stroke="#546e7a"/><rect x="68.5" y="96" width="3" height="70" fill="#78909c"/>`; for (let i = 0; i <= 14; i++) { const y = 150 - i * 8; s += `<line x1="60" y1="${y}" x2="${i % 2 ? 65 : 68}" y2="${y}" stroke="#333"/>`; if (i % 2 === 0) s += `<text x="${i % 4 === 0 ? 54 : 54}" y="${y + 4}" font-size="11" text-anchor="end">${35 + i / 2}</text>`; } s += numLbl(70, 215, 1);
  s += `<rect x="165" y="18" width="80" height="176" rx="8" fill="#fff3e0" stroke="#795548" stroke-width="3"/><circle cx="205" cy="27" r="3" fill="#795548"/><rect x="200" y="36" width="10" height="128" rx="5" fill="#fff" stroke="#bcaaa4"/><circle cx="205" cy="170" r="10" fill="#e53935"/><rect x="202.5" y="92" width="5" height="74" fill="#e53935"/>`; for (let i = 0; i <= 7; i++) { const y = 156 - i * 16; s += `<line x1="190" y1="${y}" x2="198" y2="${y}" stroke="#333"/><text x="187" y="${y + 4}" font-size="11" text-anchor="end">${-20 + i * 10}</text>`; } s += numLbl(205, 215, 2);
  s += `<rect x="321" y="10" width="14" height="172" rx="7" fill="#fff" stroke="#607d8b" stroke-width="1.5"/><circle cx="328" cy="184" r="8" fill="#d32f2f"/><rect x="326" y="118" width="4" height="66" fill="#d32f2f"/>`; for (let i = 0; i <= 12; i++) { const y = 164 - i * 11.5; s += `<line x1="321" y1="${y}" x2="327" y2="${y}" stroke="#333"/>`; if (i % 2 === 1) s += `<text x="317" y="${y + 4}" font-size="11" text-anchor="end">${-10 + i * 10}</text>`; } s += numLbl(328, 215, 3);
  s += `<path d="M430 60 h110 q22 0 22 22 v18 q0 22 -22 22 h-40 l-14 56 h-28 l10 -56 h-38 q-14 0 -14 -14 v-34 q0 -14 14 -14z" fill="#e3f2fd" stroke="#1976d2" stroke-width="3"/><rect x="446" y="76" width="60" height="30" rx="4" fill="#263238"/><text x="476" y="97" font-size="14" font-family="monospace" text-anchor="middle" fill="#76ff03">${dec('36.6')}</text><path d="M562 88 H592" stroke="#e53935" stroke-dasharray="4 3" stroke-width="3"/>` + numLbl(490, 215, 4);
  return s + '</svg>';
};
IMGK.celsius = () => {
  let s = svgOpen(460, 260) + `<rect width="460" height="260" fill="#fdfbff"/>`;
  const th = (x, top) => `<rect x="${x - 7}" y="20" width="14" height="190" rx="7" fill="#fff" stroke="#607d8b" stroke-width="1.5"/><circle cx="${x}" cy="214" r="11" fill="#1e88e5"/><rect x="${x - 2}" y="${top}" width="4" height="${214 - top}" fill="#1e88e5"/><line x1="${x - 16}" y1="${top}" x2="${x + 16}" y2="${top}" stroke="#c62828" stroke-width="3"/>`;
  s += `<path d="M44 178 h116 v70 h-116z" fill="#b3e5fc" opacity=".8" stroke="#4fc3f7" stroke-width="2"/>`; [[52, 186], [120, 184], [60, 214], [126, 212]].forEach(([x, y]) => s += `<rect x="${x}" y="${y}" width="24" height="20" rx="3" fill="#e1f5fe" stroke="#0288d1" stroke-width="1.5"/>`);
  s += th(100, 172);
  s += `<rect x="270" y="222" width="150" height="28" fill="#4fc3f7"/><path d="M262 150 V250 H428 V150" fill="none" stroke="#546e7a" stroke-width="4"/>${[290, 316, 376, 402].map((x, i) => `<circle cx="${x}" cy="${238 - i % 2 * 6}" r="5" fill="#fff" stroke="#0288d1"/><path d="M${x} 206 q-9 -14 0 -26 q9 -12 0 -26" stroke="#90a4ae" stroke-width="4" fill="none"/>`).join('')}` + th(345, 40);
  return s + '</svg>';
};
/* ---------- Bài 10: sơ đồ chuyển thể (ghi chữ), đồ thị đun nóng ---------- */
IMGK.cycle = () => {
  const o = (x, y, f, k, t) => `<rect x="${x}" y="${y}" width="124" height="60" rx="14" fill="${f}" stroke="${k}" stroke-width="3"/><text x="${x + 62}" y="${y + 38}" font-size="22" font-weight="700" text-anchor="middle" fill="#1b2a33">${tr(t)}</text>`, c = '#c2185b';
  return svgOpen(560, 260) + `<rect width="560" height="260" fill="#fbf6ea"/>` + o(18, 184, '#bbdefb', '#1565c0', L('Rắn', 'Solid', 'Solide')) + o(218, 14, '#b2dfdb', '#00695c', L('Lỏng', 'Liquid', 'Liquide')) + o(418, 184, '#eceff1', '#546e7a', L('Khí', 'Gas', 'Gaz'))
    + dauTen(122, 180, 248, 82, c) + dauTen(212, 58, 66, 176, c) + dauTen(312, 82, 438, 180, c) + dauTen(494, 176, 348, 58, c) + numLbl(204, 156, 1) + numLbl(112, 98, 2) + numLbl(356, 156, 3) + numLbl(450, 98, 4) + '</svg>';
};
/* ---------- Bài 12: hai mạch điện (1) đèn sáng, (2) đèn tắt ---------- */
IMGK.anim_circuit = () => {
  const m = (x, c, on, n) => `<g transform="translate(${x} 0)"><rect x="4" y="4" width="282" height="196" rx="12" fill="#fff" stroke="#c9b6d9" stroke-width="2"/><path d="M50 150 V52 H122 M168 52 H252 V150 H226 M82 150 H112" stroke="#37474f" stroke-width="4" fill="none"/><rect x="20" y="132" width="62" height="36" rx="5" fill="#ffca28" stroke="#5d4037" stroke-width="2"/><text x="51" y="156" font-size="17" font-weight="700" text-anchor="middle">+ −</text>${on ? '<circle cx="145" cy="52" r="42" fill="#ffeb3b" opacity=".4"/>' : ''}<circle cx="145" cy="52" r="24" fill="${on ? '#ffeb3b' : '#eceff1'}" stroke="#757575" stroke-width="3"/><path d="M134 62 L140 46 L150 46 L156 62" stroke="#5d4037" stroke-width="2.5" fill="none"/><rect x="112" y="136" width="114" height="28" rx="5" fill="${c}" stroke="#455a64" stroke-width="2"/></g>` + numLbl(x + 145, 228, n);
  return svgOpen(590, 240) + `<rect width="590" height="240" fill="#fbf6ea"/>` + m(2, '#e07a3f', 1, 1) + m(298, '#ef5350', 0, 2) + '</svg>';
};
/* ---------- Bài 14: củi nguyên khúc và củi chẻ nhỏ ---------- */
IMGK.wood2 = () => {
  const go = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="#8d5a34" stroke="#4e342e" stroke-width="2.5"/><path d="M${x + h * .7} ${y + h * .32} H${x + w - h} M${x + h} ${y + h * .62} H${x + w - h * 1.3}" stroke="#6d4327" stroke-width="2"/><ellipse cx="${x + w - h * .32}" cy="${y + h / 2}" rx="${h * .3}" ry="${h * .47}" fill="#e3b778" stroke="#4e342e" stroke-width="2.5"/><ellipse cx="${x + w - h * .32}" cy="${y + h / 2}" rx="${h * .14}" ry="${h * .24}" fill="none" stroke="#a66a34" stroke-width="2"/>`;
  let s = svgOpen(520, 210) + `<rect width="520" height="210" fill="#fbf6ea"/>` + go(26, 76, 206, 84);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) s += go(286 + c * 108 + (r % 2) * 8, 138 - r * 25, 100, 21);
  return s + numLbl(125, 198, 1) + numLbl(395, 198, 2) + '</svg>';
};
/* ---------- Bài 15: bốn mẫu thực phẩm ---------- */
IMGK.iod4 = ({ e = ['🍚', '🥩', '🥔', '🥚'], blue = [1, 0, 1, 0] }) => {
  const co = blue.some(Boolean); let s = svgOpen(560, 170) + `<rect width="560" height="170" fill="#fbf6ea"/>`;
  e.forEach((t, i) => { const x = 80 + i * 135; s += `<ellipse cx="${x}" cy="104" rx="60" ry="22" fill="#eceff1" stroke="#90a4ae" stroke-width="2"/>` + iconVe(t, x, 64, 48) + (co ? `<ellipse cx="${x}" cy="108" rx="26" ry="9" fill="${blue[i] ? '#3a2a8c' : '#a1662f'}" opacity="${blue[i] ? .92 : .5}"/>` : `<path d="M${x + 40} 14 q-8 13 0 19 q8 -6 0 -19z" fill="#8d4a2a"/>`) + numLbl(x, 155, i + 1); });
  return s + '</svg>';
};
/* ---------- Bài 16: (1) nước muối, (2) nước lẫn bột đá vôi đã lắng, (3) nước và dầu ăn ---------- */
IMGK.coc3 = () => svgOpen(540, 195) + `<rect width="540" height="195" fill="#fdfbff"/>` + [0, 1, 2].map(i => { const x = 40 + i * 175, nuoc = `<path d="M${x + 4} 50 L${x + 12} 147 Q${x + 60} 158 ${x + 108} 147 L${x + 116} 50Z" fill="#b3dcf5"/>`;
  return nuoc + (i === 1 ? `<path d="M${x + 11} 126 Q${x + 60} 118 ${x + 109} 126 L${x + 108} 147 Q${x + 60} 158 ${x + 12} 147Z" fill="#f5f5f0" stroke="#bdbdbd" stroke-width="2"/>` : i === 2 ? `<path d="M${x + 4} 50 L${x + 6.5} 80 H${x + 113.5} L${x + 116} 50Z" fill="#f9c80e" stroke="#c79a00" stroke-width="1.5"/>` : '') + `<path d="M${x} 20 L${x + 10} 150 Q${x + 60} 162 ${x + 110} 150 L${x + 120} 20" fill="none" stroke="#78909c" stroke-width="4"/>` + numLbl(x + 60, 187, i + 1); }).join('') + '</svg>';
/* ---------- Bài 17: lọc; cô cạn (trước – sau) ---------- */
IMGK.anim_loc = () => svgOpen(420, 290) + `<rect width="420" height="290" fill="#fdfbff"/><rect x="70" y="270" width="260" height="10" rx="4" fill="#78909c"/><rect x="82" y="16" width="9" height="256" fill="#90a4ae"/><path d="M86 86 H168" stroke="#90a4ae" stroke-width="7"/>
  <path d="M150 40 H290 L228 122 V176 H212 V122Z" fill="#eef6fb" stroke="#607d8b" stroke-width="4" stroke-linejoin="round"/><path d="M162 48 H278 L220 124Z" fill="#fff" stroke="#bcaaa4" stroke-width="2" stroke-dasharray="6 3"/><path d="M174 64 H266 L220 124Z" fill="#c8a26b"/><path d="M196 92 H244 L220 124Z" fill="#8d6b3a"/>
  <path d="M340 4 L262 30 L276 62 L352 40Z" fill="#d7c19b" stroke="#607d8b" stroke-width="3"/><path d="M266 36 Q252 44 248 64" stroke="#c8a26b" stroke-width="6" fill="none"/>
  <path d="M170 196 V270 H270 V196" fill="none" stroke="#607d8b" stroke-width="4"/><rect x="173" y="230" width="94" height="38" fill="#b3e5fc"/>${[184, 204, 222].map(y => `<path d="M220 ${y} q-5 8 0 11 q5 -3 0 -11z" fill="#29b6f6"/>`).join('')}</svg>`;
IMGK.anim_cocan = () => {
  const bat = (x, sau) => `<g transform="translate(${x} 0)"><path d="M-70 88 Q0 168 70 88Z" fill="#f5f5f5" stroke="#757575" stroke-width="4"/>${sau ? [[-26, 114], [-10, 120], [6, 118], [20, 112], [-16, 108], [2, 108], [14, 122]].map(([a, b]) => `<rect x="${a}" y="${b}" width="10" height="10" fill="#fff" stroke="#546e7a" stroke-width="1.5"/>`).join('') : `<path d="M-60 98 Q0 152 60 98Z" fill="#90caf9"/>${[-28, 0, 28].map(z => `<path d="M${z} 74 q-9 -13 0 -24 q9 -12 0 -26" stroke="#90a4ae" stroke-width="5" fill="none"/>`).join('')}`}<path d="M-56 138 H56 M-50 138 L-66 216 M50 138 L66 216" stroke="#5d4037" stroke-width="4"/>${sau ? '' : `<path d="M0 146 q-15 22 0 34 q15 -12 0 -34z" fill="#ff9800"/><path d="M0 158 q-6 11 0 18 q6 -7 0 -18z" fill="#fff176"/>`}<rect x="-7" y="180" width="14" height="8" fill="#9e9e9e"/><path d="M-24 188 H24 Q30 204 24 216 H-24 Q-30 204 -24 188Z" fill="#c5e1f5" stroke="#607d8b" stroke-width="2.5"/></g>`;
  return svgOpen(480, 226) + `<rect width="480" height="226" fill="#fdfbff"/>` + bat(110, 0) + dauTen(204, 110, 272, 110, '#8e1f8f', 7) + bat(368, 1) + '</svg>';
};
/* ---------- Bài 18 – 21: tế bào ---------- */
IMGK.tb_dv_tv = () => svgOpen(540, 230) + `<rect width="540" height="230" fill="#fdfbff"/><path d="M40 110 C35 40 130 22 180 40 C250 60 260 130 230 170 C200 208 80 205 55 175Z" fill="#ffe0d6" stroke="#c48b7e" stroke-width="4"/><circle cx="150" cy="110" r="27" fill="#ce93d8" stroke="#6a1b9a" stroke-width="3"/>${[[90, 80], [205, 85], [100, 150], [190, 155]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="5" fill="#f6a58f"/>`).join('')}${numLbl(150, 222, 1)}
  <rect x="306" y="26" width="208" height="160" rx="10" fill="#a5cf72" stroke="#33691e" stroke-width="4"/><rect x="317" y="37" width="186" height="138" rx="6" fill="#f1f8e9" stroke="#8d6e63" stroke-width="2"/><rect x="366" y="62" width="112" height="86" rx="26" fill="#cfe8f8" stroke="#5b9bc4" stroke-width="2.5"/><circle cx="341" cy="70" r="17" fill="#ce93d8" stroke="#6a1b9a" stroke-width="3"/>${[[340, 116], [344, 150], [392, 160], [440, 160], [488, 140], [490, 88], [470, 50], [410, 50]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="6.5" fill="#43a047" stroke="#1b5e20" stroke-width="1.5"/>`).join('')}${numLbl(410, 222, 2)}</svg>`;
IMGK.anim_chia = () => {
  const tb = (x, r) => `<circle cx="${x}" cy="90" r="${r}" fill="#ffe0d6" stroke="#c48b7e" stroke-width="3.5"/><circle cx="${x}" cy="90" r="${r * .3}" fill="#8e24aa"/>`;
  return svgOpen(580, 180) + `<rect width="580" height="180" fill="#fdfbff"/>` + tb(48, 26) + dauTen(84, 90, 122, 90, '#8e1f8f') + tb(176, 45) + dauTen(230, 90, 268, 90, '#8e1f8f') + `<g><path d="M276 90 a38 42 0 0 1 58 -36 a38 42 0 1 1 0 72 a38 42 0 0 1 -58 -36z" fill="#ffe0d6" stroke="#c48b7e" stroke-width="3.5"/><circle cx="306" cy="90" r="11" fill="#8e24aa"/><circle cx="362" cy="90" r="11" fill="#8e24aa"/></g>` + dauTen(406, 90, 444, 90, '#8e1f8f') + tb(484, 28) + tb(544, 28) + '</svg>';
};
IMGK.anim_vk = () => {
  const vk = (x, y) => `<rect x="${x - 11}" y="${y - 5}" width="22" height="10" rx="5" fill="#7e57c2" stroke="#4527a0" stroke-width="1.5"/>`;
  let s = svgOpen(580, 170) + `<rect width="580" height="170" fill="#fdfbff"/>`;
  [1, 2, 4, 0, 16].forEach((n, i) => { const x = 58 + i * 116; s += `<circle cx="${x}" cy="66" r="50" fill="#fffef4" stroke="#263238" stroke-width="4"/>`; if (!n) s += `<text x="${x}" y="86" font-size="58" font-weight="800" text-anchor="middle" fill="#c62828">?</text>`; const c = n > 4 ? 4 : n > 1 ? 1 : 1, col = n === 16 ? 3 : 1; for (let k = 0; k < n; k++) { const h = n === 16 ? Math.ceil(16 / 3) : n, cx = x + (n === 16 ? (Math.floor(k / 6) - 1) * 26 : 0), so = n === 16 ? (Math.floor(k / 6) < 2 ? 6 : 4) : n; s += vk(cx, 66 + ((n === 16 ? k % 6 : k) - (so - 1) / 2) * 14); } s += `<text x="${x}" y="150" font-size="20" font-weight="800" text-anchor="middle" fill="#6a1070">${n || '?'}</text>`; if (i < 4) s += dauTen(x + 51, 66, x + 66, 66, '#8e1f8f', 3.5); });
  return s + '</svg>';
};
IMGK.tieuban4 = () => o4(i => {
  const vong = g => `<clipPath id="tb4${i}"><circle cx="65" cy="65" r="58"/></clipPath><circle cx="65" cy="65" r="58" fill="#fffef4"/><g clip-path="url(#tb4${i})">${g}</g><circle cx="65" cy="65" r="58" fill="none" stroke="#263238" stroke-width="4"/>`;
  if (i === 0) return `<g transform="translate(65 65)">${vayHanh(58, 'tb4h')}</g>`;
  if (i === 1) return vong([[45, 48], [88, 60], [58, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="21" fill="#ffd9a0" stroke="#e08a2c" stroke-width="3"/><circle cx="${x + 4}" cy="${y - 3}" r="7" fill="#e65100"/>`).join(''));
  if (i === 2) return vong([[30, 40], [56, 30], [84, 36], [106, 58], [40, 66], [68, 62], [92, 84], [34, 92], [62, 94], [80, 112], [50, 114]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="13" ry="11" fill="#ef7a7a" stroke="#c62828" stroke-width="1.5"/><ellipse cx="${x}" cy="${y}" rx="5" ry="4" fill="#f8b4b4"/>`).join(''));
  return vong([[34, 40, 20], [66, 30, -30], [94, 48, 60], [50, 66, 0], [82, 76, 25], [36, 92, -40], [64, 100, 10], [98, 92, -15], [60, 48, 80]].map(([x, y, g]) => `<rect x="-9" y="-3" width="18" height="6" rx="3" fill="#7e57c2" transform="translate(${x} ${y}) rotate(${g})"/>`).join(''));
});
/* ---------- Bài 23: tế bào cơ tim → mô cơ tim → tim → hệ tuần hoàn → cơ thể ---------- */
IMGK.cap_do = () => {
  const tbc = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-40 -13 L-26 -13 L-22 -20 L22 -14 L40 -14 V14 H24 L20 20 L-22 14 L-40 14Z" fill="#f28b82" stroke="#b3261e" stroke-width="2.5"/>${[-28, -18, 16, 26].map(a => `<path d="M${a} -12 V12" stroke="#d9564b" stroke-width="2"/>`).join('')}<ellipse rx="8" ry="6" fill="#6a1b9a"/></g>`;
  const tim = `<path d="M-4 -28 q-2 -18 8 -20 l6 0 q-4 8 -2 16 q26 -6 30 18 q2 32 -30 52 q-36 -14 -40 -42 q-2 -24 28 -24z" fill="#d9443a" stroke="#8e1b13" stroke-width="3"/><path d="M8 -46 q12 -12 22 0 v14" stroke="#8e1b13" stroke-width="7" fill="none"/><path d="M-16 -26 V-46" stroke="#1565c0" stroke-width="8"/><path d="M2 -10 q10 18 0 40" stroke="#8e1b13" stroke-width="2.5" fill="none"/>`;
  const nguoi = (m, k) => `<circle cy="-52" r="13" fill="${m}" stroke="${k}" stroke-width="2"/><path d="M-9 -38 H9 Q22 -36 24 -20 L28 12 L20 13 L14 -14 V12 L12 58 H2 V18 H-2 V58 H-12 L-14 12 V-14 L-20 13 L-28 12 L-24 -20 Q-22 -36 -9 -38Z" fill="${m}" stroke="${k}" stroke-width="2"/>`;
  const v = [tbc(60, 70, 1), [[42, 40], [78, 48], [42, 66], [78, 76], [42, 93], [78, 102]].map(([x, y]) => tbc(x, y, .5)).join(''), `<g transform="translate(300 74)">${tim}</g>`,
    `<g transform="translate(420 70)">${nguoi('#fdf3ee', '#bcaaa4')}<path d="M3 -22 V-50 M3 -14 L20 0 M3 -8 V14 L7 54" stroke="#d32f2f" stroke-width="2.6" fill="none"/><path d="M-3 -22 V-50 M-3 -14 L-20 0 M-3 -8 V14 L-7 54" stroke="#1565c0" stroke-width="2.6" fill="none"/><path d="M0 -10 q-9 -4 -7 -11 q4 -6 8 0 q5 -6 8 0 q1 7 -9 11z" fill="#c62828"/></g>`, `<g transform="translate(540 70)">${nguoi('#f1c7a3', '#8d5a34')}<path d="M-14 -34 H14 L14 12 H-14Z" fill="#42a5f5"/><path d="M-13 12 H13 L12 34 H2 V20 H-2 V34 H-12Z" fill="#283593"/></g>`];
  v[1] = `<g transform="translate(120 0)">${v[1]}</g>`;
  return svgOpen(600, 172) + `<rect width="600" height="172" fill="#fdfbff"/>` + v.map((g, i) => g + numLbl(60 + i * 120, 162, i + 1) + (i < 4 ? dauTen(109 + i * 120, 70, 131 + i * 120, 70, '#8e1f8f', 4) : '')).join('') + '</svg>';
};
/* ---------- Bài 29: virus; Bài 30: đường truyền bệnh sốt rét; Bài 32: nấm mũ bổ dọc ---------- */
IMGK.virus_ct = () => svgOpen(380, 290) + `<rect width="380" height="290" fill="#fdfbff"/><g transform="translate(170 140)"><polygon points="0,-108 94,-54 94,54 0,108 -94,54 -94,-54" fill="#b39ddb" stroke="#5e35b1" stroke-width="5"/><polygon points="0,-84 73,-42 73,42 0,84 -73,42 -73,-42" fill="#f3eefb" stroke="#5e35b1" stroke-width="2"/><path d="M-48 -22 q14 -24 28 0 t28 0 t28 0 M-48 6 q14 -24 28 0 t28 0 t28 0 M-40 34 q14 -24 28 0 t28 0 t18 -4" stroke="#c62828" stroke-width="5" fill="none"/></g><path d="M254 104 L320 66 M206 146 L320 176" stroke="#333" stroke-width="2.5"/><circle cx="254" cy="104" r="4"/><circle cx="206" cy="146" r="4"/>${numLbl(340, 68, 1)}${numLbl(340, 184, 2)}</svg>`;
IMGK.anim_muoi = () => {
  const ng = (x, benh) => `<g transform="translate(${x} 0)"><circle cy="96" r="34" fill="#f6cfa8" stroke="#8d5a34" stroke-width="3"/><path d="M-34 88 Q-30 56 0 58 Q30 56 34 88 Q14 72 -34 88Z" fill="#3e2723"/><circle cx="-11" cy="98" r="3.5"/><circle cx="11" cy="98" r="3.5"/>${benh ? '<path d="M-10 118 q10 -9 20 0" stroke="#5d4037" stroke-width="3" fill="none"/><path d="M6 114 L40 100" stroke="#fff" stroke-width="7"/><path d="M6 114 L40 100" stroke="#90a4ae" stroke-width="1.5"/><path d="M40 60 q8 12 0 16 q-8 -4 0 -16z" fill="#4fc3f7"/><circle cx="-20" cy="108" r="6" fill="#ef9a9a"/><circle cx="20" cy="104" r="5" fill="#ef9a9a"/>' : '<path d="M-10 112 q10 10 20 0" stroke="#5d4037" stroke-width="3" fill="none"/>'}<path d="M-46 176 Q-44 134 0 134 Q44 134 46 176Z" fill="${benh ? '#90a4ae' : '#66bb6a'}"/></g>`;
  const muoi = `<g><path d="M-16 0 q10 -8 22 -2" stroke="#37474f" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="12" cy="-1" r="5.5" fill="#263238"/><path d="M16 1 L30 10" stroke="#263238" stroke-width="2"/><ellipse cx="-8" cy="-12" rx="17" ry="5" fill="#b0bec5" opacity=".85" transform="rotate(24 -8 -12)"/><path d="M0 2 l-8 14 l-6 6 M4 3 l2 14 l-4 8 M-6 2 l-12 10 l-8 4" stroke="#37474f" stroke-width="1.8" fill="none"/></g>`;
  return svgOpen(480, 190) + `<rect width="480" height="190" fill="#e3f2fd"/>` + ng(76, 1) + ng(404, 0) + `<path id="dgMuoi" d="M96 52 Q240 -20 366 56" fill="none" stroke="#c62828" stroke-width="3" stroke-dasharray="8 6"/>` + `<polygon points="372,60 354,56 364,43" fill="#c62828"/><g transform="translate(240 24)">${muoi}<animateMotion path="M-140 26 Q0 -46 122 30" dur="5s" repeatCount="indefinite"/></g></svg>`;
};
IMGK.nam_mu = () => {
  let phien = ''; for (let i = 0; i <= 12; i++) { const x = 72 + i * 14; if (Math.abs(x - 156) < 24) continue; phien += `<path d="M${x} ${(118 - 34 * Math.sin(Math.PI * (i + 1) / 14)).toFixed(1)} V124" stroke="#a1887f" stroke-width="4"/>`; }
  return svgOpen(360, 300) + `<rect width="360" height="300" fill="#eef7ee"/><rect y="236" width="360" height="64" fill="#a1806f"/><path d="M50 122 Q60 24 156 22 Q252 24 262 122 Q156 96 50 122Z" fill="#cbb7a7" stroke="#6d4c41" stroke-width="4"/>${phien}<path d="M136 104 Q146 170 134 236 H178 Q166 170 176 104Z" fill="#f5efe9" stroke="#6d4c41" stroke-width="4"/><path d="M114 250 Q112 214 136 214 M198 250 Q200 214 176 214 M114 250 Q156 266 198 250" stroke="#6d4c41" stroke-width="4" fill="none"/><path d="M140 258 q-14 18 -44 14 M156 260 q-2 18 -18 30 M172 258 q14 20 44 14 M184 256 q18 8 34 2 M126 256 q-18 8 -34 4" stroke="#fff" stroke-width="3" fill="none"/>
  <g stroke="#333" stroke-width="2"><path d="M222 52 H300 M232 116 L300 126 M168 180 H300 M206 272 L300 262"/></g>${numLbl(322, 59, 1)}${numLbl(322, 133, 2)}${numLbl(322, 187, 3)}${numLbl(322, 269, 4, '#fff')}</svg>`;
};
/* ---------- Bài 40, 41, 45: lực ---------- */
IMGK.luc4 = () => o4(i => [
  () => `<path d="M0 122 H130" stroke="#7cb342" stroke-width="8"/><circle cx="88" cy="96" r="22" fill="#fff" stroke="#333" stroke-width="3"/><polygon points="88,86 97,93 94,104 82,104 79,93" fill="#333"/><path d="M4 30 L30 72 L60 98" stroke="#f1c7a3" stroke-width="17" fill="none" stroke-linejoin="round"/><path d="M34 100 Q50 84 66 92 L66 110 H30Z" fill="#1e88e5" stroke="#0d47a1" stroke-width="2"/>`,
  () => `<path d="M0 122 H130" stroke="#90a4ae" stroke-width="6"/><path d="M50 42 L60 50 V100 H122 V62 H60" fill="none" stroke="#455a64" stroke-width="5"/><rect x="66" y="64" width="24" height="33" fill="#d7a86e" stroke="#8d5a34"/><rect x="92" y="74" width="24" height="23" fill="#d7a86e" stroke="#8d5a34"/><circle cx="72" cy="111" r="9" fill="#263238"/><circle cx="110" cy="111" r="9" fill="#263238"/><path d="M0 58 L34 46" stroke="#42a5f5" stroke-width="16"/><path d="M30 48 L50 42" stroke="#f1c7a3" stroke-width="13" stroke-linecap="round"/>`,
  () => `<path d="M8 42 H44 a22 22 0 0 1 0 46 H8 V74 H42 a9 9 0 0 0 0 -18 H8Z" transform="translate(0 0) scale(-1 1) translate(-74 0)" fill="#e53935" stroke="#8e0000" stroke-width="2"/><path d="M66 42 H54 V56 H66Z M66 74 H54 V88 H66Z" fill="#cfd8dc" stroke="#546e7a" stroke-width="2"/><path d="M96 58 V72 M96 65 H122 L128 65" stroke="#546e7a" stroke-width="6"/><path d="M90 48 H74 M90 65 H72 M90 82 H74" stroke="#1565c0" stroke-width="2.5" stroke-dasharray="5 3"/>`,
  () => `<path d="M0 122 H130" stroke="#90a4ae" stroke-width="6"/><path d="M26 60 H104" stroke="#546e7a" stroke-width="8"/><rect x="10" y="40" width="16" height="40" rx="3" fill="#263238"/><rect x="104" y="40" width="16" height="40" rx="3" fill="#263238"/><path d="M65 130 V80" stroke="#42a5f5" stroke-width="20"/><path d="M65 84 V64" stroke="#f1c7a3" stroke-width="17"/><rect x="52" y="50" width="26" height="19" rx="8" fill="#f1c7a3" stroke="#8d5a34" stroke-width="2"/><path d="M58 51 v17 M65 51 v17 M72 51 v17" stroke="#8d5a34" stroke-width="1.5"/>`
][i]());
IMGK.muiten4 = () => { const m = [[65, 65, 117, 65], [65, 65, 13, 65], [65, 65, 65, 13], [65, 65, 65, 117]]; return o4(i => `<rect x="43" y="43" width="44" height="44" rx="4" fill="#d7ccc8" stroke="#6d4c41" stroke-width="2.5"/><circle cx="65" cy="65" r="5" fill="#b71c1c"/>` + dauTen(...m[i])); };
IMGK.muiten_ti = () => { const K = 62, x = 190, y = 88; return svgOpen(480, 190) + `<rect width="480" height="190" fill="#fff"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${x - 2 * K + i * K} 0 V146" stroke="#e3e3ee" stroke-width="1.5"/>`).join('')}<path d="M20 132 H460" stroke="#78909c" stroke-width="4"/><rect x="86" y="46" width="104" height="84" rx="4" fill="#d7a86e" stroke="#8d5a34" stroke-width="3"/><circle cx="${x}" cy="${y}" r="5" fill="#b71c1c"/>${dauTen(x, y, x + 3 * K, y)}${[1, 2].map(i => `<path d="M${x + i * K} ${y - 9} v18" stroke="#b71c1c" stroke-width="2.5"/>`).join('')}<path d="M40 166 H${40 + K} M40 160 v12 M${40 + K} 160 v12" stroke="#111" stroke-width="2.5"/><text x="${52 + K}" y="172" font-size="17" font-weight="700">1 cm ↔ 10 N</text></svg>`; };
IMGK.thuyen4 = () => o4(i => `<rect width="130" height="130" fill="#d6ecfa"/>${dauTen(18, 16, 62, 16, '#1565c0', 4)}<path d="${['M14 58 H72 L120 72 L72 86 H14Z', 'M14 46 H76 Q118 46 118 72 Q118 98 76 98 H14Z', 'M14 58 H112 V86 H14Z', 'M14 40 H112 V104 H14Z'][i]}" fill="#c98b4b" stroke="#6d4327" stroke-width="3.5" stroke-linejoin="round"/><path d="${['M24 66 H70 L98 72 L70 78 H24Z', 'M24 56 H76 Q106 58 106 72 Q106 86 76 88 H24Z', 'M24 66 H102 V78 H24Z', 'M24 50 H102 V94 H24Z'][i]}" fill="#f0d2a5"/>`);
/* ---------- Bài 52 – 55: bầu trời ---------- */
IMGK.thienthe4 = () => o4(i => {
  const sao = `<g fill="#fff">${[[12, 18], [112, 14], [20, 108], [118, 100], [70, 8], [8, 64], [104, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4"/>`).join('')}</g>`;
  const ten = [L('Mặt Trời', 'Sun', 'Soleil'), L('Trái Đất', 'Earth', 'Terre'), L('Mặt Trăng', 'Moon', 'Lune'), L('Thổ tinh', 'Saturn', 'Saturne')][i];
  const h = [`<circle cx="65" cy="58" r="46" fill="#ff9800" opacity=".35"/><circle cx="65" cy="58" r="36" fill="#ffc107"/><circle cx="56" cy="50" r="5" fill="#ff9800"/><circle cx="76" cy="66" r="7" fill="#ffb300"/>`,
    `<circle cx="65" cy="58" r="36" fill="#1e88e5"/><path d="M42 34 q14 -10 24 -2 q8 8 -4 14 q-12 2 -14 14 q-12 -2 -14 -12z M70 54 q18 -8 26 2 q4 16 -12 28 q-14 -8 -14 -30z M46 78 q8 -2 12 6 l-2 8 q-8 -4 -10 -14z" fill="#43a047"/><path d="M34 46 q20 6 34 0 M48 90 q14 -6 32 -2" stroke="#fff" stroke-width="3" opacity=".7" fill="none"/>`,
    `<circle cx="65" cy="58" r="36" fill="#cfcfcf"/>${[[52, 44, 8], [80, 52, 6], [62, 74, 9], [84, 74, 5], [44, 66, 4], [70, 34, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#a9a9a9"/>`).join('')}`,
    `<g transform="rotate(-18 65 58)"><ellipse cx="65" cy="58" rx="56" ry="14" fill="none" stroke="#e0c48c" stroke-width="7"/><circle cx="65" cy="58" r="28" fill="#e8bf72"/><path d="M39 50 H91 M37 62 H93 M44 74 H86" stroke="#c99a4b" stroke-width="4"/><path d="M9 58 A56 14 0 0 0 121 58" fill="none" stroke="#e0c48c" stroke-width="7"/></g>`][i];
  return sao + h + `<text x="65" y="122" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">${tr(ten)}</text>`;
}, '#0d1b3e');
IMGK.trang8 = () => {
  const cx = 200, cy = 175, R = 122; let s = svgOpen(480, 350) + `<rect width="480" height="350" fill="#0d1b3e"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#5c7099" stroke-width="1.5" stroke-dasharray="5 5"/>`;
  [60, 120, 175, 230, 290].forEach(y => s += dauTen(470, y, 404, y, '#ffd54f', 4));
  s += `<text x="438" y="34" font-size="13" font-weight="700" text-anchor="middle" fill="#ffd54f">${tr(L('Ánh sáng', 'Sunlight', 'Lumière'))}</text><text x="438" y="330" font-size="13" font-weight="700" text-anchor="middle" fill="#ffd54f">${tr(L('Mặt Trời', '', 'du Soleil'))}</text>`;
  const cau = (x, y, r, sang, toi) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${toi}"/><path d="M${x} ${y - r} A${r} ${r} 0 0 1 ${x} ${y + r}Z" fill="${sang}"/>`;
  s += cau(cx, cy, 30, '#42a5f5', '#0d3b66') + `<text x="${cx}" y="${cy + 48}" font-size="13" font-weight="700" text-anchor="middle" fill="#fff">${tr(L('Trái Đất', 'Earth', 'Terre'))}</text>`;
  for (let i = 0; i < 8; i++) { const a = -i * Math.PI / 4, x = +(cx + R * Math.cos(a)).toFixed(1), y = +(cy + R * Math.sin(a)).toFixed(1), q = R + 30; s += cau(x, y, 15, '#fff8e1', '#455a7a') + numLbl((cx + q * Math.cos(a)).toFixed(1), (cy + q * Math.sin(a) + 7).toFixed(1), i + 1, '#fff'); }
  return s + '</svg>';
};
IMGK.hemattroi = () => {
  const P = [['#b0a090', 7], ['#e8c27a', 10], ['#2196f3', 11], ['#d4562f', 9], ['#d9a066', 25], ['#e6c88a', 20], ['#80deea', 15], ['#3f6fd8', 15]]; let s = svgOpen(620, 170) + `<rect width="620" height="170" fill="#0d1b3e"/><circle cx="-34" cy="80" r="92" fill="#ffc107"/><circle cx="-34" cy="80" r="104" fill="#ff9800" opacity=".3"/>`, x = 96;
  const X = [92, 136, 184, 232, 304, 392, 474, 552];
  P.forEach(([c, r], i) => { s += `<circle cx="${X[i]}" cy="80" r="${r}" fill="${c}"/>` + (i === 5 ? `<ellipse cx="${X[i]}" cy="80" rx="37" ry="8" fill="none" stroke="#e0c48c" stroke-width="4" transform="rotate(-14 ${X[i]} 80)"/><path d="M${X[i] - 20} 78 A20 20 0 0 1 ${X[i] + 20} 74Z" fill="${c}"/>` : '') + (i === 4 ? `<path d="M${X[i] - 24} 73 h48 M${X[i] - 24} 86 h48" stroke="#b57a42" stroke-width="4"/>` : '') + numLbl(X[i], 146, i + 1, '#fff'); });
  return s + '</svg>';
};
IMGK.nganha = () => {
  const cx = 230, cy = 170; let s = svgOpen(480, 340) + `<rect width="480" height="340" fill="#070d24"/><ellipse cx="${cx}" cy="${cy}" rx="168" ry="138" fill="#27336b" opacity=".45"/>`, sd = 7; const rd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (let c = 0; c < 4; c++) for (let i = 0; i < 90; i++) { const t = i / 90, a = c * Math.PI / 2 + t * 4.4, r = 18 + t * 140, x = cx + r * Math.cos(a) + (rd() - .5) * 20, y = cy + r * .82 * Math.sin(a) + (rd() - .5) * 18; s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(.9 + rd() * 1.9).toFixed(1)}" fill="${['#fff', '#cfe0ff', '#ffe9c4'][i % 3]}" opacity="${(.95 - t * .35).toFixed(2)}"/>`; }
  s += `<ellipse cx="${cx}" cy="${cy}" rx="30" ry="24" fill="#ffe082"/>`;
  const t = .62, a = Math.PI / 2 + t * 4.4, r = 18 + t * 140, hx = +(cx + r * Math.cos(a)).toFixed(1), hy = +(cy + r * .82 * Math.sin(a)).toFixed(1);
  const d = (x, y, n, lx, ly) => `<circle cx="${x}" cy="${y}" r="6" fill="#ff5252" stroke="#fff" stroke-width="2"/><rect x="${lx - 19}" y="${ly - 17}" width="38" height="24" rx="8" fill="#070d24" opacity=".8"/>` + numLbl(lx, ly + 2, n, '#fff');
  return s + d(cx, cy, 1, cx + 30, cy - 14) + d(hx, hy, 2, hx + 26, hy - 10) + d(442, 60, 3, 442, 36) + d(30, 306, 4, 58, 300) + '</svg>';
};
/* ---------- Hình động → hình tĩnh ở trạng thái cuối (để in, xuất Word không bị kẹt ở khung đầu) ---------- */
function svgCuoi(svg) {
  if (!/<(animate|set)\b/.test(svg) || typeof DOMParser === 'undefined') return svg;
  try {
    const d = new DOMParser().parseFromString(svg.replace(/&nbsp;/g, ' '), 'image/svg+xml'); if (d.querySelector('parsererror')) return svg;
    const khung = d.documentElement.getAttribute('data-khung'); // chọn khung in khác khung cuối (ví dụ: lúc nước đá đang tan)
    d.querySelectorAll('set').forEach(n => { if (n.getAttribute('attributeName') === 'opacity' || n.getAttribute('to')) n.parentNode.setAttribute(n.getAttribute('attributeName'), n.getAttribute('to')); n.remove(); });
    d.querySelectorAll('animate').forEach(n => { const v = (n.getAttribute('values') || n.getAttribute('to') || '').split(';').map(x => x.trim()), lap = n.getAttribute('repeatCount'); if (!lap && v.length) n.parentNode.setAttribute(n.getAttribute('attributeName'), v[khung !== null && v.length > khung ? +khung : v.length - 1]); else if (lap === 'indefinite' && v.length > 1) { const a = parseFloat(v[0]), b = parseFloat(v[1]), k = (parseFloat(n.getAttribute('begin')) || 0) % 1; if (!isNaN(a + b)) n.parentNode.setAttribute(n.getAttribute('attributeName'), a + (b - a) * k); } n.remove(); });
    d.querySelectorAll('animateTransform').forEach(n => { const v = (n.getAttribute('values') || '').split(';').map(x => x.trim()).filter(Boolean), z = n.getAttribute('repeatCount') === 'indefinite' ? v[1] || v[0] : v[v.length - 1]; if (z) n.parentNode.setAttribute('transform', `${n.getAttribute('type')}(${z})`); n.remove(); });
    d.querySelectorAll('animateMotion').forEach(n => n.remove());
    return new XMLSerializer().serializeToString(d.documentElement);
  } catch (_) { return svg; }
}
