/* =====================================================================
   CHƯƠNG VI – TỪ TẾ BÀO ĐẾN CƠ THỂ – ngân hàng câu hỏi song ngữ Việt – Anh
   Cách viết: MC / TF / SA / MT / FL / MS / OD / CL (xem js/thu-vien.js)
   ===================================================================== */
themChuong({
  so: 6, thuMuc: 'chuong6',
  ten: L('Chương VI. Từ tế bào đến cơ thể', 'Chapter VI. From cells to organisms', 'Chapter VI. From cells to organisms'),
  kiemTra: { name: L('Kiểm tra tổng hợp Chương VI', 'Chapter VI review test', 'Chapter VI review test'), desc: L('Câu hỏi trộn từ Bài 22 – 24: cơ thể sinh vật, tổ chức cơ thể đa bào, thực hành.', 'Questions from Lessons 22 – 24.', 'Questions from Lessons 22 – 24.') },
  bai: [
    { id: 'B22', icon: '🐾', name: L('Bài 22. Cơ thể sinh vật', 'Lesson 22. Living organisms', 'Lesson 22. Living organisms'), desc: L('Đặc trưng sống; cơ thể đơn bào và đa bào; kính hiển vi ảo.', 'Life processes; unicellular and multicellular organisms.', 'Unicellular and multicellular.'), lab: 'bai22.html' },
    { id: 'B23', icon: '🧍', name: L('Bài 23. Tổ chức cơ thể đa bào', 'Lesson 23. Organisation of multicellular organisms', 'Lesson 23. Levels of organisation'), desc: L('Tế bào → mô → cơ quan → hệ cơ quan → cơ thể; người và cây.', 'Cell → tissue → organ → system → organism.', 'Cell → tissue → organ → system.'), lab: 'bai23.html' },
    { id: 'B24', icon: '🔬', name: L('Bài 24. Thực hành: Quan sát và mô tả cơ thể đơn bào, cơ thể đa bào', 'Lesson 24. Practical: observing unicellular and multicellular organisms', 'Lesson 24. Practical'), desc: L('Giọt nước ao, trùng roi, trùng giày chuyển động; lá cải.', 'Pond water, moving euglena and paramecium; cabbage leaf.', 'Pond water organisms.'), lab: 'bai24.html' }
  ]
});
IMGK.cap_do = () => svgOpen(600, 150) + `<rect width="600" height="150" fill="#fdfbff"/>${[['🔴', 'Tế bào'], ['🧱', 'Mô'], ['🫀', 'Cơ quan'], ['🩸', 'Hệ cơ quan'], ['🧍', 'Cơ thể']].map(([e, t], i) => `<text x="${60 + i * 120}" y="70" font-size="44" text-anchor="middle">${e}</text>${numLbl(60 + i * 120, 120, i + 1)}${i < 4 ? `<text x="${120 + i * 120}" y="62" font-size="26" text-anchor="middle" fill="#8e1f8f">➜</text>` : ''}`).join('')}</svg>`;
IMGK.cay_hoa = () => svgOpen(360, 300) + `<rect width="360" height="300" fill="#e3f2fd"/><rect y="200" width="360" height="100" fill="#a1887f"/><path d="M180 200 L180 70" stroke="#5d4037" stroke-width="9"/><path d="M180 140 q-60 -25 -85 -8 q40 25 85 8Z" fill="#43a047"/><circle cx="180" cy="55" r="18" fill="#f06292"/><circle cx="180" cy="55" r="6" fill="#ffeb3b"/><path d="M180 200 l-30 45 M180 200 l30 50 M180 200 l0 70" stroke="#6d4c41" stroke-width="4"/>
  ${numLbl(215, 60, 1)}${numLbl(80, 120, 2)}${numLbl(205, 170, 3)}${numLbl(225, 265, 4)}</svg>`;
IMGK.anim_don_bao = () => svgOpen(420, 220) + `<rect width="420" height="220" fill="#111"/><circle cx="210" cy="110" r="105" fill="#fffef4"/><g><path d="M-40 0 Q-10 -18 30 -4 Q38 0 30 4 Q-10 18 -40 0Z" fill="#66bb6a" stroke="#2e7d32" stroke-width="2"/><path d="M32 0 q14 -10 26 0 t26 0" stroke="#2e7d32" stroke-width="2" fill="none"/><circle cx="24" cy="-2" r="3" fill="#e53935"/>
  <animateTransform attributeName="transform" type="translate" values="140 90;270 130;160 150;140 90" dur="6s" repeatCount="indefinite"/></g></svg>`;

BANKS.B22 = {
mc: [
 MC('B', ['Vật nào sau đây là vật sống?', 'Which of these is living?'], [['Con giun đất.', 'An earthworm.'], ['Hòn đá.', 'A stone.'], ['Chiếc xe đạp.', 'A bicycle.'], ['Ngọn nến.', 'A candle.']], ['Giun đất có các đặc trưng sống.', 'It shows life processes.']),
 MC('B', ['Cơ thể đơn bào là cơ thể được cấu tạo từ', 'A unicellular organism is made of'], [['một tế bào.', 'one cell.'], ['hai tế bào.', 'two cells.'], ['nhiều tế bào.', 'many cells.'], ['không có tế bào.', 'no cells.']], ['Đơn = một.', 'Uni = one.']),
 MC('B', ['Sinh vật nào là cơ thể đơn bào?', 'Which organism is unicellular?'], [['Trùng roi.', 'Euglena.'], ['Cây ngô.', 'Maize.'], ['Con mèo.', 'A cat.'], ['Nấm rơm.', 'Straw mushroom.']], ['Trùng roi chỉ có 1 tế bào.', 'Euglena is one cell.']),
 MC('B', ['Sinh vật nào là cơ thể đa bào?', 'Which organism is multicellular?'], [['Cây hoa hồng.', 'A rose plant.'], ['Vi khuẩn E. coli.', 'E. coli bacterium.'], ['Trùng giày.', 'Paramecium.'], ['Trùng biến hình.', 'Amoeba.']], ['Cây gồm rất nhiều tế bào.', 'Plants have many cells.']),
 MC('B', ['Cây trinh nữ cụp lá khi bị chạm vào thể hiện đặc trưng nào?', 'A mimosa folding its leaves when touched shows'], [['Cảm ứng.', 'response.'], ['Sinh sản.', 'reproduction.'], ['Bài tiết.', 'excretion.'], ['Hô hấp.', 'respiration.']], ['Phản ứng với kích thích.', 'Reaction to a stimulus.']),
 MC('H', ['Gà mái đẻ trứng, trứng nở thành gà con thể hiện đặc trưng', 'A hen laying eggs that hatch into chicks shows'], [['sinh sản.', 'reproduction.'], ['cảm ứng.', 'response.'], ['dinh dưỡng.', 'nutrition.'], ['bài tiết.', 'excretion.']], ['Tạo ra cá thể mới.', 'New individuals.']),
 MC('H', ['Đặc điểm của cơ thể đa bào là', 'Multicellular organisms'], [['gồm nhiều tế bào, các tế bào đảm nhận chức năng khác nhau.', 'have many cells with different jobs.'], ['chỉ gồm 1 tế bào.', 'have only one cell.'], ['không có nhân.', 'have no nucleus.'], ['chỉ sống trong nước.', 'only live in water.']], ['Tế bào phân hoá.', 'Cells specialise.']),
 MC('H', ['Nhóm nào gồm toàn sinh vật đơn bào?', 'Which group is all unicellular?'], [['Vi khuẩn, trùng roi, nấm men.', 'Bacteria, euglena, yeast.'], ['Vi khuẩn, cây lúa, nấm men.', 'Bacteria, rice, yeast.'], ['Trùng giày, con ếch, rêu.', 'Paramecium, frog, moss.'], ['Con cá, con giun, con ốc.', 'Fish, worm, snail.']], ['Mỗi sinh vật chỉ 1 tế bào.', 'Each is one cell.']),
 MC('V', ['Em đổ mồ hôi khi chạy nhiều. Đây là đặc trưng', 'You sweat after running. This is'], [['bài tiết.', 'excretion.'], ['sinh trưởng.', 'growth.'], ['sinh sản.', 'reproduction.'], ['cảm ứng.', 'response.']], ['Thải chất thải ra ngoài.', 'Removing wastes.']),
 MC('V', ['Bạn An nói: "Xe ô tô di chuyển, cần xăng nên là vật sống". Ý kiến này', 'An says: "A car moves and needs fuel, so it is alive." This is'], [['sai, vì ô tô không sinh trưởng, sinh sản, cảm ứng.', 'wrong: cars do not grow, reproduce or respond.'], ['đúng.', 'right.'], ['đúng vì ô tô thải khí.', 'right because it emits gas.'], ['đúng vì ô tô to lên.', 'right because it grows.']], ['Phải có đủ đặc trưng sống.', 'All life processes needed.']),
 MC('V', ['Tảo lục đơn bào có màu xanh, sống trong nước. Nó là', 'A green single-celled alga is'], [['cơ thể đơn bào có lục lạp.', 'a unicellular organism with chloroplasts.'], ['cơ thể đa bào.', 'multicellular.'], ['vật không sống.', 'non-living.'], ['động vật.', 'an animal.']], ['Một tế bào, có lục lạp.', 'One cell, chloroplasts.']),
 MC('H', ['Xem hình động: sinh vật trong vùng nhìn của kính hiển vi là', 'Watch: the organism under the microscope is'], [['trùng roi – cơ thể đơn bào.', 'euglena – unicellular.'], ['con cá – đa bào.', 'a fish – multicellular.'], ['hạt bụi.', 'dust.'], ['virus.', 'a virus.']], ['Có roi, lục lạp, điểm mắt đỏ.', 'Flagellum, chloroplasts, red eyespot.'], { k: 'anim_don_bao', video: true })
],
tf: [
 TF(['Bảng đặc trưng: con mèo ăn, lớn lên, đẻ con, thở, thải phân, phản ứng khi bị gọi tên.', 'A cat eats, grows, gives birth, breathes, excretes and responds to its name.'], [
  [['Con mèo có đủ đặc trưng của cơ thể sống.', 'The cat shows all life processes.'], true, 'B', ['Đúng.', 'Correct.']],
  [['"Phản ứng khi bị gọi tên" là đặc trưng cảm ứng.', '"Responding to its name" is response.'], true, 'H', ['Đúng.', 'Correct.']],
  [['"Thải phân" là đặc trưng sinh sản.', '"Excreting" is reproduction.'], false, 'B', ['Đó là bài tiết.', 'It is excretion.']],
  [['Con mèo là cơ thể đơn bào.', 'A cat is unicellular.'], false, 'B', ['Đa bào.', 'Multicellular.']]]),
 TF(['Quan sát giọt nước ao dưới kính hiển vi thấy trùng roi, trùng giày.', 'Pond water under a microscope shows euglena and paramecium.'], [
  [['Trùng roi và trùng giày là cơ thể đơn bào.', 'Both are unicellular.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Trùng roi di chuyển nhờ roi.', 'Euglena moves with a flagellum.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Trùng giày nhìn rõ bằng mắt thường.', 'Paramecium is clearly visible to the eye.'], false, 'H', ['Cần kính hiển vi.', 'Needs a microscope.']],
  [['Mỗi tế bào trùng giày tự thực hiện mọi hoạt động sống.', 'The single cell does all life processes.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['So sánh cơ thể đơn bào và đa bào.', 'Compare unicellular and multicellular organisms.'], [
  [['Cơ thể đa bào có nhiều tế bào.', 'Multicellular organisms have many cells.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Ở cơ thể đa bào, mọi tế bào đều giống nhau.', 'In multicellular organisms all cells are identical.'], false, 'H', ['Tế bào phân hoá.', 'Cells specialise.']],
  [['Vi khuẩn là cơ thể đơn bào.', 'Bacteria are unicellular.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Cây xoài là cơ thể đa bào.', 'A mango tree is multicellular.'], true, 'B', ['Đúng.', 'Correct.']]]),
 TF(['Cây đậu: hạt nảy mầm, cây lớn lên, ra hoa, tạo quả; lá thoát hơi nước; lá cây hướng về phía có ánh sáng.', 'A bean plant: germinates, grows, flowers, fruits; leaves lose water vapour; leaves turn towards the light.'], [
  [['Cây lớn lên là đặc trưng sinh trưởng.', 'Growing is growth.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Ra hoa, tạo quả liên quan đến sinh sản.', 'Flowering and fruiting relate to reproduction.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Thoát hơi nước là đặc trưng cảm ứng.', 'Losing water vapour is response.'], false, 'H', ['Thoát hơi nước không phải cảm ứng (cảm ứng là phản ứng của cơ thể với kích thích, như trinh nữ cụp lá khi bị chạm).', 'It is not response (response is reacting to a stimulus).']],
  [['Cây đậu không phải là vật sống vì không di chuyển.', 'A bean plant is not alive because it does not move.'], false, 'V', ['Vẫn có đủ đặc trưng sống.', 'It shows life processes.']]]),
 TF(['Bạn Hoa phân loại: vi khuẩn, nấm men, trùng biến hình vào nhóm đơn bào; nấm rơm, rêu, con giun vào nhóm đa bào.', 'Hoa sorts: bacteria, yeast, amoeba → unicellular; straw mushroom, moss, worm → multicellular.'], [
  [['Vi khuẩn xếp đúng.', 'Bacteria are correct.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Nấm men xếp đúng.', 'Yeast is correct.'], true, 'H', ['Nấm men đơn bào.', 'Yeast is unicellular.']],
  [['Nấm rơm xếp đúng.', 'Straw mushroom is correct.'], true, 'H', ['Nấm rơm đa bào.', 'It is multicellular.']],
  [['Mọi loại nấm đều là đơn bào.', 'All fungi are unicellular.'], false, 'V', ['Nấm men đơn bào, nấm rơm đa bào.', 'Yeast single, mushrooms many cells.']]])
],
sa: [
 SA('B', 'set', '1246', ['Trong các ý sau, ý nào là đặc trưng của cơ thể sống: (1) sinh sản; (2) hô hấp; (3) có màu xanh; (4) cảm ứng; (5) di chuyển bằng bánh xe; (6) bài tiết? Ghi các ý đúng theo thứ tự tăng dần.', 'Which are life processes: (1) reproduction; (2) respiration; (3) being green; (4) response; (5) moving on wheels; (6) excretion? Write the numbers in increasing order.'], ['Đặc trưng sống: sinh sản, hô hấp, cảm ứng, bài tiết ⇒ <b>1246</b>.', '<b>1246</b>.']),
 SA('B', 'set', '13', ['Cơ thể đơn bào: (1) vi khuẩn; (2) cây lúa; (3) trùng giày; (4) con ếch. Ghi số tăng dần.', 'Unicellular: (1) bacterium; (2) rice; (3) paramecium; (4) frog. Increasing order.'], ['<b>13</b>.', '<b>13</b>.']),
 SA('H', 'set', '24', ['Cơ thể đa bào: (1) trùng roi; (2) cây cam; (3) nấm men; (4) con cá. Ghi số tăng dần.', 'Multicellular: (1) euglena; (2) orange tree; (3) yeast; (4) fish. Increasing order.'], ['<b>24</b>.', '<b>24</b>.']),
 SA('H', 'num', '1', ['Cơ thể trùng biến hình gồm bao nhiêu tế bào?', 'How many cells does an amoeba have?'], ['<b>1</b>.', '<b>1</b>.']),
 SA('V', 'num', '3', ['Hình ảnh: (1) 🪨 (2) 🚗 (3) 🐌 (4) 🪑. Số mấy là vật sống?', 'Which is living: (1) rock (2) car (3) snail (4) chair?'], ['Ốc sên (3).', 'Snail (3).'], { k: 'icons4', e: ['🪨', '🚗', '🐌', '🪑'] }),
 SA('V', 'num', '2', ['Hiện tượng: (1) cây con lớn dần; (2) em rụt tay khi chạm vật nóng; (3) cây ra hoa. Hiện tượng số mấy là cảm ứng?', '(1) a seedling grows; (2) you pull your hand from heat; (3) a plant flowers. Which is response?'], ['Phản ứng với kích thích nóng ⇒ <b>2</b>.', '<b>2</b>.'])
]};

BANKS.B23 = {
mc: [
 MC('B', ['Thứ tự các cấp độ tổ chức của cơ thể đa bào từ nhỏ đến lớn là', 'Levels of organisation from smallest to largest:'], [['tế bào → mô → cơ quan → hệ cơ quan → cơ thể.', 'cell → tissue → organ → system → organism.'], ['mô → tế bào → cơ quan → cơ thể.', 'tissue → cell → organ → organism.'], ['tế bào → cơ quan → mô → cơ thể.', 'cell → organ → tissue → organism.'], ['cơ thể → mô → tế bào.', 'organism → tissue → cell.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Mô là', 'A tissue is'], [['tập hợp các tế bào giống nhau cùng thực hiện một chức năng.', 'a group of similar cells doing one job.'], ['một tế bào.', 'one cell.'], ['nhiều cơ quan.', 'several organs.'], ['toàn bộ cơ thể.', 'the whole body.']], ['Ví dụ: mô cơ, mô thần kinh.', 'E.g. muscle tissue.']),
 MC('B', ['Tim thuộc hệ cơ quan nào?', 'The heart belongs to the'], [['Hệ tuần hoàn.', 'circulatory system.'], ['Hệ tiêu hoá.', 'digestive system.'], ['Hệ hô hấp.', 'respiratory system.'], ['Hệ thần kinh.', 'nervous system.']], ['Tim bơm máu.', 'It pumps blood.']),
 MC('B', ['Phổi thuộc hệ cơ quan nào?', 'The lungs belong to the'], [['Hệ hô hấp.', 'respiratory system.'], ['Hệ tuần hoàn.', 'circulatory system.'], ['Hệ bài tiết.', 'excretory system.'], ['Hệ vận động.', 'muscular-skeletal system.']], ['Trao đổi khí.', 'Gas exchange.']),
 MC('B', ['Cơ thể thực vật có hoa gồm', 'A flowering plant has'], [['hệ chồi và hệ rễ.', 'a shoot system and a root system.'], ['hệ tim và hệ phổi.', 'heart and lung systems.'], ['hệ thân và hệ hoa.', 'stem and flower systems.'], ['chỉ có hệ rễ.', 'only a root system.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Dạ dày là một', 'The stomach is an'], [['cơ quan.', 'organ.'], ['mô.', 'tissue.'], ['tế bào.', 'cell.'], ['hệ cơ quan.', 'organ system.']], ['Thuộc hệ tiêu hoá.', 'Part of the digestive system.']),
 MC('H', ['Cơ quan nào thuộc hệ chồi?', 'Which organ is in the shoot system?'], [['Lá.', 'Leaf.'], ['Rễ cọc.', 'Tap root.'], ['Rễ chùm.', 'Fibrous root.'], ['Lông hút.', 'Root hair.']], ['Hệ chồi: thân, lá, hoa, quả.', 'Shoot: stem, leaves, flowers, fruits.']),
 MC('H', ['Nhiều mô cùng thực hiện một chức năng tạo thành', 'Several tissues working together form an'], [['cơ quan.', 'organ.'], ['tế bào.', 'cell.'], ['mô mới.', 'new tissue.'], ['cơ thể đơn bào.', 'unicellular organism.']], ['Theo SGK.', 'Textbook.']),
 MC('V', ['Khi em chạy, hệ hô hấp và hệ tuần hoàn cùng hoạt động mạnh. Điều này chứng tỏ', 'When you run, breathing and heart rate rise together. This shows'], [['các hệ cơ quan phối hợp với nhau.', 'organ systems work together.'], ['các hệ hoạt động riêng rẽ.', 'systems work separately.'], ['chỉ phổi hoạt động.', 'only lungs work.'], ['tim ngừng đập.', 'the heart stops.']], ['Cơ thể là một khối thống nhất.', 'The body is unified.']),
 MC('V', ['Nhổ cây lúa lên, thấy nhiều rễ con mọc ra từ gốc. Đó là', 'Pulling up rice shows many roots from the base. This is'], [['rễ chùm – thuộc hệ rễ.', 'fibrous roots – root system.'], ['rễ cọc – hệ chồi.', 'tap root – shoot system.'], ['thân – hệ chồi.', 'stem – shoot system.'], ['lá – hệ rễ.', 'leaf – root system.']], ['Hệ rễ.', 'Root system.']),
 MC('V', ['Bộ não, tuỷ sống và các dây thần kinh tạo thành', 'Brain, spinal cord and nerves form the'], [['hệ thần kinh.', 'nervous system.'], ['hệ tiêu hoá.', 'digestive system.'], ['hệ hô hấp.', 'respiratory system.'], ['mô cơ.', 'muscle tissue.']], ['Điều khiển cơ thể.', 'Controls the body.']),
 MC('H', ['Trong hình, cấp độ số (2) là', 'In the picture, level (2) is'], [['mô.', 'tissue.'], ['tế bào.', 'cell.'], ['cơ quan.', 'organ.'], ['cơ thể.', 'organism.']], ['Tế bào → mô → cơ quan…', 'Cell → tissue → organ…'], { k: 'cap_do' })
],
tf: [
 TF(['Các cấp độ: (1) tế bào; (2) mô; (3) cơ quan; (4) hệ cơ quan; (5) cơ thể.', 'Levels: (1) cell; (2) tissue; (3) organ; (4) system; (5) organism.'], [
  [['Cấp độ nhỏ nhất là tế bào.', 'The smallest level is the cell.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Mô được tạo từ nhiều cơ quan.', 'A tissue is made of organs.'], false, 'B', ['Mô gồm các tế bào.', 'Tissue = cells.']],
  [['Hệ tiêu hoá là một hệ cơ quan.', 'The digestive system is an organ system.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Cơ thể đơn bào cũng có đủ 5 cấp độ trên.', 'Unicellular organisms have all 5 levels.'], false, 'V', ['Chỉ có 1 tế bào.', 'Only one cell.']]]),
 TF(['Cây cam gồm rễ, thân, lá, hoa, quả.', 'An orange tree has roots, stem, leaves, flowers, fruits.'], [
  [['Rễ thuộc hệ rễ.', 'Roots are in the root system.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Hoa, quả thuộc hệ chồi.', 'Flowers and fruits are in the shoot system.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Lá có chức năng hút nước từ đất.', 'Leaves absorb water from the soil.'], false, 'H', ['Rễ hút nước.', 'Roots absorb water.']],
  [['Thân vận chuyển các chất trong cây.', 'The stem transports substances.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Cơ thể người có nhiều hệ cơ quan.', 'The human body has many organ systems.'], [
  [['Hệ tuần hoàn gồm tim và mạch máu.', 'Circulatory: heart and blood vessels.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Hệ hô hấp gồm mũi, khí quản, phổi.', 'Respiratory: nose, windpipe, lungs.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Dạ dày thuộc hệ hô hấp.', 'The stomach is respiratory.'], false, 'B', ['Hệ tiêu hoá.', 'Digestive.']],
  [['Các hệ cơ quan hoạt động phối hợp, thống nhất.', 'Systems work together.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Mô cơ gồm nhiều tế bào cơ; tim gồm mô cơ, mô liên kết, mô thần kinh.', 'Muscle tissue = muscle cells; the heart contains muscle, connective and nervous tissue.'], [
  [['Tế bào cơ là cấp độ tế bào.', 'A muscle cell is the cell level.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Tim là một cơ quan.', 'The heart is an organ.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Tim chỉ gồm một loại mô.', 'The heart has only one tissue type.'], false, 'H', ['Gồm nhiều mô.', 'Several tissues.']],
  [['Mô cơ là cấp độ cao hơn cơ quan.', 'Muscle tissue is higher than an organ.'], false, 'H', ['Thấp hơn.', 'Lower.']]]),
 TF(['Nếu hệ tiêu hoá bị bệnh, cơ thể thiếu chất dinh dưỡng, các hệ khác cũng yếu đi.', 'If digestion fails, the body lacks nutrients and other systems weaken.'], [
  [['Các hệ cơ quan liên quan chặt chẽ với nhau.', 'Systems are closely linked.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Hệ tiêu hoá cung cấp chất dinh dưỡng cho cơ thể.', 'Digestion supplies nutrients.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Ăn uống điều độ giúp bảo vệ hệ tiêu hoá.', 'Eating sensibly protects digestion.'], true, 'V', ['Đúng.', 'Correct.']],
  [['Hệ tiêu hoá bị bệnh không ảnh hưởng gì đến cơ thể.', 'It does not affect the body.'], false, 'H', ['Có ảnh hưởng.', 'It does.']]])
],
sa: [
 SA('B', 'set', '25', ['Trong các ý sau, ý nào là cấp độ tổ chức của cơ thể đa bào: (1) phân tử nước; (2) mô; (3) quần thể; (4) hệ sinh thái; (5) cơ quan? Ghi các ý đúng theo thứ tự tăng dần.', 'Which are levels of organisation of a multicellular body: (1) water molecule; (2) tissue; (3) population; (4) ecosystem; (5) organ? Increasing order.'], ['Cấp độ tổ chức cơ thể: tế bào → mô → cơ quan → hệ cơ quan → cơ thể ⇒ <b>25</b>.', '<b>25</b>.']),
 SA('B', 'num', '2', ['Cây có hoa gồm mấy hệ cơ quan?', 'How many organ systems does a flowering plant have?'], ['Hệ chồi, hệ rễ: <b>2</b>.', '<b>2</b>.']),
 SA('H', 'set', '123', ['Thuộc hệ chồi: (1) thân; (2) lá; (3) hoa; (4) rễ. Ghi số tăng dần.', 'Shoot system: (1) stem; (2) leaf; (3) flower; (4) root. Increasing order.'], ['<b>123</b>.', '<b>123</b>.']),
 SA('H', 'num', '4', ['Trong hình, số mấy là rễ (thuộc hệ rễ)?', 'Which number is the root?'], ['<b>4</b>.', '<b>4</b>.'], { k: 'cay_hoa' }),
 SA('V', 'num', '3', ['Trong hình các cấp độ, số mấy là cơ quan?', 'Which number is the organ level?'], ['<b>3</b>.', '<b>3</b>.'], { k: 'cap_do' }),
 SA('V', 'set', '14', ['Thuộc hệ tuần hoàn: (1) tim; (2) phổi; (3) dạ dày; (4) mạch máu. Ghi số tăng dần.', 'Circulatory: (1) heart; (2) lungs; (3) stomach; (4) blood vessels. Increasing order.'], ['<b>14</b>.', '<b>14</b>.'])
]};

BANKS.B24 = {
mc: [
 MC('B', ['Muốn quan sát trùng roi, trùng giày, nên lấy mẫu ở', 'To find euglena and paramecium, sample'], [['nước ao, hồ có váng xanh.', 'pond water with green scum.'], ['nước máy đun sôi.', 'boiled tap water.'], ['nước cất.', 'distilled water.'], ['nước muối.', 'salt water.']], ['Nơi nhiều chất hữu cơ.', 'Rich in organic matter.']),
 MC('B', ['Dụng cụ dùng để quan sát trùng giày là', 'Paramecium is observed with a'], [['kính hiển vi.', 'microscope.'], ['ống nhòm.', 'pair of binoculars.'], ['kính râm.', 'pair of sunglasses.'], ['thước kẻ.', 'ruler.']], ['Rất nhỏ.', 'Tiny.']),
 MC('B', ['Trùng roi di chuyển nhờ', 'Euglena moves using its'], [['roi.', 'flagellum.'], ['chân giả.', 'pseudopods.'], ['vây.', 'fins.'], ['cánh.', 'wings.']], ['Theo tên gọi.', 'As its name says.']),
 MC('B', ['Trùng giày di chuyển nhờ', 'Paramecium moves with'], [['lông bơi.', 'cilia.'], ['roi dài.', 'a long flagellum.'], ['chân.', 'legs.'], ['vây.', 'fins.']], ['Nhiều lông nhỏ.', 'Many tiny hairs.']),
 MC('H', ['Trùng roi có màu xanh lục vì có', 'Euglena is green because it has'], [['lục lạp.', 'chloroplasts.'], ['roi.', 'a flagellum.'], ['nhân.', 'a nucleus.'], ['điểm mắt.', 'an eyespot.']], ['Lục lạp chứa diệp lục.', 'Chlorophyll.']),
 MC('H', ['Khi đậy lamen lên giọt nước ao, cần', 'When placing a coverslip on pond water'], [['đặt nhẹ, trượt từ một cạnh để tránh bọt khí.', 'lower it from one edge to avoid bubbles.'], ['ấn mạnh.', 'press hard.'], ['thả rơi từ trên cao.', 'drop it from high.'], ['không cần lamen.', 'no coverslip needed.']], ['Tránh bọt khí.', 'Avoid bubbles.']),
 MC('H', ['Nên quan sát mẫu ở vật kính nào trước?', 'Which objective first?'], [['10x.', '10x.'], ['40x.', '40x.'], ['100x.', '100x.'], ['Không cần.', 'None.']], ['Nhỏ trước, lớn sau.', 'Low power first.']),
 MC('H', ['Cây cải được xếp vào nhóm', 'A cabbage plant is'], [['cơ thể đa bào.', 'multicellular.'], ['cơ thể đơn bào.', 'unicellular.'], ['vật không sống.', 'non-living.'], ['vi khuẩn.', 'a bacterium.']], ['Nhiều tế bào, nhiều cơ quan.', 'Many cells and organs.']),
 MC('V', ['Mẫu nước ao không thấy sinh vật nào dù kính đã chỉnh rõ. Nguyên nhân có thể là', 'No organisms seen though focused. Possible cause:'], [['lấy nước ở chỗ trong, không có váng.', 'water taken from a clear spot without scum.'], ['đèn quá sáng.', 'too much light.'], ['vật kính quá sạch.', 'objective too clean.'], ['lam kính quá mỏng.', 'slide too thin.']], ['Lấy ở chỗ có váng xanh.', 'Sample the scum.']),
 MC('V', ['Sinh vật đơn bào trong giọt nước di chuyển nhanh khỏi vùng nhìn. Em nên', 'The organism swims out of view. You should'], [['di chuyển nhẹ tiêu bản để theo dõi.', 'gently move the slide to follow it.'], ['vặn ốc to thật nhanh.', 'turn the coarse knob fast.'], ['tắt đèn.', 'switch off the light.'], ['đổ thêm nước lên lamen.', 'pour water on the coverslip.']], ['Di chuyển tiêu bản.', 'Move the slide.']),
 MC('V', ['Sau thực hành, việc nên làm là', 'After the practical you should'], [['rửa sạch dụng cụ, rửa tay.', 'clean equipment and wash hands.'], ['để nguyên lam kính trên kính hiển vi.', 'leave the slide on the stage.'], ['đổ nước ao vào bồn rửa mặt.', 'pour pond water into the face basin.'], ['mang mẫu về nhà.', 'take samples home.']], ['An toàn, vệ sinh.', 'Safety and hygiene.']),
 MC('H', ['Trong hình, sinh vật số mấy là cơ thể đơn bào?', 'Which is unicellular? (1) tree (2) microbe (3) fish (4) cow'], [['Số (2).', 'Number (2).'], ['Số (1).', 'Number (1).'], ['Số (3).', 'Number (3).'], ['Số (4).', 'Number (4).']], ['Vi khuẩn đơn bào.', 'Bacteria are single cells.'], { k: 'icons4', e: ['🌳', 'VK', '🐟', '🐄'] })
],
tf: [
 TF(['Các bước làm tiêu bản giọt nước ao.', 'Steps for a pond-water slide.'], [
  [['Dùng ống hút lấy giọt nước chỗ có váng xanh.', 'Use a dropper at the green scum.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Nhỏ giọt nước lên giữa lam kính.', 'Put the drop in the middle of the slide.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Đậy lamen rồi dùng giấy thấm hút nước thừa.', 'Add a coverslip, blot extra water.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Quan sát ngay ở vật kính 100x.', 'Start at 100x.'], false, 'H', ['Bắt đầu 10x.', 'Start at 10x.']]]),
 TF(['Kết quả quan sát: trùng roi hình thoi, có roi; trùng giày hình chiếc giày.', 'Results: euglena spindle-shaped with flagellum; paramecium slipper-shaped.'], [
  [['Trùng roi có lục lạp.', 'Euglena has chloroplasts.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Trùng giày có lông bơi.', 'Paramecium has cilia.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Cả hai đều là cơ thể đa bào.', 'Both are multicellular.'], false, 'B', ['Đơn bào.', 'Unicellular.']],
  [['Hình dạng trùng giày luôn thay đổi như amip.', 'Paramecium changes shape like an amoeba.'], false, 'H', ['Hình chiếc giày ổn định.', 'Fixed slipper shape.']]]),
 TF(['Quan sát cây cải và con thuỷ tức.', 'Observe a cabbage and a hydra.'], [
  [['Cây cải là cơ thể đa bào.', 'Cabbage is multicellular.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Thuỷ tức là cơ thể đa bào.', 'Hydra is multicellular.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Lá cải là một cơ quan.', 'A cabbage leaf is an organ.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Cây cải chỉ gồm một loại tế bào.', 'Cabbage has only one cell type.'], false, 'V', ['Nhiều loại.', 'Many types.']]]),
 TF(['An toàn khi làm thực hành với nước ao.', 'Safety with pond water.'], [
  [['Đeo găng tay khi lấy mẫu.', 'Wear gloves when sampling.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Không đưa tay lên miệng, mắt khi làm việc.', 'Keep hands away from mouth and eyes.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Lam kính vỡ có thể nhặt bằng tay không.', 'Pick up broken slides with bare hands.'], false, 'H', ['Báo giáo viên.', 'Tell the teacher.']],
  [['Rửa tay bằng xà phòng sau thực hành.', 'Wash hands with soap afterwards.'], true, 'B', ['Đúng.', 'Correct.']]]),
 TF(['Bảng thu hoạch: vẽ hình, ghi tên sinh vật, đơn bào hay đa bào.', 'Report: draw, name, uni- or multicellular.'], [
  [['Ghi trùng roi là đơn bào.', 'Euglena: unicellular.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Ghi cây rêu là đơn bào.', 'Moss: unicellular.'], false, 'H', ['Rêu đa bào.', 'Moss is multicellular.']],
  [['Vẽ lại hình quan sát giúp ghi nhớ đặc điểm.', 'Drawing helps remember features.'], true, 'V', ['Đúng.', 'Correct.']],
  [['Có thể chép hình từ bạn bên cạnh thay vì quan sát.', 'Copy a friend\'s drawing instead.'], false, 'V', ['Phải tự quan sát.', 'Observe yourself.']]])
],
sa: [
 SA('B', 'set', '13', ['Khi làm tiêu bản giọt nước ao, việc nào làm đúng: (1) lấy nước ở chỗ có váng xanh; (2) ấn mạnh lamen cho dính chặt; (3) dùng giấy thấm hút bớt nước thừa ở mép lamen; (4) quan sát ngay ở vật kính 100x? Ghi các ý đúng theo thứ tự tăng dần.', 'Making a pond-water slide, which are correct: (1) sample the green scum; (2) press the coverslip hard; (3) blot extra water at the edge; (4) start at 100x? Increasing order.'], ['Đúng: (1), (3) ⇒ <b>13</b>. Đặt lamen nhẹ nhàng để tránh bọt khí; quan sát ở vật kính 10x trước.', '<b>13</b>.']),
 SA('H', 'num', '400', ['Thị kính 10x, vật kính 40x. Độ phóng đại bằng bao nhiêu?', 'Eyepiece 10x, objective 40x. Magnification?'], ['<b>400</b>.', '<b>400</b>.']),
 SA('H', 'set', '12', ['Sinh vật đơn bào: (1) trùng roi; (2) trùng giày; (3) cây cải; (4) thuỷ tức. Ghi số tăng dần.', 'Unicellular: (1) euglena; (2) paramecium; (3) cabbage; (4) hydra. Increasing order.'], ['<b>12</b>.', '<b>12</b>.']),
 SA('B', 'num', '1', ['Dụng cụ: (1) kính hiển vi; (2) thước dây; (3) nhiệt kế. Số mấy dùng quan sát trùng giày?', 'Tools: (1) microscope; (2) tape; (3) thermometer. Which?'], ['<b>1</b>.', '<b>1</b>.']),
 SA('V', 'num', '100', ['Thị kính 10x, vật kính 10x. Độ phóng đại?', 'Eyepiece 10x, objective 10x?'], ['<b>100</b>.', '<b>100</b>.']),
 SA('V', 'num', '2', ['Trong hình, sinh vật số mấy là cơ thể đơn bào?', 'Which is unicellular?'], ['<b>2</b>.', '<b>2</b>.'], { k: 'icons4', e: ['🌳', 'VK', '🐟', '🐄'] })
]};

Object.assign(BANKS.B22, { mt: [MT(['Ghép hiện tượng với đặc trưng sống.', 'Match example to life process.'], [[['Trinh nữ cụp lá', 'Mimosa folds'], ['Cảm ứng', 'Response']], [['Cây con lớn lên', 'Seedling grows'], ['Sinh trưởng', 'Growth']], [['Gà đẻ trứng', 'Hen lays eggs'], ['Sinh sản', 'Reproduction']], [['Đổ mồ hôi', 'Sweating'], ['Bài tiết', 'Excretion']]])], cl: [CL(['Đơn bào hay đa bào?', 'Unicellular or multicellular?'], [['Đơn bào', 'Unicellular'], ['Đa bào', 'Multicellular']], [[['Vi khuẩn', 'Bacterium'], 0], [['Trùng roi', 'Euglena'], 0], [['Cây lúa', 'Rice'], 1], [['Con chó', 'Dog'], 1]])], fl: [FL(['Cơ thể chỉ gồm một tế bào gọi là cơ thể ___.', 'An organism of one cell is ___.'], ['đơn bào', 'unicellular'])] });
Object.assign(BANKS.B23, { od: [OD(['Sắp xếp từ nhỏ đến lớn.', 'Order from smallest.'], [['Tế bào', 'Cell'], ['Mô', 'Tissue'], ['Cơ quan', 'Organ'], ['Hệ cơ quan', 'Organ system'], ['Cơ thể', 'Organism']])], mt: [MT(['Ghép cơ quan với hệ cơ quan.', 'Match organ to system.'], [[['Tim', 'Heart'], ['Hệ tuần hoàn', 'Circulatory']], [['Phổi', 'Lungs'], ['Hệ hô hấp', 'Respiratory']], [['Dạ dày', 'Stomach'], ['Hệ tiêu hoá', 'Digestive']], [['Não', 'Brain'], ['Hệ thần kinh', 'Nervous']]])], cl: [CL(['Hệ chồi hay hệ rễ?', 'Shoot or root?'], [['Hệ chồi', 'Shoot'], ['Hệ rễ', 'Root']], [[['Lá', 'Leaf'], 0], [['Hoa', 'Flower'], 0], [['Quả', 'Fruit'], 0], [['Rễ', 'Root'], 1]])] });
Object.assign(BANKS.B24, { od: [OD(['Các bước làm tiêu bản nước ao.', 'Pond slide steps.'], [['Lấy giọt nước có váng xanh', 'Take scum water'], ['Nhỏ lên lam kính', 'Drop on slide'], ['Đậy lamen', 'Add coverslip'], ['Thấm nước thừa', 'Blot'], ['Quan sát 10x rồi 40x', 'Observe 10x then 40x']])], mt: [MT(['Ghép sinh vật với cách di chuyển.', 'Match organism to movement.'], [[['Trùng roi', 'Euglena'], ['Roi', 'Flagellum']], [['Trùng giày', 'Paramecium'], ['Lông bơi', 'Cilia']], [['Trùng biến hình', 'Amoeba'], ['Chân giả', 'Pseudopods']]])] });

OCHU[6] = {
  tuKhoa: 'CƠTHỂ', goiY: 'Cấp độ tổ chức cao nhất của sinh vật (2 từ).',
  hang: [
    ['CƠQUAN', 'Nhiều mô cùng thực hiện một chức năng tạo thành… (2 từ).'],
    ['ĐƠNBÀO', 'Cơ thể chỉ gồm một tế bào (2 từ).'],
    ['TIÊUHOÁ', 'Hệ cơ quan gồm miệng, dạ dày, ruột (2 từ).'],
    ['HỆCHỒI', 'Hệ gồm thân, lá, hoa, quả của cây (2 từ).'],
    ['TẾBÀO', 'Đơn vị cấu trúc nhỏ nhất của cơ thể đa bào (2 từ).']
  ]
};
