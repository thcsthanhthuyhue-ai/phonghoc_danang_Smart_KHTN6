/* =====================================================================
   CHƯƠNG VII – ĐA DẠNG THẾ GIỚI SỐNG – ngân hàng câu hỏi song ngữ Việt – Anh
   Bài thực hành được gộp với bài lí thuyết tương ứng (27–28, 30–31, 32–33, 34–35, 36–37, 38–39)
   Cách viết: MC / TF / SA / MT / FL / MS / OD / CL (xem js/thu-vien.js)
   ===================================================================== */
themChuong({
  so: 7, thuMuc: 'chuong7',
  ten: L('Chương VII. Đa dạng thế giới sống', 'Chapter VII. Diversity of the living world', 'Chapter VII. Diversity of life'),
  kiemTra: { name: L('Kiểm tra tổng hợp Chương VII', 'Chapter VII review test', 'Chapter VII review test'), desc: L('Câu hỏi trộn từ Bài 25 – 39: phân loại, vi khuẩn, virus, nguyên sinh vật, nấm, thực vật, động vật, đa dạng sinh học.', 'Questions from Lessons 25 – 39.', 'Questions from Lessons 25 – 39.') },
  bai: [
    { id: 'B25', icon: '🔑', name: L('Bài 25–26. Hệ thống phân loại sinh vật. Khoá lưỡng phân', 'Lessons 25–26. Classification. Dichotomous keys', 'Lessons 25–26. Classification'), desc: L('Bậc phân loại, 5 giới, khoá lưỡng phân tương tác.', 'Taxonomic ranks, 5 kingdoms, interactive key.', 'Ranks, kingdoms, keys.'), lab: 'bai25.html' },
    { id: 'B27', icon: '🧫', name: L('Bài 27–28. Vi khuẩn. Thực hành làm sữa chua', 'Lessons 27–28. Bacteria. Making yogurt', 'Lessons 27–28. Bacteria'), desc: L('Hình dạng vi khuẩn, lợi – hại, làm sữa chua và nhiệt độ ủ.', 'Shapes, benefits and harms, yogurt and temperature.', 'Bacteria and yogurt.'), lab: 'bai27.html' },
    { id: 'B29', icon: '🧬', name: L('Bài 29. Virus', 'Lesson 29. Viruses', 'Lesson 29. Viruses'), desc: L('Cấu tạo virus, bệnh do virus và vi khuẩn, phòng bệnh.', 'Virus structure, diseases, prevention.', 'Viruses.'), lab: 'bai29.html' },
    { id: 'B30', icon: '🟢', name: L('Bài 30–31. Nguyên sinh vật. Thực hành quan sát', 'Lessons 30–31. Protists. Practical', 'Lessons 30–31. Protists'), desc: L('Trùng roi, trùng giày, amip chuyển động; sốt rét, kiết lị.', 'Moving euglena, paramecium, amoeba; malaria, dysentery.', 'Protists.'), lab: 'bai30.html' },
    { id: 'B32', icon: '🍄', name: L('Bài 32–33. Nấm. Thực hành quan sát các loại nấm', 'Lessons 32–33. Fungi. Practical', 'Lessons 32–33. Fungi'), desc: L('Cấu tạo nấm mũ, nấm mốc, nấm ăn được – nấm độc.', 'Mushroom structure, mould, edible and poisonous fungi.', 'Fungi.'), lab: 'bai32.html' },
    { id: 'B34', icon: '🌿', name: L('Bài 34–35. Thực vật. Thực hành phân chia các nhóm thực vật', 'Lessons 34–35. Plants. Classifying plant groups', 'Lessons 34–35. Plants'), desc: L('Khoá lưỡng phân 4 nhóm thực vật, số loài ở Việt Nam, vai trò.', 'Key to 4 plant groups, species in Viet Nam, roles.', 'Plants.'), lab: 'bai34.html' },
    { id: 'B36', icon: '🐸', name: L('Bài 36–37. Động vật. Thực hành nhận biết các nhóm động vật', 'Lessons 36–37. Animals. Identifying animal groups', 'Lessons 36–37. Animals'), desc: L('Không xương sống – có xương sống, khoá lưỡng phân 5 lớp.', 'Invertebrates and vertebrates, key to 5 classes.', 'Animals.'), lab: 'bai36.html' },
    { id: 'B38', icon: '🌏', name: L('Bài 38–39. Đa dạng sinh học. Tìm hiểu sinh vật ngoài thiên nhiên', 'Lessons 38–39. Biodiversity. Field study', 'Lessons 38–39. Biodiversity'), desc: L('Rừng mưa – hoang mạc, bảo vệ đa dạng sinh học, dụng cụ tham quan.', 'Rainforest vs desert, conservation, field tools.', 'Biodiversity.'), lab: 'bai38.html' }
  ]
});
IMGK.virus_ct = () => svgOpen(300, 300) + `<rect width="300" height="300" fill="#fdfbff"/><g transform="translate(150 120)"><polygon points="0,-90 78,-45 78,45 0,90 -78,45 -78,-45" fill="#ce93d8" stroke="#6a1b9a" stroke-width="6"/><path d="M-40 -20 q20 -30 40 0 t40 0 M-40 15 q20 -30 40 0 t40 0" stroke="#311b92" stroke-width="5" fill="none"/><rect x="-12" y="90" width="24" height="70" fill="#9575cd" stroke="#4527a0" stroke-width="3"/></g>
  ${numLbl(255, 60, 1)}${numLbl(150, 112, 2)}${numLbl(195, 260, 3)}</svg>`;
IMGK.nam_mu = () => svgOpen(320, 300) + `<rect width="320" height="300" fill="#e8f5e9"/><rect y="230" width="320" height="70" fill="#8d6e63"/><path d="M50 110 Q160 0 270 110 Z" fill="#d7ccc8" stroke="#6d4c41" stroke-width="5"/><path d="M60 110 L260 110" stroke="#6d4c41" stroke-width="4"/><path d="M140 115 L132 232 L188 232 L180 115Z" fill="#efebe9" stroke="#6d4c41" stroke-width="4"/><path d="M140 235 q-40 25 -90 20 M180 235 q40 25 100 15" stroke="#fafafa" stroke-width="3" fill="none"/>
  ${numLbl(160, 60, 1)}${numLbl(255, 135, 2)}${numLbl(215, 190, 3)}${numLbl(40, 280, 4)}</svg>`;
IMGK.anim_vk_sua = () => svgOpen(420, 220) + `<rect width="420" height="220" fill="#fff8e1"/><path d="M150 40 h120 l-10 160 h-100Z" fill="#fffde7" stroke="#8d6e63" stroke-width="4"/><path d="M152 70 h116 l-8 128 h-100Z" fill="#fff"><animate attributeName="fill" values="#ffffff;#fff3c4" dur="8s" fill="freeze"/></path>
  ${Array.from({ length: 16 }, (_, i) => `<rect x="${170 + (i % 4) * 20}" y="${90 + Math.floor(i / 4) * 25}" width="12" height="5" rx="2.5" fill="#7e57c2" opacity="${i ? 0 : 1}"><animate attributeName="opacity" values="0;0;1" keyTimes="0;${(Math.floor(Math.log2(i + 1)) / 5).toFixed(2)};${(Math.floor(Math.log2(i + 1)) / 5 + .05).toFixed(2)}" dur="8s" fill="freeze"/></rect>`).join('')}<text x="330" y="60" font-size="22">🌡 40 °C</text></svg>`;
IMGK.anim_muoi = () => svgOpen(440, 200) + `<rect width="440" height="200" fill="#e3f2fd"/><text x="40" y="150" font-size="60">🤒</text><text x="330" y="150" font-size="60">🙂</text><text font-size="40">🦟<animateMotion path="M80 60 Q220 -20 340 60" dur="5s" repeatCount="indefinite"/></text></svg>`;

BANKS.B25 = {
mc: [
 MC('B', ['Các bậc phân loại sinh vật từ lớn đến nhỏ là', 'Taxonomic ranks from largest to smallest:'], [['giới → ngành → lớp → bộ → họ → chi → loài.', 'kingdom → phylum → class → order → family → genus → species.'], ['loài → chi → họ → bộ → lớp → ngành → giới.', 'species → genus → … → kingdom.'], ['giới → lớp → ngành → bộ → loài → họ → chi.', 'kingdom → class → phylum → …'], ['ngành → giới → lớp → bộ → họ → loài → chi.', 'phylum → kingdom → …']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Sinh vật được chia thành mấy giới?', 'Living things are divided into how many kingdoms?'], [['5.', '5.'], ['3.', '3.'], ['4.', '4.'], ['7.', '7.']], ['Khởi sinh, Nguyên sinh, Nấm, Thực vật, Động vật.', 'Monera, Protista, Fungi, Plants, Animals.']),
 MC('B', ['Vi khuẩn thuộc giới', 'Bacteria belong to the kingdom'], [['Khởi sinh.', 'Monera.'], ['Nguyên sinh.', 'Protista.'], ['Nấm.', 'Fungi.'], ['Thực vật.', 'Plants.']], ['Nhân sơ.', 'Prokaryotes.']),
 MC('B', ['Bậc phân loại nhỏ nhất là', 'The smallest rank is'], [['loài.', 'species.'], ['chi.', 'genus.'], ['họ.', 'family.'], ['giới.', 'kingdom.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Tên khoa học của loài được viết', 'A scientific name is written'], [['bằng 2 từ: tên chi + tên loài, in nghiêng.', 'as two words: genus + species, in italics.'], ['bằng tiếng Việt.', 'in Vietnamese.'], ['bằng 1 từ viết hoa toàn bộ.', 'as one capitalised word.'], ['tuỳ ý người viết.', 'any way.']], ['Ví dụ: Panthera tigris.', 'E.g. Panthera tigris.']),
 MC('H', ['Khoá lưỡng phân chia sinh vật ở mỗi bước thành', 'A dichotomous key splits organisms at each step into'], [['2 nhóm có đặc điểm đối lập.', '2 groups with opposite features.'], ['3 nhóm.', '3 groups.'], ['5 giới.', '5 kingdoms.'], ['nhiều nhóm tuỳ ý.', 'any number.']], ['Lưỡng = hai.', 'Di = two.']),
 MC('H', ['Nấm men thuộc giới', 'Yeast belongs to the kingdom'], [['Nấm.', 'Fungi.'], ['Thực vật.', 'Plants.'], ['Khởi sinh.', 'Monera.'], ['Động vật.', 'Animals.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Trùng roi, tảo lục đơn bào thuộc giới', 'Euglena and single-celled green algae are'], [['Nguyên sinh.', 'Protista.'], ['Khởi sinh.', 'Monera.'], ['Thực vật.', 'Plants.'], ['Nấm.', 'Fungi.']], ['Nhân thực, đa số đơn bào.', 'Eukaryotic, mostly single-celled.']),
 MC('V', ['Một loài cây ở địa phương có nhiều tên gọi khác nhau. Để tránh nhầm lẫn, nhà khoa học dùng', 'A local plant has many common names. Scientists use'], [['tên khoa học.', 'its scientific name.'], ['tên địa phương.', 'a local name.'], ['tên tự đặt.', 'a made-up name.'], ['màu sắc của cây.', 'its colour.']], ['Tên khoa học thống nhất toàn thế giới.', 'Recognised worldwide.']),
 MC('V', ['Câu hỏi đầu tiên tốt nhất để chia {mèo, gà, cá, giun} thành 2 nhóm là', 'Best first question to split {cat, hen, fish, worm}:'], [['Có xương sống không?', 'Does it have a backbone?'], ['Có màu gì?', 'What colour?'], ['Nặng bao nhiêu?', 'How heavy?'], ['Có đẹp không?', 'Is it pretty?']], ['Đặc điểm đối lập, rõ ràng.', 'Clear opposite feature.']),
 MC('V', ['Hổ và báo cùng chi Panthera. Điều đó cho biết', 'Tigers and leopards share genus Panthera. So they'], [['chúng có nhiều đặc điểm giống nhau.', 'share many features.'], ['chúng là một loài.', 'are one species.'], ['chúng khác giới.', 'are in different kingdoms.'], ['chúng không có họ hàng.', 'are unrelated.']], ['Cùng chi thì gần nhau.', 'Same genus = close relatives.']),
 MC('H', ['Trong hình, sinh vật số mấy thuộc giới Nấm?', 'Which is a fungus? (1) tree (2) mushroom (3) fish (4) microbe'], [['Số (2).', 'Number (2).'], ['Số (1).', 'Number (1).'], ['Số (3).', 'Number (3).'], ['Số (4).', 'Number (4).']], ['Cây nấm.', 'The mushroom.'], { k: 'icons4', e: ['🌳', '🍄', '🐟', 'VK'] })
],
tf: [
 TF(['Phân loại con hổ: Giới Động vật – Ngành Dây sống – Lớp Thú – Bộ Ăn thịt – Họ Mèo – Chi Báo – Loài Hổ.', 'Tiger: Animals – Chordates – Mammals – Carnivores – Cats – Panthera – Tiger.'], [
  [['Hổ thuộc lớp Thú.', 'The tiger is a mammal.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Hổ và mèo nhà cùng họ Mèo.', 'Tigers and house cats share the cat family.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Bậc Bộ lớn hơn bậc Lớp.', 'Order is larger than class.'], false, 'H', ['Lớp lớn hơn Bộ.', 'Class is larger.']],
  [['Tên khoa học của hổ là Panthera tigris.', 'Its scientific name is Panthera tigris.'], true, 'B', ['Đúng.', 'Correct.']]]),
 TF(['Năm giới sinh vật.', 'The five kingdoms.'], [
  [['Giới Khởi sinh gồm sinh vật nhân sơ.', 'Monera are prokaryotes.'], true, 'B', ['Vi khuẩn.', 'Bacteria.']],
  [['Giới Thực vật có khả năng quang hợp.', 'Plants photosynthesise.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Nấm thuộc giới Thực vật.', 'Fungi are plants.'], false, 'H', ['Giới Nấm riêng.', 'Separate kingdom.']],
  [['Giới Động vật gồm sinh vật đa bào, nhân thực, dị dưỡng.', 'Animals are multicellular eukaryotic heterotrophs.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Khoá lưỡng phân: Có chân? → Có cánh? → chim / mèo; Không chân → cá.', 'Key: Legs? → Wings? → bird / cat; No legs → fish.'], [
  [['Câu hỏi đầu tiên chia sinh vật thành 2 nhóm.', 'The first question makes 2 groups.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Con mèo: có chân, không có cánh.', 'Cat: legs, no wings.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Con cá: có chân, có cánh.', 'Fish: legs and wings.'], false, 'B', ['Không chân.', 'No legs.']],
  [['Mỗi bước dùng đặc điểm đối lập.', 'Each step uses opposite features.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Vai trò của phân loại sinh vật.', 'Why classify living things?'], [
  [['Giúp gọi đúng tên sinh vật.', 'To name organisms correctly.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Giúp tìm hiểu sinh vật dễ dàng hơn.', 'To study them more easily.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Làm giảm số loài sinh vật.', 'To reduce the number of species.'], false, 'H', ['Không.', 'No.']],
  [['Thấy được mối quan hệ họ hàng giữa các sinh vật.', 'To see relationships.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Bạn Lan xếp: vi khuẩn – Khởi sinh; trùng giày – Nguyên sinh; nấm rơm – Thực vật; ếch – Động vật.', 'Lan sorts: bacteria – Monera; paramecium – Protista; straw mushroom – Plants; frog – Animals.'], [
  [['Vi khuẩn xếp đúng.', 'Bacteria correct.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Trùng giày xếp đúng.', 'Paramecium correct.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Nấm rơm xếp đúng.', 'Straw mushroom correct.'], false, 'H', ['Giới Nấm.', 'Fungi.']],
  [['Ếch xếp đúng.', 'Frog correct.'], true, 'B', ['Đúng.', 'Correct.']]])
],
sa: [
 SA('B', 'num', '7', ['Có bao nhiêu bậc phân loại từ Giới đến Loài?', 'How many ranks from kingdom to species?'], ['<b>7</b>.', '<b>7</b>.']),
 SA('B', 'num', '5', ['Sinh vật được chia thành bao nhiêu giới?', 'How many kingdoms?'], ['<b>5</b>.', '<b>5</b>.']),
 SA('H', 'num', '2', ['Mỗi bước của khoá lưỡng phân chia thành bao nhiêu nhóm?', 'Each key step makes how many groups?'], ['<b>2</b>.', '<b>2</b>.']),
 SA('H', 'num', '3', ['Bậc: (1) Họ; (2) Bộ; (3) Loài; (4) Lớp. Số mấy là bậc nhỏ nhất?', 'Ranks: (1) family (2) order (3) species (4) class. Smallest?'], ['<b>3</b>.', '<b>3</b>.']),
 SA('V', 'num', '4', ['Khoá lưỡng phân dùng để phân biệt 5 sinh vật có tất cả bao nhiêu bước (cặp đặc điểm đối lập)?', 'A dichotomous key for 5 organisms has how many steps (pairs of opposite features) in total?'], ['Mỗi bước tách ra thêm một nhóm: 5 sinh vật cần 5 − 1 = <b>4</b> bước.', 'n − 1 = <b>4</b>.']),
 SA('V', 'num', '2', ['Trong hình, sinh vật số mấy thuộc giới Nấm?', 'Which is a fungus?'], ['<b>2</b>.', '<b>2</b>.'], { k: 'icons4', e: ['🌳', '🍄', '🐟', 'VK'] })
]};

BANKS.B27 = {
mc: [
 MC('B', ['Vi khuẩn là sinh vật', 'Bacteria are'], [['đơn bào, nhân sơ, kích thước rất nhỏ.', 'single-celled, prokaryotic and tiny.'], ['đa bào, nhân thực.', 'multicellular eukaryotes.'], ['không có cấu tạo tế bào.', 'not made of cells.'], ['có lục lạp.', 'chloroplast-containing.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Muốn quan sát vi khuẩn, cần dùng', 'To see bacteria you need'], [['kính hiển vi.', 'a microscope.'], ['mắt thường.', 'the naked eye.'], ['kính lúp.', 'a hand lens.'], ['ống nhòm.', 'binoculars.']], ['Vài µm.', 'A few µm.']),
 MC('B', ['Vi khuẩn dùng để làm sữa chua là', 'Yogurt is made by'], [['vi khuẩn lactic.', 'lactic acid bacteria.'], ['vi khuẩn lao.', 'TB bacteria.'], ['vi khuẩn tả.', 'cholera bacteria.'], ['vi khuẩn uốn ván.', 'tetanus bacteria.']], ['Lên men lactic.', 'Lactic fermentation.']),
 MC('B', ['Bệnh nào sau đây do vi khuẩn gây ra?', 'Which disease is caused by bacteria?'], [['Lao phổi.', 'Tuberculosis.'], ['Cúm.', 'Flu.'], ['Sốt rét.', 'Malaria.'], ['Hắc lào.', 'Ringworm.']], ['Vi khuẩn lao.', 'TB bacterium.']),
 MC('H', ['Hình dạng phổ biến của vi khuẩn là', 'Common bacterial shapes are'], [['hình que, hình cầu, hình xoắn.', 'rods, spheres and spirals.'], ['hình chiếc giày.', 'slipper shapes.'], ['hình ngôi sao năm cánh.', 'five-pointed stars.'], ['hình lá cây.', 'leaf shapes.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Nhiệt độ ủ sữa chua thích hợp khoảng', 'Best temperature to incubate yogurt is about'], [['40 °C.', '40 °C.'], ['0 °C.', '0 °C.'], ['100 °C.', '100 °C.'], ['−10 °C.', '−10 °C.']], ['Vi khuẩn lactic phát triển tốt.', 'Bacteria thrive.']),
 MC('H', ['Vai trò của vi khuẩn trong tự nhiên là', 'In nature, bacteria'], [['phân huỷ xác sinh vật thành chất mùn, chất khoáng.', 'decompose dead matter into humus and minerals.'], ['tạo ra toàn bộ oxygen.', 'make all the oxygen.'], ['làm đất bạc màu.', 'make soil infertile.'], ['không có vai trò gì.', 'have no role.']], ['Làm sạch môi trường.', 'Recycle nutrients.']),
 MC('H', ['Thức ăn để lâu ngoài không khí bị ôi thiu chủ yếu do', 'Food left out spoils mainly because of'], [['vi khuẩn phát triển.', 'bacterial growth.'], ['ánh sáng đèn.', 'lamp light.'], ['tiếng ồn.', 'noise.'], ['nước cất.', 'distilled water.']], ['Vi khuẩn phân huỷ thức ăn.', 'Bacteria break it down.']),
 MC('V', ['Vì sao không cho sữa chua cái vào sữa đang sôi?', 'Why not add starter yogurt to boiling milk?'], [['Nhiệt độ cao làm chết vi khuẩn lactic.', 'High heat kills the bacteria.'], ['Sữa sẽ bị đông đá.', 'The milk will freeze.'], ['Sữa sẽ mất màu.', 'The milk loses colour.'], ['Vi khuẩn phát triển quá nhanh.', 'Bacteria grow too fast.']], ['Ủ ở khoảng 40 °C.', 'Use about 40 °C.']),
 MC('V', ['Vì sao bảo quản sữa chua trong tủ lạnh?', 'Why keep yogurt in the fridge?'], [['Nhiệt độ thấp làm vi khuẩn hoạt động chậm, sữa chua không bị quá chua, hỏng.', 'Cold slows bacteria so it does not over-sour or spoil.'], ['Để vi khuẩn chết hết.', 'To kill all bacteria.'], ['Để sữa chua ngọt hơn.', 'To make it sweeter.'], ['Để sữa chua đông đá.', 'To freeze it.']], ['Kìm hãm vi khuẩn.', 'Slows bacteria.']),
 MC('V', ['Rễ cây họ đậu có nốt sần chứa vi khuẩn giúp', 'Root nodules of beans contain bacteria that'], [['cố định đạm, làm đất màu mỡ.', 'fix nitrogen and enrich soil.'], ['gây bệnh cho cây.', 'make the plant ill.'], ['làm cây mất nước.', 'dry the plant.'], ['quang hợp thay lá.', 'photosynthesise for leaves.']], ['Vi khuẩn có lợi.', 'Helpful bacteria.']),
 MC('H', ['Xem hình động: trong cốc sữa ủ ấm, số vi khuẩn', 'Watch: in the warm milk, the number of bacteria'], [['tăng nhanh, sữa dần đông và chua.', 'rises quickly and the milk thickens.'], ['giảm dần.', 'decreases.'], ['không đổi.', 'stays the same.'], ['bằng 0.', 'is zero.']], ['Vi khuẩn lactic sinh sản ở 40 °C.', 'They multiply at 40 °C.'], { k: 'anim_vk_sua', video: true })
],
tf: [
 TF(['Các bước làm sữa chua: đun sữa ~45 °C → cho sữa chua cái → rót hộp → ủ ~40 °C trong 8–10 giờ → tủ lạnh.', 'Yogurt: heat milk ~45 °C → add starter → pour → incubate ~40 °C 8–10 h → fridge.'], [
  [['Sữa chua cái cung cấp vi khuẩn lactic.', 'The starter provides lactic bacteria.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Ủ ở 100 °C giúp sữa nhanh chua hơn.', 'Incubating at 100 °C is faster.'], false, 'H', ['Vi khuẩn chết.', 'Bacteria die.']],
  [['Dụng cụ cần sạch để tránh vi khuẩn gây hỏng.', 'Clean containers prevent spoiling bacteria.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Tủ lạnh làm vi khuẩn lactic hoạt động chậm lại.', 'The fridge slows the bacteria.'], true, 'V', ['Đúng.', 'Correct.']]]),
 TF(['Vi khuẩn có lợi và có hại.', 'Helpful and harmful bacteria.'], [
  [['Vi khuẩn giúp muối dưa chua.', 'Bacteria help pickle vegetables.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Mọi vi khuẩn đều gây bệnh.', 'All bacteria cause disease.'], false, 'B', ['Nhiều loài có lợi.', 'Many are helpful.']],
  [['Vi khuẩn gây bệnh tả, lao, uốn ván.', 'Bacteria cause cholera, TB, tetanus.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Vi khuẩn phân huỷ xác sinh vật.', 'Bacteria decompose dead organisms.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Phòng bệnh do vi khuẩn.', 'Preventing bacterial disease.'], [
  [['Ăn chín, uống sôi.', 'Eat cooked food, drink boiled water.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Rửa tay bằng xà phòng.', 'Wash hands with soap.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Tiêm vắc xin phòng lao, uốn ván.', 'Vaccinate against TB and tetanus.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Để thức ăn qua đêm ngoài không khí vẫn an toàn.', 'Food left out overnight is safe.'], false, 'H', ['Vi khuẩn phát triển.', 'Bacteria grow.']]]),
 TF(['Quan sát vi khuẩn trong sữa chua dưới kính hiển vi.', 'Yogurt bacteria under a microscope.'], [
  [['Vi khuẩn lactic có dạng que nhỏ.', 'Lactic bacteria are small rods.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Có thể thấy vi khuẩn bằng mắt thường.', 'Bacteria are visible to the eye.'], false, 'B', ['Không.', 'No.']],
  [['Vi khuẩn là sinh vật nhân sơ.', 'Bacteria are prokaryotes.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Nhuộm màu giúp thấy vi khuẩn rõ hơn.', 'Staining helps visibility.'], true, 'V', ['Đúng.', 'Correct.']]]),
 TF(['Một vi khuẩn cứ 20 phút phân chia một lần.', 'A bacterium divides every 20 minutes.'], [
  [['Sau 20 phút có 2 vi khuẩn.', 'After 20 min: 2.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Sau 1 giờ có 8 vi khuẩn.', 'After 1 h: 8.'], true, 'H', ['2³ = 8.', '2³ = 8.']],
  [['Sau 2 giờ có 32 vi khuẩn.', 'After 2 h: 32.'], false, 'V', ['2⁶ = 64.', '2⁶ = 64.']],
  [['Điều này giải thích vì sao thức ăn nhanh hỏng.', 'This explains fast spoiling.'], true, 'H', ['Đúng.', 'Correct.']]])
],
sa: [
 SA('B', 'num', '40', ['Nhiệt độ ủ sữa chua thích hợp khoảng bao nhiêu °C?', 'Best incubation temperature (°C)?'], ['<b>40</b>.', '<b>40</b>.']),
 SA('B', 'set', '134', ['Trong các hình dạng sau, hình dạng nào thường gặp ở vi khuẩn: (1) hình que; (2) hình chiếc giày; (3) hình cầu; (4) hình xoắn; (5) hình ngôi sao? Ghi các ý đúng theo thứ tự tăng dần.', 'Which shapes are common in bacteria: (1) rod; (2) slipper; (3) sphere; (4) spiral; (5) star? Increasing order.'], ['Vi khuẩn hình que, hình cầu, hình xoắn ⇒ <b>134</b>. Hình chiếc giày là trùng giày (nguyên sinh vật).', '<b>134</b>.']),
 SA('H', 'set', '134', ['Bệnh do vi khuẩn: (1) lao; (2) cúm; (3) tả; (4) uốn ván. Ghi số tăng dần.', 'Bacterial: (1) TB; (2) flu; (3) cholera; (4) tetanus. Increasing order.'], ['<b>134</b>.', '<b>134</b>.']),
 SA('H', 'num', '8', ['Vi khuẩn cứ 20 phút phân chia một lần. Sau 1 giờ, từ 1 vi khuẩn có bao nhiêu vi khuẩn?', 'Divides every 20 min. After 1 h?'], ['2³ = <b>8</b>.', '<b>8</b>.']),
 SA('V', 'num', '64', ['Sau 2 giờ, từ 1 vi khuẩn ban đầu có bao nhiêu vi khuẩn?', 'After 2 h, how many bacteria come from the first one?'], ['2⁶ = <b>64</b>.', '<b>64</b>.']),
 SA('V', 'num', '2', ['Hình (1) 🥛 (2) 🧊 (3) 🔥 (4) 🌞: điều kiện số mấy giúp bảo quản sữa chua lâu nhất?', '(1) milk (2) ice (3) fire (4) sun: which keeps yogurt longest?'], ['Lạnh: <b>2</b>.', '<b>2</b>.'], { k: 'icons4', e: ['🥛', '🧊', '🔥', '🌞'] })
]};

BANKS.B29 = {
mc: [
 MC('B', ['Virus có cấu tạo gồm', 'A virus consists of'], [['vỏ protein và vật chất di truyền.', 'a protein coat and genetic material.'], ['màng, tế bào chất, nhân.', 'membrane, cytoplasm, nucleus.'], ['thành tế bào và lục lạp.', 'cell wall and chloroplasts.'], ['nhiều tế bào.', 'many cells.']], ['Chưa có cấu tạo tế bào.', 'Not a cell.']),
 MC('B', ['Virus khác vi khuẩn ở chỗ', 'Viruses differ from bacteria in that they'], [['chưa có cấu tạo tế bào.', 'are not made of cells.'], ['có nhân hoàn chỉnh.', 'have a true nucleus.'], ['có lục lạp.', 'have chloroplasts.'], ['to hơn vi khuẩn.', 'are larger.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Bệnh nào sau đây do virus gây ra?', 'Which disease is viral?'], [['Cúm.', 'Flu.'], ['Lao phổi.', 'Tuberculosis.'], ['Tả.', 'Cholera.'], ['Uốn ván.', 'Tetanus.']], ['Virus cúm.', 'Influenza virus.']),
 MC('B', ['Để quan sát virus cần dùng', 'To see viruses you need'], [['kính hiển vi điện tử.', 'an electron microscope.'], ['kính lúp.', 'a hand lens.'], ['mắt thường.', 'the naked eye.'], ['ống nhòm.', 'binoculars.']], ['Rất nhỏ.', 'Extremely small.']),
 MC('H', ['Virus chỉ sống và nhân lên', 'Viruses can only reproduce'], [['bên trong tế bào của sinh vật khác.', 'inside other organisms\' cells.'], ['trong nước cất.', 'in distilled water.'], ['trên đá khô.', 'on dry rock.'], ['trong không khí.', 'in the air.']], ['Kí sinh bắt buộc.', 'Obligate parasites.']),
 MC('H', ['Biện pháp phòng bệnh do virus hiệu quả nhất là', 'The most effective way to prevent viral disease is'], [['tiêm vắc xin.', 'vaccination.'], ['uống kháng sinh.', 'taking antibiotics.'], ['ăn nhiều đồ ngọt.', 'eating sweets.'], ['không rửa tay.', 'not washing hands.']], ['Vắc xin tạo miễn dịch.', 'Vaccines build immunity.']),
 MC('H', ['Kháng sinh dùng để chữa bệnh do', 'Antibiotics treat diseases caused by'], [['vi khuẩn (không diệt được virus).', 'bacteria (not viruses).'], ['virus.', 'viruses.'], ['mọi tác nhân.', 'everything.'], ['muỗi.', 'mosquitoes.']], ['Không tự ý dùng kháng sinh khi cúm.', 'No antibiotics for flu.']),
 MC('H', ['Một số virus có thêm', 'Some viruses also have'], [['vỏ ngoài có gai.', 'an outer envelope with spikes.'], ['lục lạp.', 'chloroplasts.'], ['nhân có màng.', 'a membrane-bound nucleus.'], ['thành cellulose.', 'a cellulose wall.']], ['Ví dụ virus cúm.', 'E.g. flu virus.']),
 MC('V', ['Bạn Nam bị cúm, mẹ định cho uống kháng sinh. Lời khuyên đúng là', 'Nam has flu; mum wants antibiotics. Best advice:'], [['không tự ý dùng kháng sinh vì cúm do virus, nên đi khám.', 'don\'t self-medicate; flu is viral – see a doctor.'], ['uống thật nhiều kháng sinh.', 'take lots of antibiotics.'], ['không cần làm gì.', 'do nothing.'], ['ăn đồ lạnh.', 'eat cold food.']], ['Kháng sinh không diệt virus.', 'Antibiotics don\'t kill viruses.']),
 MC('V', ['Bị chó lạ cắn, cần làm gì để phòng bệnh dại?', 'Bitten by a stray dog – what to do about rabies?'], [['Rửa vết thương bằng xà phòng và đi tiêm vắc xin phòng dại.', 'Wash the wound with soap and get a rabies vaccine.'], ['Băng lại, không cần tiêm.', 'Bandage only.'], ['Đắp lá cây.', 'Apply leaves.'], ['Uống kháng sinh là đủ.', 'Antibiotics are enough.']], ['Dại do virus, rất nguy hiểm.', 'Rabies is viral and deadly.']),
 MC('V', ['Đeo khẩu trang nơi đông người giúp phòng bệnh do virus vì', 'Masks in crowds help because viruses'], [['virus có thể lây qua giọt bắn đường hô hấp.', 'spread through respiratory droplets.'], ['virus sống trong khẩu trang.', 'live in masks.'], ['khẩu trang diệt mọi virus.', 'masks kill all viruses.'], ['virus chỉ lây qua ăn uống.', 'only spread through food.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Trong hình, số (1) chỉ thành phần nào của virus?', 'In the picture, (1) is the virus\''], [['Vỏ protein.', 'protein coat.'], ['Vật chất di truyền.', 'genetic material.'], ['Đuôi.', 'tail.'], ['Nhân.', 'nucleus.']], ['Lớp vỏ bên ngoài.', 'The outer coat.'], { k: 'virus_ct' })
],
tf: [
 TF(['So sánh virus và vi khuẩn.', 'Compare viruses and bacteria.'], [
  [['Vi khuẩn có cấu tạo tế bào, virus thì chưa.', 'Bacteria are cells; viruses are not.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Virus lớn hơn vi khuẩn.', 'Viruses are larger.'], false, 'B', ['Nhỏ hơn nhiều.', 'Much smaller.']],
  [['Kháng sinh diệt được vi khuẩn.', 'Antibiotics kill bacteria.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Virus có thể sống độc lập ngoài tế bào và tự sinh sản.', 'Viruses reproduce on their own outside cells.'], false, 'H', ['Kí sinh bắt buộc.', 'Obligate parasites.']]]),
 TF(['Một số bệnh: cúm, sởi, quai bị, thuỷ đậu, lao, tả.', 'Diseases: flu, measles, mumps, chickenpox, TB, cholera.'], [
  [['Cúm và sởi do virus.', 'Flu and measles are viral.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Lao do virus.', 'TB is viral.'], false, 'B', ['Do vi khuẩn.', 'Bacterial.']],
  [['Quai bị, thuỷ đậu do virus.', 'Mumps and chickenpox are viral.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Tả do vi khuẩn.', 'Cholera is bacterial.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Phòng bệnh COVID-19.', 'Preventing COVID-19.'], [
  [['Tiêm vắc xin.', 'Vaccination.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Đeo khẩu trang nơi đông người.', 'Masks in crowds.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Uống kháng sinh để phòng bệnh.', 'Antibiotics as prevention.'], false, 'H', ['Không có tác dụng.', 'Ineffective.']],
  [['Rửa tay thường xuyên.', 'Wash hands often.'], true, 'B', ['Đúng.', 'Correct.']]]),
 TF(['Virus cũng có ứng dụng có lợi.', 'Viruses also have uses.'], [
  [['Dùng để sản xuất vắc xin.', 'Making vaccines.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Sản xuất thuốc trừ sâu sinh học.', 'Biological pesticides.'], true, 'V', ['Đúng.', 'Correct.']],
  [['Virus giúp làm sữa chua.', 'Viruses make yogurt.'], false, 'H', ['Vi khuẩn lactic.', 'Lactic bacteria.']],
  [['Mọi virus đều có ích.', 'All viruses are useful.'], false, 'B', ['Nhiều virus gây bệnh.', 'Many cause disease.']]]),
 TF(['Hình dạng virus.', 'Virus shapes.'], [
  [['Virus có dạng xoắn, dạng khối, dạng hỗn hợp.', 'Helical, polyhedral and complex.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Virus kí sinh vi khuẩn có dạng đầu – đuôi.', 'Bacteriophages have head and tail.'], true, 'V', ['Đúng.', 'Correct.']],
  [['Mọi virus đều có hình cầu.', 'All viruses are spheres.'], false, 'B', ['Nhiều dạng.', 'Many shapes.']],
  [['Virus có thể thấy rõ bằng kính lúp.', 'Viruses can be seen with a hand lens.'], false, 'B', ['Kính hiển vi điện tử.', 'Electron microscope.']]])
],
sa: [
 SA('B', 'set', '13', ['Trong các thành phần sau, thành phần nào có ở mọi virus: (1) vỏ protein; (2) nhân có màng bao bọc; (3) vật chất di truyền; (4) lục lạp; (5) thành tế bào? Ghi các ý đúng theo thứ tự tăng dần.', 'Which parts do all viruses have: (1) protein coat; (2) nucleus with membrane; (3) genetic material; (4) chloroplast; (5) cell wall? Increasing order.'], ['Virus chưa có cấu tạo tế bào, gồm vỏ protein và vật chất di truyền ⇒ <b>13</b>.', '<b>13</b>.']),
 SA('H', 'set', '124', ['Bệnh do virus: (1) cúm; (2) sởi; (3) lao; (4) thuỷ đậu. Ghi số tăng dần.', 'Viral: (1) flu; (2) measles; (3) TB; (4) chickenpox. Increasing order.'], ['<b>124</b>.', '<b>124</b>.']),
 SA('H', 'num', '2', ['Trong hình, số mấy là vật chất di truyền?', 'Which number is the genetic material?'], ['<b>2</b>.', '<b>2</b>.'], { k: 'virus_ct' }),
 SA('B', 'num', '1', ['(1) Tiêm vắc xin; (2) uống kháng sinh; (3) ăn đồ ngọt. Số mấy phòng bệnh do virus hiệu quả?', '(1) vaccine (2) antibiotics (3) sweets. Which prevents viral disease?'], ['<b>1</b>.', '<b>1</b>.']),
 SA('V', 'num', '3', ['Trong hình, số mấy là đuôi virus?', 'Which number is the tail?'], ['<b>3</b>.', '<b>3</b>.'], { k: 'virus_ct' }),
 SA('V', 'set', '13', ['Nên làm khi có dịch cúm: (1) đeo khẩu trang; (2) dùng chung khăn; (3) rửa tay; (4) tự uống kháng sinh. Ghi số tăng dần.', 'During flu outbreaks do: (1) mask (2) share towels (3) wash hands (4) self-antibiotics. Increasing order.'], ['<b>13</b>.', '<b>13</b>.'])
]};

BANKS.B30 = {
mc: [
 MC('B', ['Phần lớn nguyên sinh vật là cơ thể', 'Most protists are'], [['đơn bào, nhân thực.', 'single-celled eukaryotes.'], ['đa bào, nhân sơ.', 'multicellular prokaryotes.'], ['không có tế bào.', 'non-cellular.'], ['đơn bào, nhân sơ.', 'single-celled prokaryotes.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Trùng biến hình di chuyển bằng', 'An amoeba moves using'], [['chân giả.', 'pseudopods.'], ['roi.', 'a flagellum.'], ['lông bơi.', 'cilia.'], ['vây.', 'fins.']], ['Hình dạng luôn thay đổi.', 'Shape keeps changing.']),
 MC('B', ['Bệnh sốt rét do', 'Malaria is caused by'], [['trùng sốt rét, truyền qua muỗi Anopheles.', 'the malaria parasite, spread by Anopheles mosquitoes.'], ['vi khuẩn lao.', 'TB bacteria.'], ['virus cúm.', 'flu virus.'], ['nấm mốc.', 'mould.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Bệnh kiết lị lây qua', 'Dysentery spreads through'], [['thức ăn, nước uống bị nhiễm bẩn.', 'contaminated food and water.'], ['muỗi đốt.', 'mosquito bites.'], ['ánh nắng.', 'sunlight.'], ['tiếng ồn.', 'noise.']], ['Trùng kiết lị.', 'Entamoeba.']),
 MC('H', ['Trùng sốt rét phá huỷ', 'The malaria parasite destroys'], [['hồng cầu.', 'red blood cells.'], ['xương.', 'bones.'], ['tóc.', 'hair.'], ['móng tay.', 'nails.']], ['Gây sốt, thiếu máu.', 'Causes fever, anaemia.']),
 MC('H', ['Nguyên sinh vật nào có thể quang hợp?', 'Which protist can photosynthesise?'], [['Tảo lục.', 'Green algae.'], ['Trùng giày.', 'Paramecium.'], ['Trùng kiết lị.', 'Entamoeba.'], ['Trùng biến hình.', 'Amoeba.']], ['Có lục lạp.', 'Chloroplasts.']),
 MC('H', ['Vai trò có lợi của tảo trong ao hồ là', 'Algae in ponds'], [['tạo oxygen và làm thức ăn cho động vật dưới nước.', 'produce oxygen and feed aquatic animals.'], ['gây bệnh sốt rét.', 'cause malaria.'], ['làm nước có mùi thơm.', 'perfume the water.'], ['làm nước nóng lên.', 'heat the water.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Trùng giày di chuyển nhờ', 'Paramecium moves by'], [['lông bơi.', 'cilia.'], ['chân giả.', 'pseudopods.'], ['roi dài.', 'a long flagellum.'], ['cánh.', 'wings.']], ['Nhiều lông nhỏ quanh cơ thể.', 'Tiny hairs all over.']),
 MC('V', ['Biện pháp phòng bệnh sốt rét ở vùng núi là', 'To prevent malaria in mountain areas'], [['ngủ màn, diệt muỗi, phát quang bụi rậm.', 'sleep under nets, kill mosquitoes, clear bushes.'], ['uống nước lã.', 'drink unboiled water.'], ['ăn rau sống.', 'eat raw vegetables.'], ['để nước đọng quanh nhà.', 'keep standing water.']], ['Cắt đường lây qua muỗi.', 'Break mosquito transmission.']),
 MC('V', ['Ao nuôi cá có quá nhiều tảo (tảo nở hoa) có thể làm', 'An algal bloom in a fish pond can'], [['thiếu oxygen vào ban đêm, cá chết.', 'deplete oxygen at night and kill fish.'], ['cá lớn nhanh gấp đôi.', 'double fish growth.'], ['nước trong hơn.', 'make water clearer.'], ['không ảnh hưởng gì.', 'have no effect.']], ['Tảo có hại khi quá nhiều.', 'Too much algae is harmful.']),
 MC('V', ['Muỗi Anopheles đóng vai trò gì trong bệnh sốt rét?', 'What role does the Anopheles mosquito play?'], [['Truyền trùng sốt rét từ người bệnh sang người lành.', 'It carries the parasite from sick to healthy people.'], ['Là tác nhân gây bệnh.', 'It is the cause.'], ['Chữa bệnh sốt rét.', 'It cures malaria.'], ['Không liên quan.', 'None.']], ['Vật trung gian truyền bệnh.', 'A vector.']),
 MC('H', ['Xem hình động: muỗi bay từ người bệnh sang người lành mô tả', 'Watch: a mosquito flying from a sick to a healthy person shows'], [['con đường truyền bệnh sốt rét.', 'how malaria spreads.'], ['cách làm sữa chua.', 'yogurt making.'], ['quang hợp.', 'photosynthesis.'], ['bệnh kiết lị lây qua ăn uống.', 'dysentery from food.']], ['Muỗi truyền trùng sốt rét.', 'Mosquito vector.'], { k: 'anim_muoi', video: true })
],
tf: [
 TF(['Quan sát giọt nước ao: trùng roi, trùng giày, trùng biến hình.', 'Pond drop: euglena, paramecium, amoeba.'], [
  [['Cả ba đều là nguyên sinh vật.', 'All three are protists.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Trùng biến hình có hình dạng cố định.', 'An amoeba has a fixed shape.'], false, 'B', ['Luôn thay đổi.', 'Changes.']],
  [['Trùng roi có lục lạp.', 'Euglena has chloroplasts.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Có thể quan sát chúng bằng mắt thường.', 'Visible to the naked eye.'], false, 'B', ['Kính hiển vi.', 'Microscope.']]]),
 TF(['Bệnh sốt rét.', 'Malaria.'], [
  [['Do trùng sốt rét gây ra.', 'Caused by the malaria parasite.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Lây qua muỗi Anopheles.', 'Spread by Anopheles.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Lây qua ăn rau sống.', 'Spread by raw vegetables.'], false, 'H', ['Đó là kiết lị.', 'That is dysentery.']],
  [['Ngủ màn giúp phòng bệnh.', 'Bed nets help.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Bệnh kiết lị.', 'Dysentery.'], [
  [['Do trùng kiết lị gây ra.', 'Caused by Entamoeba.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Ăn chín, uống sôi giúp phòng bệnh.', 'Cooked food and boiled water help.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Lây qua muỗi đốt.', 'Spread by mosquitoes.'], false, 'H', ['Qua ăn uống.', 'Through food.']],
  [['Rửa tay trước khi ăn giúp phòng bệnh.', 'Washing hands helps.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Vai trò của nguyên sinh vật.', 'Roles of protists.'], [
  [['Tảo tạo oxygen.', 'Algae make oxygen.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Một số tảo dùng làm thạch, thực phẩm.', 'Some algae make jelly and food.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Mọi nguyên sinh vật đều gây bệnh.', 'All protists cause disease.'], false, 'B', ['Nhiều loài có lợi.', 'Many helpful.']],
  [['Nguyên sinh vật là thức ăn cho cá, tôm nhỏ.', 'They feed small fish and shrimp.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Các bước muỗi truyền sốt rét: hút máu người bệnh → đốt người lành → trùng vào máu → phá hồng cầu.', 'Steps: bite sick → bite healthy → parasite enters blood → destroys red cells.'], [
  [['Muỗi mang trùng sốt rét từ người bệnh.', 'Mosquito picks up the parasite.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Người bệnh bị sốt, rét run từng cơn.', 'Patients have bouts of fever and chills.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Diệt bọ gậy (ấu trùng muỗi) giúp giảm bệnh.', 'Killing larvae reduces malaria.'], true, 'V', ['Đúng.', 'Correct.']],
  [['Trùng sốt rét sống trong xương.', 'The parasite lives in bones.'], false, 'B', ['Trong hồng cầu.', 'In red cells.']]])
],
sa: [
 SA('B', 'set', '123', ['Nguyên sinh vật: (1) trùng roi; (2) trùng giày; (3) tảo lục; (4) vi khuẩn lao. Ghi số tăng dần.', 'Protists: (1) euglena (2) paramecium (3) green alga (4) TB bacterium. Increasing order.'], ['<b>123</b>.', '<b>123</b>.']),
 SA('H', 'num', '2', ['Bệnh: (1) sốt rét; (2) kiết lị. Bệnh số mấy lây qua ăn uống?', '(1) malaria (2) dysentery. Which spreads by food?'], ['<b>2</b>.', '<b>2</b>.']),
 SA('H', 'num', '1', ['Bệnh: (1) sốt rét; (2) kiết lị. Bệnh số mấy truyền qua muỗi?', 'Which spreads by mosquitoes?'], ['<b>1</b>.', '<b>1</b>.']),
 SA('B', 'num', '3', ['Hình (1) 🐟 (2) 🍄 (3) 🦟 (4) 🌳: số mấy truyền bệnh sốt rét?', 'Which carries malaria?'], ['Muỗi: <b>3</b>.', '<b>3</b>.'], { k: 'icons4', e: ['🐟', '🍄', '🦟', '🌳'] }),
 SA('V', 'num', '400', ['Quan sát trùng giày với thị kính 10x, vật kính 40x. Độ phóng đại?', 'Paramecium at 10x eyepiece, 40x objective?'], ['<b>400</b>.', '<b>400</b>.']),
 SA('V', 'set', '13', ['Phòng sốt rét: (1) ngủ màn; (2) uống nước lã; (3) diệt bọ gậy; (4) để nước đọng. Ghi số tăng dần.', 'Malaria prevention: (1) nets (2) raw water (3) kill larvae (4) standing water. Increasing order.'], ['<b>13</b>.', '<b>13</b>.'])
]};

BANKS.B32 = {
mc: [
 MC('B', ['Nấm không quang hợp được vì', 'Fungi cannot photosynthesise because they'], [['không có lục lạp.', 'lack chloroplasts.'], ['không có nhân.', 'lack a nucleus.'], ['không có tế bào.', 'are not cells.'], ['sống trong đất.', 'live in soil.']], ['Sống dị dưỡng.', 'Heterotrophs.']),
 MC('B', ['Nấm men là nấm', 'Yeast is'], [['đơn bào.', 'single-celled.'], ['đa bào dạng mũ.', 'a multicellular mushroom.'], ['nhân sơ.', 'prokaryotic.'], ['không có tế bào.', 'non-cellular.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Nấm sinh sản chủ yếu bằng', 'Fungi reproduce mainly by'], [['bào tử.', 'spores.'], ['hạt.', 'seeds.'], ['hoa.', 'flowers.'], ['trứng.', 'eggs.']], ['Bào tử ở phiến nấm, túi bào tử.', 'Spores in gills or sacs.']),
 MC('B', ['Bệnh nào do nấm gây ra?', 'Which disease is caused by fungi?'], [['Hắc lào.', 'Ringworm.'], ['Cúm.', 'Flu.'], ['Lao.', 'TB.'], ['Sốt rét.', 'Malaria.']], ['Nấm da.', 'Skin fungus.']),
 MC('H', ['Bào tử của nấm mũ nằm ở', 'Mushroom spores are on the'], [['phiến nấm dưới mũ nấm.', 'gills under the cap.'], ['cuống nấm.', 'stalk.'], ['sợi nấm trong đất.', 'hyphae in soil.'], ['vòng nấm.', 'ring.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Nấm Penicillium được dùng để', 'Penicillium is used to'], [['sản xuất kháng sinh penicillin.', 'make penicillin.'], ['làm sữa chua.', 'make yogurt.'], ['gây bệnh sốt rét.', 'cause malaria.'], ['quang hợp.', 'photosynthesise.']], ['Thuốc kháng sinh.', 'Antibiotic.']),
 MC('H', ['Mốc xanh trên vỏ cam, bánh mì là', 'Blue-green mould on oranges or bread is a'], [['nấm.', 'fungus.'], ['vi khuẩn.', 'bacterium.'], ['tảo.', 'alga.'], ['virus.', 'virus.']], ['Nấm mốc.', 'Mould.']),
 MC('H', ['Nấm nào sau đây ăn được?', 'Which fungus is edible?'], [['Nấm rơm.', 'Straw mushroom.'], ['Nấm độc đỏ.', 'Fly agaric.'], ['Nấm tán bay trắng.', 'Destroying angel.'], ['Mốc đen bánh mì.', 'Bread mould.']], ['Nấm trồng phổ biến.', 'Commonly farmed.']),
 MC('V', ['Đi chơi gặp cây nấm có màu sặc sỡ mọc hoang, em nên', 'You find a brightly coloured wild mushroom. You should'], [['không hái ăn vì có thể là nấm độc.', 'not eat it – it may be poisonous.'], ['hái về nấu canh.', 'cook it for soup.'], ['nếm thử một ít.', 'taste a little.'], ['cho em nhỏ chơi.', 'give it to a child.']], ['Phòng ngộ độc nấm.', 'Avoid poisoning.']),
 MC('V', ['Để phòng bệnh nấm da, em nên', 'To prevent skin fungus you should'], [['giữ cơ thể khô ráo, không dùng chung khăn, quần áo.', 'keep skin dry and not share towels or clothes.'], ['mặc quần áo ẩm cả ngày.', 'wear damp clothes all day.'], ['dùng chung khăn với bạn.', 'share towels.'], ['không tắm rửa.', 'skip washing.']], ['Nấm phát triển nơi ẩm.', 'Fungi like damp.']),
 MC('V', ['Bánh mì xốp, nở là nhờ', 'Bread rises thanks to'], [['nấm men lên men tạo khí.', 'yeast fermentation producing gas.'], ['vi khuẩn lao.', 'TB bacteria.'], ['virus.', 'viruses.'], ['tảo đỏ.', 'red algae.']], ['Ứng dụng nấm men.', 'Yeast use.']),
 MC('H', ['Trong hình, số (2) chỉ bộ phận nào của nấm mũ?', 'In the picture, (2) is the mushroom\''], [['Phiến nấm.', 'gills.'], ['Mũ nấm.', 'cap.'], ['Cuống nấm.', 'stalk.'], ['Sợi nấm.', 'hyphae.']], ['Dưới mũ, mang bào tử.', 'Under cap, bears spores.'], { k: 'nam_mu' })
],
tf: [
 TF(['Cấu tạo nấm rơm: mũ, phiến, cuống, sợi nấm.', 'Straw mushroom: cap, gills, stalk, hyphae.'], [
  [['Phiến nấm mang bào tử.', 'Gills bear spores.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Sợi nấm hút chất dinh dưỡng.', 'Hyphae absorb nutrients.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Nấm rơm có lục lạp.', 'It has chloroplasts.'], false, 'B', ['Không.', 'No.']],
  [['Nấm rơm là cơ thể đa bào.', 'It is multicellular.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Vai trò của nấm.', 'Roles of fungi.'], [
  [['Nấm hương, nấm rơm làm thực phẩm.', 'Shiitake and straw mushrooms are food.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Nấm men dùng làm bánh mì.', 'Yeast makes bread.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Mọi loại nấm đều ăn được.', 'All fungi are edible.'], false, 'B', ['Có nấm độc.', 'Some are poisonous.']],
  [['Nấm phân huỷ xác sinh vật.', 'Fungi decompose dead matter.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Quan sát mốc trên bánh mì để ẩm vài ngày.', 'Mould on bread kept damp for days.'], [
  [['Mốc là nấm đa bào dạng sợi.', 'Mould is filamentous and multicellular.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Đầu sợi mốc có túi bào tử.', 'Spore sacs on hyphae tips.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Bánh mì mốc vẫn ăn được nếu cắt bỏ chỗ mốc.', 'Mouldy bread is safe after cutting.'], false, 'V', ['Nên bỏ.', 'Discard it.']],
  [['Bánh mì để khô ráo, lạnh lâu mốc hơn.', 'Dry, cold bread moulds more slowly.'], true, 'V', ['Đúng.', 'Correct.']]]),
 TF(['Nấm gây hại.', 'Harmful fungi.'], [
  [['Nấm gây bệnh hắc lào, lang ben.', 'Fungi cause ringworm.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Nấm làm hỏng thực phẩm, đồ dùng.', 'Fungi spoil food and items.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Một số nấm gây bệnh cho cây trồng.', 'Some infect crops.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Nấm độc chỉ nguy hiểm khi ăn sống, nấu chín thì an toàn.', 'Cooking makes poisonous fungi safe.'], false, 'V', ['Vẫn độc.', 'Still toxic.']]]),
 TF(['So sánh nấm men và nấm rơm.', 'Compare yeast and straw mushroom.'], [
  [['Nấm men đơn bào.', 'Yeast is single-celled.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Nấm rơm đa bào.', 'Straw mushroom is multicellular.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Cả hai đều là sinh vật nhân thực.', 'Both are eukaryotes.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Cả hai thuộc giới Thực vật.', 'Both are plants.'], false, 'H', ['Giới Nấm.', 'Fungi.']]])
],
sa: [
 SA('B', 'num', '4', ['Nấm mũ trong hình gồm mấy bộ phận được đánh số?', 'How many numbered parts?'], ['<b>4</b>.', '<b>4</b>.'], { k: 'nam_mu' }),
 SA('H', 'num', '4', ['Trong hình, số mấy là sợi nấm?', 'Which number is the hyphae?'], ['<b>4</b>.', '<b>4</b>.'], { k: 'nam_mu' }),
 SA('H', 'set', '124', ['Nấm ăn được: (1) nấm rơm; (2) nấm hương; (3) nấm độc đỏ; (4) mộc nhĩ. Ghi số tăng dần.', 'Edible: (1) straw (2) shiitake (3) fly agaric (4) wood ear. Increasing order.'], ['<b>124</b>.', '<b>124</b>.']),
 SA('B', 'num', '1', ['Nấm men là: (1) đơn bào; (2) đa bào. Ghi số.', 'Yeast is (1) single-celled (2) multicellular.'], ['<b>1</b>.', '<b>1</b>.']),
 SA('V', 'num', '3', ['Bệnh: (1) cúm; (2) lao; (3) hắc lào. Số mấy do nấm?', '(1) flu (2) TB (3) ringworm. Which is fungal?'], ['<b>3</b>.', '<b>3</b>.']),
 SA('V', 'num', '2', ['Hình (1) 🌳 (2) 🍄 (3) 🐄 (4) 🌾: số mấy thuộc giới Nấm?', 'Which is a fungus?'], ['<b>2</b>.', '<b>2</b>.'], { k: 'icons4', e: ['🌳', '🍄', '🐄', '🌾'] })
]};

BANKS.B34 = {
mc: [
 MC('B', ['Thực vật được chia thành các nhóm', 'Plants are grouped into'], [['Rêu, Dương xỉ, Hạt trần, Hạt kín.', 'mosses, ferns, gymnosperms, angiosperms.'], ['Tảo, Nấm, Rêu, Hạt kín.', 'algae, fungi, mosses, angiosperms.'], ['Vi khuẩn, Rêu, Hạt trần.', 'bacteria, mosses, gymnosperms.'], ['Cỏ, cây bụi, cây gỗ.', 'grasses, shrubs, trees.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Nhóm thực vật không có mạch dẫn là', 'The plant group without vessels is'], [['Rêu.', 'mosses.'], ['Dương xỉ.', 'ferns.'], ['Hạt trần.', 'gymnosperms.'], ['Hạt kín.', 'angiosperms.']], ['Sống nơi ẩm.', 'Live in damp places.']),
 MC('B', ['Cây thông thuộc nhóm', 'A pine tree is a'], [['Hạt trần.', 'gymnosperm.'], ['Hạt kín.', 'angiosperm.'], ['Rêu.', 'moss.'], ['Dương xỉ.', 'fern.']], ['Có nón, không có hoa.', 'Cones, no flowers.']),
 MC('B', ['Nhóm thực vật có hoa và quả là', 'Plants with flowers and fruits are'], [['Hạt kín.', 'angiosperms.'], ['Hạt trần.', 'gymnosperms.'], ['Dương xỉ.', 'ferns.'], ['Rêu.', 'mosses.']], ['Hạt nằm trong quả.', 'Seeds in fruits.']),
 MC('H', ['Dương xỉ sinh sản bằng', 'Ferns reproduce by'], [['bào tử.', 'spores.'], ['hạt.', 'seeds.'], ['hoa.', 'flowers.'], ['quả.', 'fruits.']], ['Túi bào tử dưới lá.', 'Spore sacs under fronds.']),
 MC('H', ['Ở Việt Nam, nhóm thực vật có nhiều loài nhất là', 'In Viet Nam the group with most species is'], [['Hạt kín.', 'angiosperms.'], ['Hạt trần.', 'gymnosperms.'], ['Rêu.', 'mosses.'], ['Dương xỉ.', 'ferns.']], ['Khoảng 10 300 loài.', 'About 10 300.']),
 MC('H', ['Thực vật góp phần chống xói mòn đất nhờ', 'Plants prevent soil erosion because'], [['rễ giữ đất, tán lá cản bớt nước mưa.', 'roots hold soil and leaves break rainfall.'], ['thải khí CO₂.', 'they release CO₂.'], ['có màu xanh.', 'they are green.'], ['sinh sản bằng hạt.', 'they reproduce by seeds.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Đặc điểm chung của thực vật là', 'All plants'], [['đa bào, nhân thực, có lục lạp, quang hợp.', 'are multicellular eukaryotes with chloroplasts that photosynthesise.'], ['đơn bào, nhân sơ.', 'are single-celled prokaryotes.'], ['di chuyển nhanh.', 'move fast.'], ['không có tế bào.', 'have no cells.']], ['Theo SGK.', 'Textbook.']),
 MC('V', ['Vì sao rêu thường sống ở nơi ẩm ướt?', 'Why do mosses live in damp places?'], [['Chưa có mạch dẫn, rễ giả hút nước kém.', 'No vessels; rhizoids absorb little water.'], ['Vì rêu thích bóng tối.', 'They like darkness.'], ['Vì rêu có hoa.', 'They have flowers.'], ['Vì rêu là động vật.', 'They are animals.']], ['Theo SGK.', 'Textbook.']),
 MC('V', ['Nhà trường trồng nhiều cây xanh trong sân để', 'Schools plant trees in the yard to'], [['tạo bóng mát, điều hoà không khí, giảm bụi.', 'give shade, cool the air and reduce dust.'], ['làm sân bẩn hơn.', 'make it dirtier.'], ['tăng tiếng ồn.', 'increase noise.'], ['giảm oxygen.', 'reduce oxygen.']], ['Vai trò của thực vật.', 'Roles of plants.']),
 MC('V', ['Cây có mạch dẫn, có hạt nhưng không có hoa thuộc nhóm', 'A plant with vessels and seeds but no flowers is a'], [['Hạt trần.', 'gymnosperm.'], ['Hạt kín.', 'angiosperm.'], ['Rêu.', 'moss.'], ['Dương xỉ.', 'fern.']], ['Dùng khoá lưỡng phân.', 'Use the key.']),
 MC('H', ['Trong hình (1) 🌲 (2) 🌺 (3) 🌿 (4) 🍄, số mấy là cây Hạt kín?', 'Which is an angiosperm? (1) pine (2) hibiscus (3) fern (4) mushroom'], [['Số (2).', 'Number (2).'], ['Số (1).', 'Number (1).'], ['Số (3).', 'Number (3).'], ['Số (4).', 'Number (4).']], ['Có hoa.', 'Has flowers.'], { k: 'icons4', e: ['🌲', '🌺', '🌿', '🍄'] })
],
tf: [
 TF(['Số loài thực vật ở Việt Nam (SGK): Rêu 481; Dương xỉ 691; Hạt trần 69; Hạt kín 10 300.', 'Species in Viet Nam: mosses 481; ferns 691; gymnosperms 69; angiosperms 10 300.'], [
  [['Hạt kín có nhiều loài nhất.', 'Angiosperms have the most.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Hạt trần có ít loài nhất.', 'Gymnosperms have the fewest.'], true, 'B', ['69.', '69.']],
  [['Dương xỉ ít loài hơn Rêu.', 'Ferns have fewer than mosses.'], false, 'H', ['691 > 481.', '691 > 481.']],
  [['Tổng số loài của 4 nhóm lớn hơn 11 000.', 'The total exceeds 11 000.'], true, 'V', ['11 541.', '11 541.']]]),
 TF(['Đặc điểm các nhóm thực vật.', 'Features of plant groups.'], [
  [['Rêu chưa có mạch dẫn.', 'Mosses lack vessels.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Dương xỉ có hạt.', 'Ferns have seeds.'], false, 'B', ['Bào tử.', 'Spores.']],
  [['Hạt trần có hạt nằm lộ trên lá noãn.', 'Gymnosperm seeds are exposed.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Hạt kín có hạt nằm trong quả.', 'Angiosperm seeds are inside fruits.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Vai trò của thực vật.', 'Roles of plants.'], [
  [['Cung cấp oxygen.', 'Provide oxygen.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Cung cấp lương thực, gỗ, thuốc.', 'Give food, timber, medicine.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Làm tăng lũ lụt, xói mòn.', 'Increase floods and erosion.'], false, 'H', ['Làm giảm.', 'Reduce them.']],
  [['Là nơi ở, thức ăn của động vật.', 'Shelter and food for animals.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Bạn Minh xếp: cây rêu – Rêu; cây lúa – Hạt kín; cây vạn tuế – Hạt trần; cây bèo ong – Hạt kín.', 'Minh sorts: moss – mosses; rice – angiosperm; cycad – gymnosperm; water fern – angiosperm.'], [
  [['Cây lúa xếp đúng.', 'Rice correct.'], true, 'B', ['Có hoa.', 'Flowers.']],
  [['Cây vạn tuế xếp đúng.', 'Cycad correct.'], true, 'H', ['Hạt trần.', 'Gymnosperm.']],
  [['Cây bèo ong (dương xỉ nước) xếp đúng.', 'Water fern correct.'], false, 'V', ['Thuộc Dương xỉ.', 'It is a fern.']],
  [['Cây rêu xếp đúng.', 'Moss correct.'], true, 'B', ['Đúng.', 'Correct.']]]),
 TF(['Khoá lưỡng phân thực vật: Có mạch dẫn? → Có hạt? → Có hoa?', 'Plant key: vessels? → seeds? → flowers?'], [
  [['Không mạch dẫn → Rêu.', 'No vessels → moss.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Có mạch dẫn, không hạt → Dương xỉ.', 'Vessels, no seeds → fern.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Có hạt, có hoa → Hạt trần.', 'Seeds and flowers → gymnosperm.'], false, 'H', ['Hạt kín.', 'Angiosperm.']],
  [['Khoá cần 3 câu hỏi để phân biệt 4 nhóm.', 'The key needs 3 questions for 4 groups.'], true, 'V', ['4 − 1 = 3.', '4 − 1 = 3.']]])
],
sa: [
 SA('B', 'num', '4', ['Thực vật được chia thành mấy nhóm chính?', 'How many main plant groups?'], ['<b>4</b>.', '<b>4</b>.']),
 SA('H', 'num', '69', ['Theo SGK, ở Việt Nam có khoảng bao nhiêu loài Hạt trần?', 'About how many gymnosperm species in Viet Nam?'], ['<b>69</b>.', '<b>69</b>.']),
 SA('H', 'num', '210', ['Dương xỉ (691 loài) nhiều hơn Rêu (481 loài) bao nhiêu loài?', 'Ferns 691, mosses 481. Difference?'], ['691 − 481 = <b>210</b>.', '<b>210</b>.']),
 SA('B', 'num', '2', ['Hình (1) 🌲 (2) 🌺 (3) 🌿 (4) 🍄: số mấy có hoa?', 'Which has flowers?'], ['<b>2</b>.', '<b>2</b>.'], { k: 'icons4', e: ['🌲', '🌺', '🌿', '🍄'] }),
 SA('V', 'num', '1', ['Hình (1) 🌲 (2) 🌺 (3) 🌿 (4) 🍄: số mấy thuộc Hạt trần?', 'Which is a gymnosperm?'], ['<b>1</b>.', '<b>1</b>.'], { k: 'icons4', e: ['🌲', '🌺', '🌿', '🍄'] }),
 SA('V', 'set', '34', ['Có hạt: (1) rêu; (2) dương xỉ; (3) thông; (4) cam. Ghi số tăng dần.', 'Seed plants: (1) moss (2) fern (3) pine (4) orange. Increasing order.'], ['<b>34</b>.', '<b>34</b>.'])
]};

BANKS.B36 = {
mc: [
 MC('B', ['Động vật được chia thành 2 nhóm lớn là', 'Animals are divided into'], [['không xương sống và có xương sống.', 'invertebrates and vertebrates.'], ['trên cạn và dưới nước.', 'land and water animals.'], ['ăn thịt và ăn cỏ.', 'carnivores and herbivores.'], ['lớn và nhỏ.', 'big and small.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Con vật nào thuộc nhóm không xương sống?', 'Which is an invertebrate?'], [['Giun đất.', 'Earthworm.'], ['Cá chép.', 'Carp.'], ['Ếch.', 'Frog.'], ['Chim sẻ.', 'Sparrow.']], ['Không có xương sống.', 'No backbone.']),
 MC('B', ['Ếch thuộc lớp', 'A frog is'], [['Lưỡng cư.', 'an amphibian.'], ['Bò sát.', 'a reptile.'], ['Cá.', 'a fish.'], ['Thú.', 'a mammal.']], ['Da trần, ẩm.', 'Moist bare skin.']),
 MC('B', ['Động vật nuôi con bằng sữa thuộc lớp', 'Animals that feed young on milk are'], [['Thú.', 'mammals.'], ['Chim.', 'birds.'], ['Bò sát.', 'reptiles.'], ['Lưỡng cư.', 'amphibians.']], ['Có lông mao.', 'Have fur.']),
 MC('H', ['Đặc điểm chỉ có ở lớp Chim là', 'A feature found only in birds:'], [['có lông vũ.', 'feathers.'], ['có xương sống.', 'a backbone.'], ['đẻ trứng.', 'laying eggs.'], ['thở bằng phổi.', 'lungs.']], ['Lông vũ.', 'Feathers.']),
 MC('H', ['Cua, tôm, bướm, nhện thuộc nhóm', 'Crabs, shrimps, butterflies and spiders are'], [['chân khớp.', 'arthropods.'], ['thân mềm.', 'molluscs.'], ['ruột khoang.', 'cnidarians.'], ['giun.', 'worms.']], ['Chân có khớp.', 'Jointed legs.']),
 MC('H', ['Ốc sên, mực, trai thuộc nhóm', 'Snails, squid and mussels are'], [['thân mềm.', 'molluscs.'], ['chân khớp.', 'arthropods.'], ['cá.', 'fish.'], ['ruột khoang.', 'cnidarians.']], ['Cơ thể mềm.', 'Soft body.']),
 MC('H', ['Thằn lằn, rắn, rùa thuộc lớp', 'Lizards, snakes and turtles are'], [['Bò sát.', 'reptiles.'], ['Lưỡng cư.', 'amphibians.'], ['Thú.', 'mammals.'], ['Cá.', 'fish.']], ['Da khô có vảy sừng.', 'Dry scaly skin.']),
 MC('V', ['Cá voi sống dưới nước nhưng thuộc lớp Thú vì', 'Whales live in water but are mammals because they'], [['đẻ con, nuôi con bằng sữa, thở bằng phổi.', 'give birth, feed milk and breathe with lungs.'], ['có vây.', 'have fins.'], ['bơi giỏi.', 'swim well.'], ['sống ở biển.', 'live in the sea.']], ['Đặc điểm lớp Thú.', 'Mammal features.']),
 MC('V', ['Để phòng bệnh sốt xuất huyết, cần diệt', 'To prevent dengue we should eliminate'], [['muỗi và lăng quăng (bọ gậy).', 'mosquitoes and their larvae.'], ['ong.', 'bees.'], ['giun đất.', 'earthworms.'], ['bướm.', 'butterflies.']], ['Muỗi truyền bệnh.', 'Mosquito vector.']),
 MC('V', ['Ong mật có ích cho cây ăn quả vì', 'Honeybees help fruit trees by'], [['giúp thụ phấn cho hoa.', 'pollinating flowers.'], ['ăn lá cây.', 'eating leaves.'], ['đục thân cây.', 'boring stems.'], ['hút nhựa cây.', 'sucking sap.']], ['Vai trò của động vật.', 'Animal role.']),
 MC('H', ['Trong hình (1) 🐟 (2) 🐸 (3) 🦎 (4) 🐦, số mấy thuộc lớp Bò sát?', 'Which is a reptile?'], [['Số (3).', 'Number (3).'], ['Số (1).', 'Number (1).'], ['Số (2).', 'Number (2).'], ['Số (4).', 'Number (4).']], ['Thằn lằn.', 'Lizard.'], { k: 'icons4', e: ['🐟', '🐸', '🦎', '🐦'] })
],
tf: [
 TF(['Các lớp động vật có xương sống: Cá, Lưỡng cư, Bò sát, Chim, Thú.', 'Vertebrate classes: fish, amphibians, reptiles, birds, mammals.'], [
  [['Cá thở bằng mang.', 'Fish breathe with gills.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Chim có lông vũ.', 'Birds have feathers.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Lưỡng cư có da khô, vảy sừng.', 'Amphibians have dry scaly skin.'], false, 'H', ['Da trần, ẩm.', 'Moist skin.']],
  [['Thú có lông mao, nuôi con bằng sữa.', 'Mammals have fur and feed milk.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Động vật không xương sống.', 'Invertebrates.'], [
  [['Sứa thuộc ruột khoang.', 'Jellyfish are cnidarians.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Giun đất thuộc nhóm giun.', 'Earthworms are worms.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Cua thuộc thân mềm.', 'Crabs are molluscs.'], false, 'H', ['Chân khớp.', 'Arthropods.']],
  [['Ốc sên thuộc thân mềm.', 'Snails are molluscs.'], true, 'B', ['Đúng.', 'Correct.']]]),
 TF(['Vai trò của động vật.', 'Roles of animals.'], [
  [['Cung cấp thịt, trứng, sữa.', 'Meat, eggs, milk.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Trâu, bò cung cấp sức kéo.', 'Buffalo give draught power.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Mọi động vật đều có lợi.', 'All animals are helpful.'], false, 'H', ['Có loài gây hại.', 'Some are harmful.']],
  [['Chuột phá hoại mùa màng và truyền bệnh.', 'Rats damage crops and spread disease.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Khoá lưỡng phân: Có lông vũ? → Chim; Có lông mao? → Thú; còn lại xét da và nơi sống.', 'Key: feathers → bird; fur → mammal; else skin and habitat.'], [
  [['Chim bồ câu xác định ngay ở bước 1.', 'A pigeon is identified at step 1.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Con mèo có lông mao → Thú.', 'A cat has fur → mammal.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Con ếch có lông mao.', 'A frog has fur.'], false, 'B', ['Da trần.', 'Bare skin.']],
  [['Con rắn: da khô, vảy sừng → Bò sát.', 'Snake: dry scales → reptile.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Bảo vệ động vật quý hiếm như sao la, voọc, hổ.', 'Protect rare animals such as saola, langurs and tigers.'], [
  [['Không săn bắt, buôn bán động vật hoang dã.', 'No hunting or trading wildlife.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Bảo vệ rừng – môi trường sống của chúng.', 'Protect forests – their habitat.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Nuôi hổ làm thú cưng ở nhà.', 'Keep tigers as pets.'], false, 'H', ['Vi phạm, nguy hiểm.', 'Illegal, dangerous.']],
  [['Tuyên truyền cho người thân về bảo vệ động vật.', 'Tell family about protection.'], true, 'V', ['Đúng.', 'Correct.']]])
],
sa: [
 SA('B', 'set', '1345', ['Trong các nhóm sau, nhóm nào thuộc động vật có xương sống: (1) Cá; (2) Chân khớp; (3) Lưỡng cư; (4) Bò sát; (5) Chim; (6) Thân mềm? Ghi các ý đúng theo thứ tự tăng dần.', 'Which groups are vertebrates: (1) fish; (2) arthropods; (3) amphibians; (4) reptiles; (5) birds; (6) molluscs? Increasing order.'], ['Có xương sống: Cá, Lưỡng cư, Bò sát, Chim (và Thú) ⇒ <b>1345</b>. Chân khớp, thân mềm không có xương sống.', '<b>1345</b>.']),
 SA('H', 'set', '124', ['Không xương sống: (1) giun đất; (2) ốc sên; (3) cá chép; (4) cua. Ghi số tăng dần.', 'Invertebrates: (1) earthworm (2) snail (3) carp (4) crab. Increasing order.'], ['<b>124</b>.', '<b>124</b>.']),
 SA('H', 'num', '3', ['Hình (1) 🐟 (2) 🐸 (3) 🦎 (4) 🐦: số mấy thuộc Bò sát?', 'Which is a reptile?'], ['<b>3</b>.', '<b>3</b>.'], { k: 'icons4', e: ['🐟', '🐸', '🦎', '🐦'] }),
 SA('B', 'num', '2', ['Hình (1) 🐟 (2) 🐸 (3) 🦎 (4) 🐦: số mấy thuộc Lưỡng cư?', 'Which is an amphibian?'], ['<b>2</b>.', '<b>2</b>.'], { k: 'icons4', e: ['🐟', '🐸', '🦎', '🐦'] }),
 SA('V', 'num', '8', ['Nhện có bao nhiêu chân?', 'How many legs does a spider have?'], ['<b>8</b>.', '<b>8</b>.']),
 SA('V', 'num', '6', ['Côn trùng (bướm, ong) có bao nhiêu chân?', 'How many legs do insects have?'], ['<b>6</b>.', '<b>6</b>.'])
]};

BANKS.B38 = {
mc: [
 MC('B', ['Đa dạng sinh học là', 'Biodiversity is'], [['sự phong phú về số loài và môi trường sống.', 'the variety of species and habitats.'], ['số con của một loài.', 'the number of one species.'], ['số cây trong vườn.', 'trees in a garden.'], ['số vật nuôi trong nhà.', 'pets at home.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Môi trường có đa dạng sinh học cao nhất là', 'The habitat with the highest biodiversity is'], [['rừng mưa nhiệt đới.', 'tropical rainforest.'], ['hoang mạc.', 'desert.'], ['vùng băng giá.', 'polar ice.'], ['bãi cát.', 'sand flats.']], ['Nóng ẩm, nhiều nước.', 'Hot, wet.']),
 MC('B', ['Hành động bảo vệ đa dạng sinh học là', 'Which action protects biodiversity?'], [['Trồng cây gây rừng.', 'Planting forests.'], ['Săn bắt động vật hoang dã.', 'Hunting wildlife.'], ['Chặt phá rừng.', 'Logging forests.'], ['Đốt rừng làm rẫy.', 'Burning forests.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Dụng cụ dùng để quan sát chim ở xa là', 'To watch distant birds use'], [['ống nhòm.', 'binoculars.'], ['kính lúp.', 'a hand lens.'], ['kính hiển vi.', 'a microscope.'], ['lam kính.', 'a slide.']], ['Phóng to vật ở xa.', 'Magnifies distant objects.']),
 MC('H', ['Hoang mạc có ít loài sinh vật vì', 'Deserts have few species because'], [['khô hạn, ít nước, nhiệt độ chênh lệch lớn.', 'they are dry with extreme temperatures.'], ['quá nhiều nước.', 'too much water.'], ['nhiều cây cối.', 'many trees.'], ['đất màu mỡ.', 'fertile soil.']], ['Điều kiện khắc nghiệt.', 'Harsh conditions.']),
 MC('H', ['Khi tìm hiểu sinh vật ngoài thiên nhiên, em không nên', 'On a field trip you should not'], [['hái hoa, bắt động vật bừa bãi.', 'pick flowers or catch animals carelessly.'], ['ghi chép, chụp ảnh.', 'take notes and photos.'], ['đi theo nhóm.', 'stay in groups.'], ['đeo găng tay.', 'wear gloves.']], ['Bảo vệ sinh vật.', 'Protect organisms.']),
 MC('H', ['Vai trò của đa dạng sinh học là', 'Biodiversity'], [['bảo vệ môi trường, cung cấp nguồn sống cho con người.', 'protects the environment and supports people.'], ['gây ô nhiễm.', 'causes pollution.'], ['không có vai trò.', 'has no role.'], ['làm giảm oxygen.', 'reduces oxygen.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Nguyên nhân chính làm suy giảm đa dạng sinh học là', 'A main cause of biodiversity loss is'], [['phá rừng, săn bắt, ô nhiễm môi trường.', 'deforestation, hunting and pollution.'], ['trồng cây xanh.', 'planting trees.'], ['lập khu bảo tồn.', 'creating reserves.'], ['tuyên truyền.', 'education.']], ['Hoạt động con người.', 'Human activity.']),
 MC('V', ['Lạc đà sống được ở hoang mạc nhờ', 'Camels survive in deserts because they'], [['có thể dự trữ năng lượng, chịu khát lâu.', 'store energy and go long without water.'], ['bơi giỏi.', 'swim well.'], ['có mang.', 'have gills.'], ['ăn cá.', 'eat fish.']], ['Thích nghi với môi trường.', 'Adaptation.']),
 MC('V', ['Lớp em muốn góp phần bảo vệ đa dạng sinh học ở địa phương. Việc làm phù hợp là', 'Your class wants to help local biodiversity. A suitable action:'], [['trồng và chăm sóc cây xanh, không xả rác ra sông hồ.', 'plant and tend trees; don\'t litter rivers.'], ['bắt chim về nuôi.', 'catch wild birds.'], ['đốt rác ven rừng.', 'burn rubbish near forests.'], ['chặt cây làm củi.', 'cut trees for firewood.']], ['Hành động cụ thể.', 'Practical action.']),
 MC('V', ['Vườn quốc gia Bạch Mã (Huế) có vai trò', 'Bach Ma National Park (Hue)'], [['bảo tồn nhiều loài động, thực vật.', 'conserves many plant and animal species.'], ['khai thác gỗ.', 'is for logging.'], ['săn bắt thú.', 'is for hunting.'], ['xây nhà máy.', 'is for factories.']], ['Khu bảo tồn thiên nhiên.', 'Protected area.']),
 MC('H', ['Trong hình, dụng cụ số mấy dùng để ghi chép?', 'Which tool is for taking notes?'], [['Số (3).', 'Number (3).'], ['Số (1).', 'Number (1).'], ['Số (2).', 'Number (2).'], ['Số (4).', 'Number (4).']], ['Sổ ghi chép.', 'Notebook.'], { k: 'icons4', e: ['🔍', 'ONG', '📒', '📷'] })
],
tf: [
 TF(['So sánh rừng mưa nhiệt đới và hoang mạc.', 'Compare rainforest and desert.'], [
  [['Rừng mưa nhiệt đới có nhiều loài hơn hoang mạc.', 'Rainforests have more species.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Hoang mạc có nhiều nước.', 'Deserts have lots of water.'], false, 'B', ['Khô hạn.', 'Dry.']],
  [['Xương rồng thích nghi với hoang mạc.', 'Cacti are adapted to deserts.'], true, 'H', ['Lá biến thành gai.', 'Spines.']],
  [['Rừng mưa có nhiều tầng cây.', 'Rainforests have many layers.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Bảo vệ đa dạng sinh học.', 'Protecting biodiversity.'], [
  [['Xây dựng khu bảo tồn, vườn quốc gia.', 'Create reserves and parks.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Cấm săn bắt, buôn bán động vật hoang dã.', 'Ban hunting and wildlife trade.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Xả rác, hoá chất ra sông hồ.', 'Dump waste in rivers.'], false, 'B', ['Gây ô nhiễm.', 'Pollution.']],
  [['Tuyên truyền nâng cao ý thức.', 'Raise awareness.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Chuẩn bị tham quan tìm hiểu sinh vật ngoài thiên nhiên.', 'Preparing a field trip.'], [
  [['Mang kính lúp, ống nhòm, sổ ghi chép.', 'Bring lens, binoculars, notebook.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Mặc trang phục gọn gàng, đi giày.', 'Wear suitable clothes and shoes.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Đi một mình vào rừng sâu.', 'Go deep into the forest alone.'], false, 'H', ['Nguy hiểm.', 'Dangerous.']],
  [['Chụp ảnh thay vì hái, bắt sinh vật.', 'Photograph instead of collecting.'], true, 'V', ['Đúng.', 'Correct.']]]),
 TF(['Kết quả nhóm: ghi được 15 loài cây, 8 loài côn trùng, 5 loài chim trong vườn trường.', 'Group found 15 plants, 8 insects, 5 birds in the school garden.'], [
  [['Nhóm ghi được 28 loài.', 'They recorded 28 species.'], true, 'H', ['15 + 8 + 5 = 28.', '28.']],
  [['Thực vật là nhóm nhiều loài nhất trong kết quả.', 'Plants were the largest group.'], true, 'B', ['15.', '15.']],
  [['Dùng khoá lưỡng phân giúp phân loại các loài đã gặp.', 'A key helps classify them.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Vườn trường không có đa dạng sinh học.', 'The garden has no biodiversity.'], false, 'V', ['Có nhiều loài.', 'Many species.']]]),
 TF(['Nguyên nhân suy giảm đa dạng sinh học.', 'Causes of biodiversity loss.'], [
  [['Phá rừng.', 'Deforestation.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Ô nhiễm môi trường.', 'Pollution.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Trồng rừng ngập mặn.', 'Planting mangroves.'], false, 'H', ['Là bảo vệ.', 'That protects.']],
  [['Biến đổi khí hậu.', 'Climate change.'], true, 'H', ['Đúng.', 'Correct.']]])
],
sa: [
 SA('B', 'num', '3', ['Trong hình, số mấy là sổ ghi chép?', 'Which is the notebook?'], ['<b>3</b>.', '<b>3</b>.'], { k: 'icons4', e: ['🔍', 'ONG', '📒', '📷'] }),
 SA('H', 'num', '2', ['Trong hình, dụng cụ số mấy dùng để quan sát chim ở xa?', 'Which is for distant birds?'], ['Ống nhòm: <b>2</b>.', '<b>2</b>.'], { k: 'icons4', e: ['🔍', 'ONG', '📒', '📷'] }),
 SA('H', 'set', '13', ['Bảo vệ đa dạng sinh học: (1) trồng rừng; (2) săn bắt; (3) lập khu bảo tồn; (4) đốt rừng. Ghi số tăng dần.', 'Protects biodiversity: (1) plant forests (2) hunt (3) reserves (4) burn. Increasing order.'], ['<b>13</b>.', '<b>13</b>.']),
 SA('B', 'num', '1', ['(1) Rừng mưa nhiệt đới; (2) hoang mạc. Môi trường số mấy đa dạng sinh học cao hơn?', '(1) rainforest (2) desert. Which is more diverse?'], ['<b>1</b>.', '<b>1</b>.']),
 SA('V', 'num', '28', ['Nhóm ghi được 15 loài cây, 8 loài côn trùng, 5 loài chim. Tổng số loài?', '15 plants, 8 insects, 5 birds. Total?'], ['<b>28</b>.', '<b>28</b>.']),
 SA('V', 'set', '123', ['Khi quan sát một sinh vật ngoài thiên nhiên, em cần ghi lại những thông tin nào: (1) tên (hoặc đặc điểm nhận biết) của sinh vật; (2) nơi sống của sinh vật; (3) thời gian, địa điểm quan sát; (4) màu áo của bạn đi cùng? Ghi các ý đúng theo thứ tự tăng dần.', 'When observing an organism outdoors, what should you record: (1) its name or features; (2) its habitat; (3) time and place; (4) your friend\'s shirt colour? Increasing order.'], ['Cần ghi tên/đặc điểm (1), nơi sống (2), thời gian và địa điểm (3) ⇒ <b>123</b>.', '<b>123</b>.']),
]};

Object.assign(BANKS.B25, { od: [OD(['Sắp xếp bậc phân loại từ lớn đến nhỏ.', 'Order ranks.'], [['Giới', 'Kingdom'], ['Ngành', 'Phylum'], ['Lớp', 'Class'], ['Bộ', 'Order'], ['Họ', 'Family'], ['Chi', 'Genus'], ['Loài', 'Species']])], cl: [CL(['Xếp vào giới.', 'Sort into kingdoms.'], [['Khởi sinh', 'Monera'], ['Nấm', 'Fungi'], ['Động vật', 'Animals']], [[['Vi khuẩn', 'Bacteria'], 0], [['Nấm rơm', 'Straw mushroom'], 1], [['Nấm men', 'Yeast'], 1], [['Con cá', 'Fish'], 2]])] });
Object.assign(BANKS.B27, { od: [OD(['Các bước làm sữa chua.', 'Yogurt steps.'], [['Đun nóng sữa khoảng 45 °C', 'Warm milk ~45 °C'], ['Cho sữa chua cái, khuấy đều', 'Add starter, stir'], ['Rót vào hộp sạch', 'Pour into clean pots'], ['Ủ ấm 40 °C, 8 – 10 giờ', 'Incubate 40 °C 8–10 h'], ['Cho vào tủ lạnh', 'Refrigerate']])], cl: [CL(['Lợi hay hại?', 'Helpful or harmful?'], [['Có lợi', 'Helpful'], ['Có hại', 'Harmful']], [[['Làm sữa chua', 'Yogurt'], 0], [['Phân huỷ xác', 'Decomposing'], 0], [['Gây lao', 'TB'], 1], [['Làm hỏng thức ăn', 'Spoils food'], 1]])] });
Object.assign(BANKS.B29, { cl: [CL(['Do virus hay vi khuẩn?', 'Virus or bacteria?'], [['Virus', 'Virus'], ['Vi khuẩn', 'Bacteria']], [[['Cúm', 'Flu'], 0], [['Sởi', 'Measles'], 0], [['Lao', 'TB'], 1], [['Tả', 'Cholera'], 1]])], fl: [FL(['Virus chưa có cấu tạo ___.', 'Viruses are not made of ___.'], ['tế bào', 'cells'])] });
Object.assign(BANKS.B30, { mt: [MT(['Ghép sinh vật với đặc điểm.', 'Match organism to feature.'], [[['Trùng roi', 'Euglena'], ['Có roi, lục lạp', 'Flagellum, chloroplasts']], [['Trùng giày', 'Paramecium'], ['Lông bơi', 'Cilia']], [['Trùng biến hình', 'Amoeba'], ['Chân giả', 'Pseudopods']], [['Trùng sốt rét', 'Plasmodium'], ['Phá hồng cầu', 'Destroys red cells']]])], od: [OD(['Con đường lây bệnh sốt rét.', 'Malaria transmission.'], [['Muỗi hút máu người bệnh', 'Mosquito bites sick person'], ['Muỗi đốt người lành', 'Bites healthy person'], ['Trùng vào hồng cầu', 'Parasite enters red cells'], ['Người bị sốt rét', 'Person gets malaria']])] });
Object.assign(BANKS.B32, { mt: [MT(['Ghép bộ phận nấm mũ.', 'Match mushroom parts.'], [[['Mũ nấm', 'Cap'], ['Phần trên cùng', 'Top part']], [['Phiến nấm', 'Gills'], ['Mang bào tử', 'Bear spores']], [['Cuống nấm', 'Stalk'], ['Nâng đỡ mũ', 'Supports cap']], [['Sợi nấm', 'Hyphae'], ['Hút chất dinh dưỡng', 'Absorb nutrients']]])], cl: [CL(['Ăn được hay độc?', 'Edible or poisonous?'], [['Ăn được', 'Edible'], ['Độc', 'Poisonous']], [[['Nấm rơm', 'Straw'], 0], [['Nấm hương', 'Shiitake'], 0], [['Nấm độc đỏ', 'Fly agaric'], 1], [['Nấm tán bay trắng', 'Destroying angel'], 1]])] });
Object.assign(BANKS.B34, { mt: [MT(['Ghép nhóm thực vật với đặc điểm.', 'Match plant group to feature.'], [[['Rêu', 'Mosses'], ['Không mạch dẫn', 'No vessels']], [['Dương xỉ', 'Ferns'], ['Bào tử, có mạch dẫn', 'Spores, vessels']], [['Hạt trần', 'Gymnosperms'], ['Hạt lộ, không hoa', 'Naked seeds']], [['Hạt kín', 'Angiosperms'], ['Có hoa, quả', 'Flowers, fruits']]])], cl: [CL(['Xếp cây vào nhóm.', 'Sort plants.'], [['Hạt trần', 'Gymnosperm'], ['Hạt kín', 'Angiosperm']], [[['Thông', 'Pine'], 0], [['Vạn tuế', 'Cycad'], 0], [['Lúa', 'Rice'], 1], [['Cam', 'Orange'], 1]])] });
Object.assign(BANKS.B36, { mt: [MT(['Ghép lớp với đặc điểm.', 'Match class to feature.'], [[['Cá', 'Fish'], ['Mang, vây', 'Gills, fins']], [['Lưỡng cư', 'Amphibians'], ['Da trần, ẩm', 'Moist skin']], [['Bò sát', 'Reptiles'], ['Vảy sừng', 'Horny scales']], [['Chim', 'Birds'], ['Lông vũ', 'Feathers']], [['Thú', 'Mammals'], ['Lông mao, sữa', 'Fur, milk']]])], cl: [CL(['Có xương sống?', 'Backbone?'], [['Không xương sống', 'Invertebrate'], ['Có xương sống', 'Vertebrate']], [[['Giun đất', 'Earthworm'], 0], [['Cua', 'Crab'], 0], [['Ếch', 'Frog'], 1], [['Chim sẻ', 'Sparrow'], 1]])] });
Object.assign(BANKS.B38, { od: [OD(['Các bước tìm hiểu sinh vật ngoài thiên nhiên.', 'Field study steps.'], [['Chuẩn bị dụng cụ', 'Prepare tools'], ['Quan sát sinh vật', 'Observe'], ['Ghi chép, chụp ảnh', 'Record, photograph'], ['Phân loại bằng khoá lưỡng phân', 'Classify with a key'], ['Báo cáo kết quả', 'Report']])], mt: [MT(['Ghép dụng cụ với công dụng.', 'Match tool to use.'], [[['Kính lúp', 'Hand lens'], ['Xem chi tiết nhỏ', 'See small details']], [['Ống nhòm', 'Binoculars'], ['Xem chim ở xa', 'Distant birds']], [['Sổ ghi chép', 'Notebook'], ['Ghi đặc điểm', 'Record features']]])] });

OCHU[7] = {
  tuKhoa: 'SINHVẬT', goiY: 'Tên gọi chung của vi khuẩn, nấm, thực vật, động vật… (2 từ).',
  hang: [
    ['VIRUS', 'Dạng sống chưa có cấu tạo tế bào, gây bệnh cúm.'],
    ['VIKHUẨN', 'Sinh vật đơn bào, nhân sơ dùng làm sữa chua (2 từ).'],
    ['NẤMMEN', 'Nấm đơn bào dùng làm bánh mì (2 từ).'],
    ['HẠTKÍN', 'Nhóm thực vật có hoa, quả (2 từ).'],
    ['ĐỘNGVẬT', 'Giới sinh vật gồm cá, ếch, chim, thú (2 từ).'],
    ['KHOÁLƯỠNGPHÂN', 'Công cụ chia sinh vật thành 2 nhóm ở mỗi bước (3 từ).'],
    ['THÂNMỀM', 'Nhóm động vật gồm ốc, mực, trai (2 từ).']
  ]
};
