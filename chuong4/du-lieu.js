/* =====================================================================
   CHƯƠNG IV – HỖN HỢP. TÁCH CHẤT RA KHỎI HỖN HỢP – ngân hàng câu hỏi song ngữ Việt – Anh
   Cách viết: MC / TF / SA / MT / FL / MS / OD / CL (xem giải thích trong js/thu-vien.js)
   ===================================================================== */
themChuong({
  so: 4, thuMuc: 'chuong4',
  ten: L('Chương IV. Hỗn hợp. Tách chất ra khỏi hỗn hợp', 'Chapter IV. Mixtures. Separating substances from mixtures', 'Chapter IV. Mixtures. Separating substances from mixtures'),
  kiemTra: { name: L('Kiểm tra tổng hợp Chương IV', 'Chapter IV review test', 'Chapter IV review test'), desc: L('Câu hỏi trộn từ Bài 16, 17: hỗn hợp, dung dịch, tách chất.', 'Questions from Lessons 16 – 17: mixtures, solutions, separation.', 'Questions from Lessons 16 – 17.') },
  bai: [
    { id: 'B16', icon: '🥤', name: L('Bài 16. Hỗn hợp các chất', 'Lesson 16. Mixtures of substances', 'Lesson 16. Mixtures of substances'), desc: L('Dung dịch, huyền phù, nhũ tương; độ tan theo nhiệt độ (số liệu thực).', 'Solutions, suspensions, emulsions; solubility vs temperature (real data).', 'Solutions, suspensions, emulsions; solubility.'), lab: 'bai16.html' },
    { id: 'B17', icon: '⚗️', name: L('Bài 17. Tách chất khỏi hỗn hợp', 'Lesson 17. Separating substances from mixtures', 'Lesson 17. Separating substances from mixtures'), desc: L('Lắng – lọc, cô cạn, chiết, nam châm; làm muối từ nước biển.', 'Settling and filtering, evaporating, separating funnel, magnets; making sea salt.', 'Filtering, evaporating, separating funnel.'), lab: 'bai17.html' }
  ]
});
IMGK.anim_loc = () => svgOpen(420, 240) + `<rect width="420" height="240" fill="#fdfbff"/><path d="M140 20 L280 20 L220 110 L220 160 L200 160 L200 110Z" fill="#fff" stroke="#607d8b" stroke-width="4"/><path d="M160 30 L262 30 L210 100Z" fill="#c8a26b"/>
  <rect x="165" y="180" width="90" height="56" fill="none" stroke="#90a4ae" stroke-width="4"/><rect x="168" y="232" width="84" height="0" fill="#bbdefb"><animate attributeName="height" values="0;50" dur="6s" fill="freeze"/><animate attributeName="y" values="232;182" dur="6s" fill="freeze"/></rect>
  <circle cx="210" cy="165" r="4" fill="#64b5f6"><animate attributeName="cy" values="162;180" dur=".6s" repeatCount="10"/></circle></svg>`;
IMGK.anim_cocan = () => svgOpen(420, 220) + `<rect width="420" height="220" fill="#fdfbff"/><path d="M140 110 Q210 160 280 110Z" fill="#e0e0e0" stroke="#757575" stroke-width="3"/><path d="M148 115 Q210 150 272 115Z" fill="#bbdefb"><animate attributeName="opacity" values="1;0" dur="6s" fill="freeze"/></path>
  ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${165 + i * 15}" y="122" width="7" height="7" fill="#fff" stroke="#90a4ae" opacity="0"><animate attributeName="opacity" values="0;0;1" keyTimes="0;.6;1" dur="6s" fill="freeze"/></rect>`).join('')}
  <path d="M210 200 q-12 -20 0 -40 q12 18 0 40" fill="#ff9800"/></svg>`;
IMGK.coc3 = () => svgOpen(540, 190) + `<rect width="540" height="190" fill="#fdfbff"/>` + [['#e3f2fd', 0], ['#c8a26b', 1], ['#f9d342', 2]].map(([c, k], i) => { const x = 40 + i * 175; let s = `<path d="M${x} 20 L${x + 10} 150 Q${x + 60} 162 ${x + 110} 150 L${x + 120} 20" fill="none" stroke="#90a4ae" stroke-width="4"/><path d="M${x + 4} 50 L${x + 12} 147 Q${x + 60} 158 ${x + 108} 147 L${x + 116} 50Z" fill="#bbdefb" opacity=".7"/>`;
  if (k === 1) s += `<path d="M${x + 12} 125 L${x + 108} 125 L${x + 108} 147 Q${x + 60} 158 ${x + 12} 147Z" fill="${c}"/>`; if (k === 2) s += `<rect x="${x + 5}" y="50" width="110" height="22" fill="${c}"/>`; return s + numLbl(x + 60, 182, i + 1); }).join('') + '</svg>';

BANKS.B16 = {
mc: [
 MC('B', ['Hỗn hợp là', 'A mixture is'], [['vật chất gồm hai hay nhiều chất trộn lẫn với nhau.', 'matter made of two or more substances mixed together.'], ['vật chất chỉ có một chất.', 'matter with only one substance.'], ['chất có tính chất xác định.', 'a substance with fixed properties.'], ['chất không tan trong nước.', 'a substance insoluble in water.']], ['Hỗn hợp chứa từ hai chất trở lên.', 'Two or more substances.']),
 MC('B', ['Chất nào sau đây là chất tinh khiết?', 'Which is a pure substance?'], [['Nước cất.', 'Distilled water.'], ['Nước biển.', 'Sea water.'], ['Không khí.', 'Air.'], ['Nước chanh.', 'Lemonade.']], ['Nước cất chỉ chứa nước.', 'Only water.']),
 MC('B', ['Hỗn hợp nào là dung dịch?', 'Which mixture is a solution?'], [['Nước muối.', 'Salt water.'], ['Nước phù sa.', 'Silty water.'], ['Dầu ăn lắc với nước.', 'Oil shaken with water.'], ['Bột phấn khuấy trong nước.', 'Chalk stirred in water.']], ['Muối tan hết, hỗn hợp đồng nhất.', 'Salt dissolves fully – uniform.']),
 MC('B', ['Trong dung dịch nước đường, nước là', 'In sugar solution, water is the'], [['dung môi.', 'solvent.'], ['chất tan.', 'solute.'], ['huyền phù.', 'suspension.'], ['nhũ tương.', 'emulsion.']], ['Nước hoà tan đường.', 'Water dissolves sugar.']),
 MC('H', ['Khuấy bột đá vôi vào nước rồi để yên, thấy chất rắn lắng xuống. Đó là', 'Limestone powder stirred in water settles. It is a'], [['huyền phù.', 'suspension.'], ['dung dịch.', 'solution.'], ['nhũ tương.', 'emulsion.'], ['chất tinh khiết.', 'pure substance.']], ['Hạt rắn lơ lửng rồi lắng.', 'Solid particles settle.']),
 MC('H', ['Sữa tươi là ví dụ về', 'Fresh milk is an example of'], [['nhũ tương.', 'an emulsion.'], ['dung dịch.', 'a solution.'], ['huyền phù.', 'a suspension.'], ['chất tinh khiết.', 'a pure substance.']], ['Giọt chất béo phân tán trong nước.', 'Fat droplets dispersed in water.']),
 MC('H', ['Hỗn hợp nào là hỗn hợp đồng nhất?', 'Which is a homogeneous mixture?'], [['Không khí.', 'Air.'], ['Nước bùn.', 'Muddy water.'], ['Đĩa rau trộn.', 'A salad.'], ['Cát lẫn sỏi.', 'Sand with gravel.']], ['Thành phần như nhau ở mọi vị trí.', 'Same composition everywhere.']),
 MC('H', ['Khi tăng nhiệt độ của nước, khối lượng đường hoà tan được trong 100 g nước', 'As water gets hotter, the mass of sugar 100 g of water can dissolve'], [['tăng lên.', 'increases.'], ['giảm đi.', 'decreases.'], ['không đổi.', 'stays the same.'], ['bằng 0.', 'is zero.']], ['Ở 20 °C khoảng 204 g, ở 80 °C khoảng 362 g.', 'About 204 g at 20 °C, 362 g at 80 °C.']),
 MC('V', ['Muốn hoà tan nhanh một viên đường, nên', 'To dissolve a sugar cube faster, you should'], [['nghiền nhỏ, dùng nước nóng và khuấy đều.', 'crush it, use hot water and stir.'], ['dùng nước đá, không khuấy.', 'use ice water and not stir.'], ['cho thêm dầu ăn.', 'add oil.'], ['để nguyên viên to.', 'keep it whole.']], ['Tăng diện tích tiếp xúc, nhiệt độ, khuấy.', 'Bigger surface, heat, stirring.']),
 MC('V', ['Ở 20 °C, 100 g nước hoà tan tối đa khoảng 36 g muối ăn. Cho 40 g muối vào 100 g nước ở 20 °C, khuấy kĩ thì', 'At 20 °C, 100 g water dissolves at most about 36 g salt. With 40 g salt,'], [['còn khoảng 4 g muối không tan.', 'about 4 g stays undissolved.'], ['muối tan hết.', 'it all dissolves.'], ['nước bay hơi hết.', 'the water evaporates.'], ['tạo thành nhũ tương.', 'an emulsion forms.']], ['40 − 36 = 4 g.', '40 − 36 = 4 g.']),
 MC('V', ['Nước cam vắt để lâu có lớp tép lắng dưới đáy, vì vậy trước khi uống nên', 'Orange juice has pulp settling; before drinking you should'], [['lắc đều.', 'shake it.'], ['đun sôi.', 'boil it.'], ['cho thêm muối.', 'add salt.'], ['để vào tủ đông.', 'freeze it.']], ['Nước cam có thành phần như huyền phù.', 'It behaves like a suspension.']),
 MC('H', ['Quan sát hình: cốc số mấy chứa nhũ tương (lớp dầu nổi riêng sau khi để yên)?', 'Which glass shows an emulsion that separated (oil on top)?'], [['Cốc (3).', 'Glass (3).'], ['Cốc (1).', 'Glass (1).'], ['Cốc (2).', 'Glass (2).'], ['Không cốc nào.', 'None.']], ['(1) dung dịch, (2) huyền phù lắng cặn, (3) dầu tách lớp.', '(1) solution, (2) suspension, (3) oil layer.'], { k: 'coc3' })
],
tf: [
 TF(['Bạn Lan cho lần lượt muối, cát, dầu ăn vào ba cốc nước, khuấy đều rồi để yên 10 phút.', 'Lan adds salt, sand and oil to three glasses of water, stirs and waits 10 minutes.'], [
  [['Cốc muối thu được dung dịch.', 'The salt glass gives a solution.'], true, 'B', ['Muối tan hết.', 'Salt dissolves.']],
  [['Cốc cát thu được huyền phù, cát lắng xuống đáy.', 'The sand glass is a suspension; sand settles.'], true, 'B', ['Cát không tan.', 'Sand is insoluble.']],
  [['Cốc dầu ăn thu được dung dịch đồng nhất.', 'The oil glass is a uniform solution.'], false, 'H', ['Dầu không tan, tạo nhũ tương rồi tách lớp.', 'Oil forms an emulsion and separates.']],
  [['Trong cốc muối, muối là chất tan, nước là dung môi.', 'In the salt glass, salt is solute, water solvent.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Bảng độ tan của đường (g/100 g nước): 20 °C – 204 g; 60 °C – 287 g; 100 °C – 487 g.', 'Sugar solubility (g/100 g water): 20 °C – 204; 60 °C – 287; 100 °C – 487.'], [
  [['Nhiệt độ càng cao, đường tan càng nhiều.', 'The hotter, the more sugar dissolves.'], true, 'H', ['Số liệu tăng dần.', 'Values increase.']],
  [['Ở 60 °C, 100 g nước hoà tan tối đa 287 g đường.', 'At 60 °C, at most 287 g dissolves in 100 g water.'], true, 'B', ['Đọc bảng.', 'From the table.']],
  [['Cho 250 g đường vào 100 g nước ở 20 °C, đường tan hết.', '250 g sugar fully dissolves in 100 g water at 20 °C.'], false, 'V', ['Chỉ tan 204 g, dư 46 g.', 'Only 204 g dissolves.']],
  [['Từ 20 °C lên 100 °C, lượng đường tan thêm được 283 g.', 'From 20 to 100 °C, 283 g more dissolves.'], true, 'V', ['487 − 204 = 283.', '487 − 204 = 283.']]]),
 TF(['Các mẫu: (1) nước cất; (2) không khí; (3) nước phù sa; (4) oxygen.', 'Samples: (1) distilled water; (2) air; (3) silty water; (4) oxygen.'], [
  [['(1) và (4) là chất tinh khiết.', '(1) and (4) are pure.'], true, 'B', ['Mỗi mẫu một chất.', 'One substance each.']],
  [['(2) là hỗn hợp đồng nhất.', '(2) is homogeneous.'], true, 'H', ['Không khí là hỗn hợp khí đồng nhất.', 'Air is a uniform gas mixture.']],
  [['(3) là hỗn hợp đồng nhất.', '(3) is homogeneous.'], false, 'H', ['Nước phù sa là huyền phù.', 'It is a suspension.']],
  [['Chất tinh khiết có tính chất xác định.', 'Pure substances have fixed properties.'], true, 'B', ['Ví dụ nước cất sôi ở 100 °C.', 'E.g. water boils at 100 °C.']]]),
 TF(['Mẹ pha nước chanh: vắt chanh, thêm đường, nước, đá rồi khuấy đều.', 'Mum makes lemonade: lemon juice, sugar, water, ice, stirred.'], [
  [['Nước chanh là hỗn hợp.', 'Lemonade is a mixture.'], true, 'B', ['Nhiều chất.', 'Many substances.']],
  [['Khuấy đều giúp đường tan nhanh hơn.', 'Stirring helps sugar dissolve faster.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Cho đá vào trước rồi mới cho đường thì đường tan nhanh hơn.', 'Adding ice before sugar makes sugar dissolve faster.'], false, 'V', ['Nước lạnh làm đường tan chậm hơn.', 'Cold water slows dissolving.']],
  [['Đường là chất tan trong nước chanh.', 'Sugar is a solute in lemonade.'], true, 'B', ['Đúng.', 'Correct.']]]),
 TF(['Bạn Minh lắc mạnh chai có dầu ăn và nước, thấy hỗn hợp đục; để yên, dầu nổi lên trên.', 'Minh shakes a bottle of oil and water: cloudy; left still, oil rises.'], [
  [['Hỗn hợp đục khi lắc là nhũ tương.', 'The cloudy mixture is an emulsion.'], true, 'B', ['Giọt dầu phân tán.', 'Oil droplets.']],
  [['Dầu ăn tan tốt trong nước.', 'Oil dissolves well in water.'], false, 'B', ['Dầu không tan.', 'It does not.']],
  [['Dầu nổi lên trên vì nhẹ hơn nước.', 'Oil floats because it is less dense.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Nhũ tương là hỗn hợp không đồng nhất.', 'An emulsion is heterogeneous.'], true, 'H', ['Đúng.', 'Correct.']]])
],
sa: [
 SA('B', 'set', '14', ['Chất tinh khiết: (1) nước cất; (2) nước biển; (3) sữa; (4) muối ăn tinh khiết. Ghi số tăng dần.', 'Pure: (1) distilled water; (2) sea water; (3) milk; (4) pure salt. Increasing order.'], ['<b>14</b>.', '<b>14</b>.']),
 SA('H', 'set', '13', ['Dung dịch: (1) nước đường; (2) nước bùn; (3) nước muối; (4) sữa. Ghi số tăng dần.', 'Solutions: (1) sugar water; (2) muddy water; (3) salt water; (4) milk. Increasing order.'], ['<b>13</b>.', '<b>13</b>.']),
 SA('H', 'num', '14', ['100 g nước ở 20 °C hoà tan tối đa 36 g muối. Cho 50 g muối vào, bao nhiêu gam muối không tan?', '100 g water dissolves 36 g salt at 20 °C. With 50 g, how many g stay undissolved?'], ['50 − 36 = <b>14</b>.', '<b>14</b>.']),
 SA('V', 'num', '158', ['Độ tan của đường ở 20 °C là 204 g, ở 80 °C là 362 g (trong 100 g nước). Nâng từ 20 °C lên 80 °C thì hoà tan thêm được bao nhiêu gam?', 'Sugar: 204 g at 20 °C, 362 g at 80 °C. How many more grams at 80 °C?'], ['362 − 204 = <b>158</b>.', '<b>158</b>.']),
 SA('V', 'num', '72', ['Ở 20 °C, 100 g nước hoà tan tối đa 36 g muối. 200 g nước hoà tan tối đa bao nhiêu gam muối?', '100 g water dissolves 36 g salt. How much for 200 g water?'], ['36 × 2 = <b>72</b>.', '<b>72</b>.']),
 SA('H', 'num', '2', ['Trong hình, cốc số mấy là huyền phù (chất rắn lắng cặn)?', 'Which glass is a suspension (sediment)?'], ['Cốc (2).', 'Glass (2).'], { k: 'coc3' })
]};

BANKS.B17 = {
mc: [
 MC('B', ['Để tách cát ra khỏi nước, dùng cách', 'To separate sand from water, use'], [['lọc.', 'filtering.'], ['cô cạn.', 'evaporating.'], ['chiết.', 'a separating funnel.'], ['dùng nam châm.', 'a magnet.']], ['Cát không tan, bị giữ lại trên giấy lọc.', 'Sand stays on the filter.']),
 MC('B', ['Để lấy muối từ nước muối, dùng cách', 'To get salt from salt water, use'], [['cô cạn.', 'evaporation.'], ['lọc.', 'filtering.'], ['chiết.', 'a separating funnel.'], ['gạn.', 'decanting.']], ['Nước bay hơi, muối kết tinh.', 'Water evaporates, salt crystallises.']),
 MC('B', ['Để tách dầu ăn ra khỏi nước, dùng cách', 'To separate oil from water, use'], [['chiết.', 'a separating funnel.'], ['lọc.', 'filtering.'], ['cô cạn.', 'evaporation.'], ['nam châm.', 'a magnet.']], ['Hai chất lỏng không tan, tách lớp.', 'Immiscible liquids separate.']),
 MC('B', ['Nghề làm muối ở vùng biển ứng dụng cách tách chất nào?', 'Sea salt making uses'], [['Cô cạn (bay hơi nước).', 'Evaporation.'], ['Lọc.', 'Filtering.'], ['Chiết.', 'Separating funnel.'], ['Nam châm.', 'Magnets.']], ['Phơi nắng cho nước bay hơi.', 'Sun evaporates water.']),
 MC('H', ['Cách lọc dùng để tách', 'Filtering separates'], [['chất rắn không tan ra khỏi chất lỏng.', 'an insoluble solid from a liquid.'], ['chất rắn tan trong nước.', 'a dissolved solid.'], ['hai chất lỏng không tan.', 'two immiscible liquids.'], ['hai chất khí.', 'two gases.']], ['Hạt rắn bị giữ lại.', 'Particles are trapped.']),
 MC('H', ['Khi chiết dầu và nước bằng phễu chiết, chất lỏng chảy ra trước là', 'With a separating funnel, which runs out first?'], [['nước (ở lớp dưới).', 'water (the bottom layer).'], ['dầu (ở lớp trên).', 'oil (the top layer).'], ['cả hai cùng lúc.', 'both together.'], ['không chất nào.', 'neither.']], ['Nước nặng hơn nằm dưới, gần khoá.', 'Water is below, near the tap.']),
 MC('H', ['Hỗn hợp nào tách được bằng nam châm?', 'Which mixture can a magnet separate?'], [['Bột sắt và cát.', 'Iron filings and sand.'], ['Muối và đường.', 'Salt and sugar.'], ['Dầu và nước.', 'Oil and water.'], ['Nước và cát.', 'Water and sand.']], ['Nam châm hút sắt.', 'Magnets attract iron.']),
 MC('H', ['Cô cạn dựa trên tính chất', 'Evaporation relies on'], [['chất lỏng bay hơi, chất rắn tan không bay hơi.', 'the liquid evaporating but not the dissolved solid.'], ['chất rắn nặng hơn.', 'the solid being heavier.'], ['màu của chất.', 'colour.'], ['nam châm hút chất rắn.', 'magnetism.']], ['Nước bay hơi, muối ở lại.', 'Water goes, salt stays.']),
 MC('V', ['Khi pha trà, ấm có lưới giữ bã chè. Đó là ứng dụng của', 'A teapot strainer holding tea leaves uses'], [['lọc.', 'filtering.'], ['cô cạn.', 'evaporation.'], ['chiết.', 'separating funnel.'], ['kết tinh.', 'crystallisation.']], ['Bã chè không tan bị giữ lại.', 'Leaves are trapped.']),
 MC('V', ['Sự cố tràn dầu trên biển, người ta quây phao rồi hút lớp dầu nổi. Việc này dựa trên', 'In an oil spill, booms trap floating oil to be pumped off. This relies on'], [['dầu không tan, nổi trên nước.', 'oil being insoluble and floating.'], ['dầu tan trong nước.', 'oil dissolving.'], ['dầu bị nam châm hút.', 'oil being magnetic.'], ['dầu nặng hơn nước.', 'oil being denser.']], ['Giống nguyên tắc chiết.', 'Like a separating funnel.']),
 MC('V', ['Một bạn muốn tách hỗn hợp muối lẫn cát. Thứ tự hợp lí là', 'To separate salt mixed with sand, the sensible order is'], [['hoà vào nước → lọc bỏ cát → cô cạn nước lọc lấy muối.', 'dissolve in water → filter out sand → evaporate to get salt.'], ['cô cạn → lọc → hoà tan.', 'evaporate → filter → dissolve.'], ['dùng nam châm hút muối.', 'use a magnet on the salt.'], ['chiết lấy cát.', 'use a separating funnel for the sand.']], ['Muối tan, cát không tan.', 'Salt dissolves, sand does not.']),
 MC('H', ['Xem hình động: cách tách chất được mô tả là', 'Watch: which separation method is shown?'], [['lọc.', 'filtering.'], ['cô cạn.', 'evaporation.'], ['chiết.', 'separating funnel.'], ['dùng nam châm.', 'magnet.']], ['Phễu, giấy lọc, nước trong chảy xuống cốc.', 'Funnel and filter paper; clear water drips.'], { k: 'anim_loc', video: true })
],
tf: [
 TF(['Một nhóm muốn tách các chất từ ba hỗn hợp: (A) nước + cát; (B) nước + muối; (C) nước + dầu ăn.', 'A group separates (A) water + sand; (B) water + salt; (C) water + oil.'], [
  [['(A) tách bằng cách lọc.', '(A) by filtering.'], true, 'B', ['Cát không tan.', 'Sand is insoluble.']],
  [['(B) tách bằng cách lọc để lấy muối.', '(B) filter to get salt.'], false, 'H', ['Muối tan nên phải cô cạn.', 'Salt dissolves – evaporate.']],
  [['(C) tách bằng phễu chiết.', '(C) by separating funnel.'], true, 'B', ['Tách lớp.', 'Layers.']],
  [['Cả ba cách đều dựa vào sự khác nhau về tính chất của các chất.', 'All rely on different properties.'], true, 'H', ['Nguyên tắc chung.', 'General principle.']]]),
 TF(['Quy trình làm muối: dẫn nước biển vào ruộng, phơi nắng, muối kết tinh, cào gom.', 'Salt making: let sea water into fields, sun-dry, salt crystallises, rake.'], [
  [['Đây là ứng dụng của cô cạn.', 'This uses evaporation.'], true, 'B', ['Nước bay hơi.', 'Water evaporates.']],
  [['Ngày nắng to, gió nhiều thì muối kết tinh nhanh hơn.', 'Sunny, windy days crystallise faster.'], true, 'H', ['Nước bay hơi nhanh.', 'Faster evaporation.']],
  [['Ngày mưa thuận lợi cho làm muối.', 'Rainy days help.'], false, 'H', ['Mưa làm loãng nước muối.', 'Rain dilutes it.']],
  [['Trong quá trình này, muối bay hơi cùng với nước.', 'Salt evaporates with the water.'], false, 'B', ['Chỉ nước bay hơi.', 'Only water.']]]),
 TF(['Hệ thống lọc nước giếng gia đình gồm các lớp: sỏi, cát, than hoạt tính.', 'A home well-water filter has gravel, sand and activated charcoal layers.'], [
  [['Lớp sỏi, cát giữ lại các hạt đất, cặn bẩn.', 'Gravel and sand trap dirt.'], true, 'B', ['Lọc cơ học.', 'Physical filtering.']],
  [['Đây là ứng dụng của cách lọc.', 'This applies filtering.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Nước sau khi lọc chắc chắn uống được ngay, không cần đun sôi.', 'Filtered water is surely safe to drink unboiled.'], false, 'V', ['Có thể còn vi khuẩn, cần đun sôi.', 'Germs may remain.']],
  [['Lọc tách được muối hoà tan trong nước.', 'Filtering removes dissolved salt.'], false, 'H', ['Chất tan đi qua giấy lọc.', 'Solutes pass through.']]]),
 TF(['Bạn Nam có hỗn hợp bột sắt, cát và muối ăn.', 'Nam has iron filings, sand and salt mixed.'], [
  [['Dùng nam châm tách được bột sắt.', 'A magnet removes the iron.'], true, 'B', ['Sắt bị hút.', 'Iron is attracted.']],
  [['Phần còn lại hoà vào nước rồi lọc sẽ tách được cát.', 'Dissolving then filtering removes sand.'], true, 'H', ['Cát không tan.', 'Sand is insoluble.']],
  [['Cô cạn nước lọc thu được muối.', 'Evaporating the filtrate gives salt.'], true, 'H', ['Muối tan trong nước lọc.', 'Salt is in the filtrate.']],
  [['Chỉ cần một cách tách là tách được cả ba chất.', 'One method separates all three.'], false, 'V', ['Cần kết hợp ba cách.', 'Three methods are needed.']]]),
 TF(['Khi chiết hỗn hợp dầu ăn và nước bằng phễu chiết.', 'Using a separating funnel for oil and water.'], [
  [['Phải để yên cho hỗn hợp tách lớp trước khi mở khoá.', 'Let it settle into layers first.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Lớp dầu nằm dưới lớp nước.', 'Oil is below water.'], false, 'B', ['Dầu nhẹ, nằm trên.', 'Oil floats on top.']],
  [['Khoá phễu chiết dùng để điều chỉnh dòng chất lỏng chảy ra.', 'The tap controls the outflow.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Có thể dùng cách chiết để tách đường ra khỏi nước đường.', 'A separating funnel can remove sugar from sugar water.'], false, 'H', ['Đường tan, phải cô cạn.', 'Sugar dissolves – evaporate.']]])
],
sa: [
 SA('V', 'num', '3', ['Hỗn hợp gồm muối ăn, cát và bột sắt. Để tách riêng được cả ba chất, cần dùng ít nhất mấy cách tách (trong các cách: dùng nam châm, hoà tan rồi lọc, cô cạn)?', 'A mixture of salt, sand and iron filings. How many methods (magnet; dissolve and filter; evaporate) are needed to separate all three?'], ['Dùng nam châm hút bột sắt (1); hoà tan phần còn lại vào nước rồi lọc giữ cát (2); cô cạn nước lọc thu muối (3) ⇒ <b>3</b>.', 'Magnet, dissolve and filter, evaporate ⇒ <b>3</b>.']),
 SA('H', 'set', '14', ['Hỗn hợp tách được bằng lọc: (1) nước + cát; (2) nước muối; (3) dầu + nước; (4) nước + bột phấn. Ghi số tăng dần.', 'Separable by filtering: (1) water + sand; (2) salt water; (3) oil + water; (4) water + chalk. Increasing order.'], ['<b>14</b>.', '<b>14</b>.']),
 SA('H', 'num', '2', ['Phương pháp số mấy dùng để lấy muối từ nước biển? (1) lọc; (2) cô cạn; (3) chiết; (4) nam châm.', 'Which gets salt from sea water? (1) filter; (2) evaporate; (3) funnel; (4) magnet.'], ['<b>2</b>.', '<b>2</b>.']),
 SA('V', 'num', '87,5', ['1 lít nước biển chứa khoảng 35 g muối. Cô cạn 2,5 lít nước biển thu được khoảng bao nhiêu gam muối?', 'Sea water has about 35 g of salt per litre. How much salt from evaporating 2.5 L?'], ['35 × 2,5 = <b>87,5</b> g.', '35 × 2.5 = <b>87.5</b> g.']),
 SA('V', 'num', '105', ['1 lít nước biển chứa khoảng 35 g muối. Cô cạn 3 lít thu được khoảng bao nhiêu gam muối?', '35 g salt per litre. How much from 3 L?'], ['35 × 3 = <b>105</b>.', '<b>105</b>.']),
 SA('H', 'num', '2', ['Xem hình động: hình mô tả cách tách nào? Ghi số: (1) lọc; (2) cô cạn; (3) chiết.', 'Watch: which method? (1) filter; (2) evaporate; (3) funnel.'], ['Nước bay hơi, tinh thể xuất hiện ⇒ cô cạn (2).', 'Crystals appear ⇒ (2).'], { k: 'anim_cocan', video: true })
]};
Object.assign(BANKS.B16, {
  mt: [MT(['Ghép hỗn hợp với loại.', 'Match mixture to type.'], [[['Nước muối', 'Salt water'], ['Dung dịch', 'Solution']], [['Nước phù sa', 'Silty water'], ['Huyền phù', 'Suspension']], [['Sữa tươi', 'Milk'], ['Nhũ tương', 'Emulsion']], [['Nước cất', 'Distilled water'], ['Chất tinh khiết', 'Pure substance']]])],
  fl: [FL(['Dung dịch gồm chất tan và ___.', 'A solution is solute plus ___.'], ['dung môi', 'solvent'], [['huyền phù', 'suspension'], ['nhũ tương', 'emulsion']])],
  cl: [CL(['Đồng nhất hay không đồng nhất?', 'Homogeneous or heterogeneous?'], [['Đồng nhất', 'Homogeneous'], ['Không đồng nhất', 'Heterogeneous']], [[['Không khí', 'Air'], 0], [['Nước đường', 'Sugar water'], 0], [['Nước bùn', 'Muddy water'], 1], [['Dầu và nước', 'Oil and water'], 1], [['Nước muối', 'Salt water'], 0], [['Cát và sỏi', 'Sand and gravel'], 1]])],
  ms: [MS(['Cách nào giúp đường tan nhanh hơn?', 'What makes sugar dissolve faster?'], [['Khuấy đều', 'Stirring'], ['Dùng nước nóng', 'Hot water'], ['Nghiền nhỏ đường', 'Crushing it'], ['Dùng nước đá', 'Ice water']], [0, 1, 2])]
});
Object.assign(BANKS.B17, {
  mt: [MT(['Ghép hỗn hợp với cách tách.', 'Match mixture to method.'], [[['Nước + cát', 'Water + sand'], ['Lọc', 'Filtering']], [['Nước muối', 'Salt water'], ['Cô cạn', 'Evaporation']], [['Dầu + nước', 'Oil + water'], ['Chiết', 'Separating funnel']], [['Bột sắt + cát', 'Iron + sand'], ['Nam châm', 'Magnet']]])],
  od: [OD(['Sắp xếp quy trình làm muối.', 'Order sea-salt making.'], [['Dẫn nước biển vào ruộng muối', 'Let sea water into the fields'], ['Phơi nắng cho nước bay hơi', 'Let the sun evaporate the water'], ['Muối kết tinh', 'Salt crystallises'], ['Cào, gom muối', 'Rake up the salt']])],
  fl: [FL(['Tách muối ra khỏi nước muối bằng cách ___.', 'Get salt from salt water by ___.'], ['cô cạn|làm bay hơi', 'evaporation|evaporating'])],
  cl: [CL(['Dùng cách tách nào?', 'Which method?'], [['Lọc', 'Filtering'], ['Cô cạn', 'Evaporation'], ['Chiết', 'Funnel']], [[['Lọc nước giếng', 'Filtering well water'], 0], [['Tách bã chè', 'Removing tea leaves'], 0], [['Làm muối', 'Making salt'], 1], [['Tách dầu tràn', 'Removing spilled oil'], 2]])]
});
OCHU[4] = {
  tuKhoa: 'HỖNHỢP', goiY: 'Vật chất gồm hai hay nhiều chất trộn lẫn với nhau (2 từ).',
  hang: [
    ['HUYỀNPHÙ', 'Hỗn hợp có hạt chất rắn lơ lửng trong chất lỏng (2 từ).'],
    ['CÔCẠN', 'Cách tách muối ra khỏi nước muối (2 từ).'],
    ['NHŨTƯƠNG', 'Hỗn hợp có giọt chất lỏng phân tán trong chất lỏng khác (2 từ).'],
    ['CHẤTTINHKHIẾT', 'Chất chỉ chứa một chất duy nhất (3 từ).'],
    ['LỌC', 'Cách tách cát ra khỏi nước.'],
    ['PHỄUCHIẾT', 'Dụng cụ dùng để chiết hai chất lỏng không tan vào nhau (2 từ).']
  ]
};
