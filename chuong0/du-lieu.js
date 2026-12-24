/* =====================================================================
   CHƯƠNG MỞ ĐẦU – dữ liệu: danh sách bài, hình minh hoạ, ngân hàng câu hỏi song ngữ Việt – Anh
   Cách viết ngắn gọn (xem js/thu-vien.js): MC(mức, câu hỏi, [đáp án ĐÚNG, sai, sai, sai], lời giải)
   TF(câu dẫn, [[mệnh đề, true/false, mức, giải thích] × 4]) · SA(mức, 'num'|'set', đáp án, câu hỏi, lời giải)
   ===================================================================== */
themChuong({
  so: 0, thuMuc: 'chuong0',
  ten: L('Chương mở đầu. Mở đầu về Khoa học tự nhiên', 'Introduction. Getting started with Natural Science', 'Introduction. Getting started with Natural Science'),
  kiemTra: { name: L('Kiểm tra tổng hợp Chương mở đầu', 'Introduction chapter review test', 'Introduction chapter review test'), desc: L('Câu hỏi trộn từ Bài 1 – 4: KHTN, an toàn, kính lúp, kính hiển vi.', 'Questions mixed from Lessons 1 – 4: science, safety, magnifier, microscope.', 'Questions mixed from Lessons 1 – 4.') },
  bai: [
    { id: 'B1', icon: '🔭', name: L('Bài 1. Giới thiệu về Khoa học tự nhiên', 'Lesson 1. Introduction to Natural Science', 'Lesson 1. Introduction to Natural Science'), desc: L('KHTN là gì, các lĩnh vực, vật sống – vật không sống, ứng dụng.', 'What science is, its fields, living and non-living things, applications.', 'What science is, its fields, living and non-living things.'), lab: 'bai1.html' },
    { id: 'B2', icon: '🦺', name: L('Bài 2. An toàn trong phòng thực hành', 'Lesson 2. Safety in the laboratory', 'Lesson 2. Safety in the laboratory'), desc: L('Tìm lỗi mất an toàn, biển báo, xử lí tình huống.', 'Spot the hazards, warning signs, handling incidents.', 'Spot the hazards, warning signs, handling incidents.'), lab: 'bai2.html' },
    { id: 'B3', icon: '🔍', name: L('Bài 3. Sử dụng kính lúp', 'Lesson 3. Using a magnifying glass', 'Lesson 3. Using a magnifying glass'), desc: L('Kính lúp ảo: vân tay, gân lá, con kiến; cấu tạo, cách dùng, bảo quản.', 'Virtual magnifier: fingerprint, leaf veins, ant; parts, use, care.', 'Virtual magnifier: parts, use, care.'), lab: 'bai3.html' },
    { id: 'B4', icon: '🔬', name: L('Bài 4. Sử dụng kính hiển vi quang học', 'Lesson 4. Using a light microscope', 'Lesson 4. Using a light microscope'), desc: L('Cấu tạo, 5 bước sử dụng, kính hiển vi ảo, tính độ phóng đại.', 'Parts, 5 steps of use, virtual microscope, magnification.', 'Parts, 5 steps, virtual microscope.'), lab: 'bai4.html' }
  ]
});
/* Hình động: chỉnh ốc nhỏ – ảnh từ mờ đến rõ */
IMGK.anim_focus = () => svgOpen(420, 220) + `<rect width="420" height="220" fill="#111"/><defs><filter id="fz"><feGaussianBlur stdDeviation="8"><animate attributeName="stdDeviation" values="8;8;0;0" keyTimes="0;.2;.7;1" dur="6s" fill="freeze"/></feGaussianBlur></filter></defs>
  <circle cx="210" cy="110" r="100" fill="#fffef4"/><g filter="url(#fz)">${[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4].map(c => `<rect x="${118 + c * 38 + (r % 2) * 19}" y="${40 + r * 34}" width="38" height="34" fill="#f6f0d8" stroke="#a1887f" stroke-width="2"/><circle cx="${132 + c * 38 + (r % 2) * 19}" cy="${57 + r * 34}" r="5" fill="#8d6e63"/>`).join('')).join('')}</g>
  <text x="210" y="212" fill="#fff" font-size="15" text-anchor="middle">Vặn ốc nhỏ…<animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.6;.65;1" dur="6s" fill="freeze"/></text></svg>`;
/* Hình động: phân loại – vật sống lớn lên */
IMGK.anim_grow = () => svgOpen(420, 200) + `<rect width="420" height="200" fill="#f1f8e9"/><rect y="160" width="420" height="40" fill="#8d6e63"/>
  <g transform="translate(110 160)"><path d="M0 0 V-20" stroke="#2e7d32" stroke-width="5"><animate attributeName="d" values="M0 0 V-10;M0 0 V-110" dur="5s" fill="freeze"/></path><circle cx="0" cy="-20" r="10" fill="#66bb6a"><animate attributeName="cy" values="-10;-110" dur="5s" fill="freeze"/><animate attributeName="r" values="6;26" dur="5s" fill="freeze"/></circle></g>
  <text x="110" y="190" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">(1)</text><text x="300" y="150" font-size="60" text-anchor="middle">🪨</text><text x="300" y="190" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">(2)</text></svg>`;

BANKS.B1 = {
mc: [
 MC('B', ['Khoa học tự nhiên là ngành khoa học nghiên cứu về', 'Natural science studies'], [['các sự vật, hiện tượng của thế giới tự nhiên.', 'things and phenomena of the natural world.'], ['lịch sử các triều đại.', 'the history of dynasties.'], ['các tác phẩm văn học.', 'literary works.'], ['luật pháp của nhà nước.', 'state laws.']], ['KHTN tìm hiểu các sự vật, hiện tượng tự nhiên, tìm ra tính chất và quy luật của chúng.', 'Science investigates natural things and phenomena to find their properties and laws.']),
 MC('B', ['Lĩnh vực nào KHÔNG thuộc khoa học tự nhiên?', 'Which field is NOT a natural science?'], [['Lịch sử.', 'History.'], ['Vật lí.', 'Physics.'], ['Hoá học.', 'Chemistry.'], ['Sinh học.', 'Biology.']], ['Lịch sử thuộc khoa học xã hội.', 'History is a social science.']),
 MC('B', ['Hiện tượng "sắt để lâu ngoài không khí ẩm bị gỉ" thuộc lĩnh vực', '"Iron rusting in damp air" belongs to'], [['Hoá học.', 'Chemistry.'], ['Vật lí.', 'Physics.'], ['Sinh học.', 'Biology.'], ['Thiên văn học.', 'Astronomy.']], ['Gỉ sắt là chất mới tạo thành – sự biến đổi của chất thuộc Hoá học.', 'Rust is a new substance – changes of substances belong to chemistry.']),
 MC('B', ['Nghiên cứu chuyển động của Mặt Trăng quanh Trái Đất thuộc lĩnh vực', 'Studying the Moon\'s motion around the Earth belongs to'], [['Thiên văn học.', 'Astronomy.'], ['Hoá học.', 'Chemistry.'], ['Sinh học.', 'Biology.'], ['Khoa học Trái Đất.', 'Earth science.']], ['Thiên văn học nghiên cứu bầu trời và các thiên thể.', 'Astronomy studies the sky and celestial bodies.']),
 MC('B', ['Vật nào sau đây là vật sống?', 'Which is a living thing?'], [['Cây lúa.', 'A rice plant.'], ['Viên gạch.', 'A brick.'], ['Chiếc xe đạp.', 'A bicycle.'], ['Cái bàn gỗ.', 'A wooden table.']], ['Cây lúa có trao đổi chất, lớn lên, sinh sản.', 'A rice plant exchanges substances, grows and reproduces.']),
 MC('H', ['Đặc điểm nào giúp ta phân biệt vật sống với vật không sống?', 'Which feature distinguishes living from non-living things?'], [['Trao đổi chất, lớn lên, sinh sản.', 'Exchanging substances, growing, reproducing.'], ['Có màu sắc.', 'Having a colour.'], ['Có khối lượng.', 'Having mass.'], ['Chiếm chỗ trong không gian.', 'Taking up space.']], ['Màu sắc, khối lượng, chiếm chỗ đều có ở cả vật không sống.', 'Colour, mass and volume belong to non-living things too.']),
 MC('H', ['Hiện tượng nào thuộc lĩnh vực Vật lí?', 'Which phenomenon belongs to physics?'], [['Bóng đèn sáng khi có dòng điện chạy qua.', 'A bulb lights up when current flows.'], ['Nến cháy tạo thành khí carbon dioxide.', 'A candle burns forming carbon dioxide.'], ['Hạt đậu nảy mầm.', 'A bean germinates.'], ['Thức ăn bị ôi thiu.', 'Food goes off.']], ['Dòng điện, ánh sáng, chuyển động… là đối tượng của Vật lí.', 'Electricity, light, motion are physics topics.']),
 MC('H', ['Vì sao chiếc ô tô đang chạy không phải là vật sống?', 'Why is a moving car not alive?'], [['Vì nó không tự lớn lên và không sinh sản.', 'It does not grow or reproduce by itself.'], ['Vì nó chạy bằng bánh xe.', 'Because it has wheels.'], ['Vì nó có màu sơn.', 'Because it is painted.'], ['Vì nó chở người.', 'Because it carries people.']], ['Vật sống phải có đủ các đặc điểm: trao đổi chất, lớn lên, sinh sản, cảm ứng.', 'Living things show metabolism, growth, reproduction, response.']),
 MC('H', ['Hoạt động nào là nghiên cứu khoa học tự nhiên?', 'Which activity is natural-science research?'], [['Tìm hiểu vì sao có cầu vồng sau cơn mưa.', 'Finding out why rainbows appear after rain.'], ['Sáng tác một bài hát.', 'Composing a song.'], ['Vẽ tranh phong cảnh.', 'Painting a landscape.'], ['Học thuộc một bài thơ.', 'Memorising a poem.']], ['Cầu vồng là hiện tượng tự nhiên được KHTN (Vật lí) giải thích.', 'Rainbows are natural phenomena explained by physics.']),
 MC('V', ['Thành tựu nào của KHTN giúp phòng tránh bệnh truyền nhiễm?', 'Which science achievement helps prevent infectious diseases?'], [['Vaccine.', 'Vaccines.'], ['Pin mặt trời.', 'Solar cells.'], ['Điện thoại thông minh.', 'Smartphones.'], ['Máy giặt.', 'Washing machines.']], ['Vaccine giúp cơ thể có miễn dịch với mầm bệnh.', 'Vaccines give immunity to germs.']),
 MC('V', ['Việc làm nào thể hiện sử dụng thành tựu khoa học có trách nhiệm?', 'Which shows responsible use of science?'], [['Dùng thuốc trừ sâu đúng liều, đúng thời gian cách li.', 'Using pesticide at the correct dose and waiting period.'], ['Phun thật nhiều thuốc trừ sâu cho rau.', 'Spraying lots of pesticide on vegetables.'], ['Đổ pin cũ xuống ao.', 'Throwing old batteries into a pond.'], ['Đốt rác nhựa ngoài trời.', 'Burning plastic waste outdoors.']], ['Ứng dụng KHTN phải bảo đảm sức khoẻ con người và môi trường.', 'Science must be applied safely for people and the environment.']),
 MC('V', ['Quan sát hình động: đối tượng (1) là cây non lớn dần, (2) là hòn đá. Nhận xét đúng là', 'Watch: (1) is a growing seedling, (2) is a stone. Which is correct?'], [['(1) là vật sống, (2) là vật không sống.', '(1) is living, (2) is non-living.'], ['Cả hai đều là vật sống.', 'Both are living.'], ['Cả hai đều là vật không sống.', 'Both are non-living.'], ['(1) là vật không sống, (2) là vật sống.', '(1) is non-living, (2) is living.']], ['Cây lớn lên (biểu hiện của sự sống); hòn đá không lớn lên.', 'The plant grows (a sign of life); the stone does not.'], { k: 'anim_grow', video: true })
],
tf: [
 TF(['Bạn An liệt kê các hiện tượng: (1) mưa đá; (2) nến cháy; (3) chim di cư; (4) nhật thực.', 'An lists: (1) hail; (2) a burning candle; (3) bird migration; (4) a solar eclipse.'], [
  [['Mưa đá là đối tượng nghiên cứu của Khoa học Trái Đất.', 'Hail is studied by Earth science.'], true, 'B', ['Hiện tượng khí tượng thuộc Khoa học Trái Đất.', 'Weather belongs to Earth science.']],
  [['Nến cháy là hiện tượng thuộc lĩnh vực Sinh học.', 'A burning candle belongs to biology.'], false, 'B', ['Nến cháy là sự biến đổi chất – Hoá học.', 'Burning changes substances – chemistry.']],
  [['Chim di cư là đối tượng nghiên cứu của Sinh học.', 'Bird migration is studied by biology.'], true, 'H', ['Hoạt động của vật sống.', 'It is behaviour of living things.']],
  [['Nhật thực thuộc lĩnh vực Thiên văn học.', 'A solar eclipse belongs to astronomy.'], true, 'H', ['Liên quan vị trí Mặt Trời, Mặt Trăng, Trái Đất.', 'It involves Sun, Moon and Earth positions.']]]),
 TF(['Một nhóm học sinh quan sát: con mèo, cây bàng, viên sỏi, chiếc quạt điện đang quay.', 'Students observe a cat, a tropical almond tree, a pebble and a spinning electric fan.'], [
  [['Con mèo và cây bàng là vật sống.', 'The cat and the tree are living.'], true, 'B', ['Chúng trao đổi chất, lớn lên, sinh sản.', 'They metabolise, grow, reproduce.']],
  [['Chiếc quạt đang quay nên là vật sống.', 'The spinning fan is living.'], false, 'H', ['Quạt chuyển động nhờ điện, không lớn lên, không sinh sản.', 'It moves by electricity but does not grow or reproduce.']],
  [['Viên sỏi là vật không sống.', 'The pebble is non-living.'], true, 'B', ['Không có biểu hiện sống.', 'It shows no signs of life.']],
  [['Cây bàng không di chuyển được nên không phải vật sống.', 'The tree cannot move, so it is not living.'], false, 'H', ['Thực vật vẫn là vật sống dù không di chuyển nơi khác.', 'Plants are living even though they stay in place.']]]),
 TF(['Thông tin: "Pin mặt trời biến năng lượng ánh sáng thành điện năng; phân bón giúp cây trồng tăng năng suất."', 'Info: "Solar cells turn light into electricity; fertilisers raise crop yields."'], [
  [['Pin mặt trời là ứng dụng của Vật lí.', 'Solar cells apply physics.'], true, 'B', ['Liên quan ánh sáng, điện.', 'Light and electricity.']],
  [['Phân bón là ứng dụng của Hoá học trong nông nghiệp.', 'Fertilisers apply chemistry to farming.'], true, 'B', ['Phân bón là các hợp chất hoá học.', 'They are chemical compounds.']],
  [['Các thành tựu KHTN chỉ có lợi, không bao giờ gây hại.', 'Science achievements are always harmless.'], false, 'H', ['Dùng sai (thừa phân bón, thuốc trừ sâu) có thể gây ô nhiễm.', 'Misuse can pollute the environment.']],
  [['Cần sử dụng thành tựu KHTN có trách nhiệm, bảo vệ môi trường.', 'Science should be used responsibly.'], true, 'V', ['Đó là thái độ đúng.', 'That is the right attitude.']]]),
 TF(['Bạn Bình đặt câu hỏi: "Vì sao muối tan trong nước?" rồi làm thí nghiệm hoà tan muối.', 'Binh asks "Why does salt dissolve in water?" and tests it.'], [
  [['Câu hỏi của Bình là câu hỏi khoa học có thể kiểm tra bằng thí nghiệm.', 'It is a testable scientific question.'], true, 'H', ['Có thể làm thí nghiệm để tìm hiểu.', 'It can be investigated.']],
  [['Làm thí nghiệm là một cách tìm hiểu tự nhiên.', 'Experimenting is a way to investigate nature.'], true, 'B', ['KHTN dùng quan sát, thí nghiệm.', 'Science uses observation and experiments.']],
  [['Hiện tượng muối tan thuộc lĩnh vực Thiên văn học.', 'Salt dissolving belongs to astronomy.'], false, 'B', ['Thuộc Hoá học.', 'It is chemistry.']],
  [['Kết quả thí nghiệm cần được ghi chép trung thực.', 'Results must be recorded honestly.'], true, 'V', ['Trung thực là yêu cầu của nghiên cứu khoa học.', 'Honesty is essential in science.']]]),
 TF(['Bảng: Vật A lớn lên và sinh sản; vật B không trao đổi chất; vật C cảm ứng với ánh sáng.', 'Table: A grows and reproduces; B does not exchange substances; C responds to light.'], [
  [['A là vật sống.', 'A is living.'], true, 'B', ['Lớn lên, sinh sản.', 'It grows and reproduces.']],
  [['B là vật sống.', 'B is living.'], false, 'H', ['Không trao đổi chất thì không sống.', 'No metabolism – not living.']],
  [['C có thể là cây xanh hướng về phía ánh sáng.', 'C could be a plant turning to light.'], true, 'H', ['Cảm ứng là biểu hiện sống.', 'Response is a sign of life.']],
  [['Mọi vật chuyển động được đều là vật sống.', 'Everything that moves is alive.'], false, 'V', ['Xe, quạt chuyển động nhưng không sống.', 'Cars and fans move but are not alive.']]])
],
sa: [
 SA('B', 'num', '5', ['Khoa học tự nhiên gồm bao nhiêu lĩnh vực chính (theo sách giáo khoa)?', 'How many main fields does natural science have (per the textbook)?'], ['Vật lí, Hoá học, Sinh học, Thiên văn học, Khoa học Trái Đất ⇒ <b>5</b>.', 'Physics, chemistry, biology, astronomy, Earth science ⇒ <b>5</b>.']),
 SA('H', 'set', '135', ['Cho: (1) con giun; (2) hòn đá; (3) cây rau muống; (4) xe máy; (5) nấm rơm. Chọn các vật sống, ghi số theo thứ tự tăng dần.', 'Given (1) earthworm; (2) stone; (3) water spinach; (4) motorbike; (5) straw mushroom. Write the living ones in increasing order.'], ['Vật sống: 1, 3, 5 ⇒ <b>135</b>.', 'Living: 1, 3, 5 ⇒ <b>135</b>.']),
 SA('H', 'set', '24', ['Cho: (1) nước sôi; (2) sắt bị gỉ; (3) ếch đẻ trứng; (4) gỗ cháy thành than. Hiện tượng nào thuộc Hoá học? Ghi số tăng dần.', '(1) water boiling; (2) iron rusting; (3) frog laying eggs; (4) wood burning to charcoal. Which are chemistry? Increasing order.'], ['Có chất mới tạo thành: (2), (4) ⇒ <b>24</b>.', 'New substances form: (2), (4) ⇒ <b>24</b>.']),
 SA('H', 'num', '2', ['Trong hình, đối tượng số mấy là vật không sống? (1) 🌳 (2) 🪨 (3) 🐟 (4) 🍄', 'Which object is non-living? (1) tree (2) rock (3) fish (4) mushroom'], ['Hòn đá (2).', 'The rock (2).'], { k: 'icons4', e: ['🌳', '🪨', '🐟', '🍄'] }),
 SA('V', 'set', '13', ['Thành tựu nào là ứng dụng của Sinh học? (1) vaccine; (2) điện thoại; (3) giống lúa năng suất cao; (4) pin mặt trời. Ghi số tăng dần.', 'Which apply biology? (1) vaccine; (2) phone; (3) high-yield rice; (4) solar cell. Increasing order.'], ['(1), (3) ⇒ <b>13</b>.', '(1), (3) ⇒ <b>13</b>.']),
 SA('V', 'num', '4', ['Có bao nhiêu vật sống trong hình? 🐝 🌵 🚲 🐄 🌾 📱', 'How many living things? bee, cactus, bicycle, cow, rice, phone'], ['Ong, xương rồng, bò, lúa ⇒ <b>4</b>.', 'Bee, cactus, cow, rice ⇒ <b>4</b>.'])
]};

BANKS.B2 = {
mc: [
 MC('B', ['Việc làm nào được phép trong phòng thực hành?', 'Which is allowed in the lab?'], [['Đọc kĩ nhãn lọ hoá chất trước khi dùng.', 'Read chemical labels carefully before use.'], ['Ăn uống trong khi làm thí nghiệm.', 'Eat while experimenting.'], ['Nếm thử hoá chất.', 'Taste chemicals.'], ['Chạy nhảy, đùa nghịch.', 'Run and play around.']], ['Đọc nhãn giúp dùng đúng hoá chất, an toàn.', 'Reading labels keeps you safe.']),
 MC('B', ['Biển báo hình tam giác đều, viền đen, nền vàng là biển', 'A yellow triangle with a black border is a'], [['cảnh báo nguy hiểm.', 'hazard warning sign.'], ['cấm.', 'prohibition sign.'], ['bắt buộc thực hiện.', 'mandatory sign.'], ['chỉ dẫn lối thoát hiểm.', 'exit sign.']], ['Tam giác vàng = cảnh báo.', 'Yellow triangle = warning.']),
 MC('B', ['Biển báo hình tròn, viền đỏ, có gạch chéo là biển', 'A round sign with a red border and a slash is a'], [['cấm.', 'prohibition sign.'], ['cảnh báo nguy hiểm.', 'warning sign.'], ['bắt buộc.', 'mandatory sign.'], ['thông tin.', 'information sign.']], ['Biển cấm có viền đỏ.', 'Prohibition signs have red borders.']),
 MC('B', ['Khi làm thí nghiệm với hoá chất cần đeo', 'When using chemicals you should wear'], [['kính bảo vệ mắt và găng tay.', 'safety goggles and gloves.'], ['kính râm và mũ len.', 'sunglasses and a wool hat.'], ['đồng hồ và nhẫn.', 'a watch and rings.'], ['tai nghe.', 'headphones.']], ['Để bảo vệ mắt, da khỏi hoá chất.', 'To protect eyes and skin.']),
 MC('H', ['Vì sao nữ sinh tóc dài cần buộc tóc cao khi làm thí nghiệm?', 'Why should long hair be tied up in the lab?'], [['Để tóc không vướng vào ngọn lửa, hoá chất, dụng cụ.', 'So hair does not touch flames, chemicals or equipment.'], ['Để trông đẹp hơn.', 'To look nicer.'], ['Để nhìn rõ hơn.', 'To see better.'], ['Để thí nghiệm nhanh hơn.', 'To work faster.']], ['Tóc xoã dễ bén lửa, dính hoá chất.', 'Loose hair can catch fire.']),
 MC('H', ['Em làm vỡ ống nghiệm. Cách xử lí đúng là', 'You break a test tube. What should you do?'], [['Báo giáo viên, không dùng tay nhặt mảnh vỡ.', 'Tell the teacher; do not pick up pieces by hand.'], ['Dùng tay nhặt nhanh.', 'Pick them up quickly by hand.'], ['Lấy sách che lại.', 'Cover it with a book.'], ['Gạt xuống sàn.', 'Sweep it onto the floor.']], ['Thuỷ tinh vỡ sắc nhọn, cần dụng cụ thu gom.', 'Broken glass is sharp.']),
 MC('H', ['Không dùng tay kiểm tra độ nóng của vật đang đun vì', 'Do not test a heated object by hand because'], [['dễ bị bỏng.', 'you may get burnt.'], ['tay sẽ bẩn.', 'your hand gets dirty.'], ['vật sẽ nguội.', 'the object cools.'], ['đèn cồn sẽ tắt.', 'the burner goes out.']], ['Nguồn nhiệt gây bỏng.', 'Heat sources burn.']),
 MC('H', ['Sau khi làm xong thí nghiệm, việc làm đúng là', 'After the experiment, you should'], [['thu gom chất thải đúng nơi, rửa tay bằng xà phòng.', 'dispose of waste properly and wash hands with soap.'], ['để nguyên dụng cụ trên bàn.', 'leave equipment on the bench.'], ['đổ hoá chất thừa ra sân.', 'pour leftover chemicals in the yard.'], ['mang hoá chất về nhà.', 'take chemicals home.']], ['Giữ vệ sinh và an toàn cho người sau.', 'Keeps the lab safe for others.']),
 MC('V', ['Hoá chất bắn vào mắt bạn. Em cần', 'A chemical splashes into a classmate\'s eye. You should'], [['rửa mắt bằng nhiều nước sạch và báo giáo viên.', 'rinse with plenty of clean water and tell the teacher.'], ['dụi mắt thật mạnh.', 'rub the eye hard.'], ['nhỏ thêm hoá chất khác.', 'add another chemical.'], ['chờ hết giờ học.', 'wait until class ends.']], ['Nước sạch làm loãng, rửa trôi hoá chất.', 'Water dilutes and washes it away.']),
 MC('V', ['Thấy một lọ hoá chất mất nhãn, em sẽ', 'You find an unlabelled chemical bottle. You will'], [['không dùng và báo giáo viên.', 'not use it and tell the teacher.'], ['ngửi trực tiếp để đoán.', 'sniff it to guess.'], ['nếm một giọt.', 'taste a drop.'], ['đổ thử vào nước.', 'pour some into water.']], ['Không biết hoá chất gì thì không được dùng.', 'Never use unknown chemicals.']),
 MC('V', ['Kí hiệu ngọn lửa trong tam giác vàng dán trên chai cồn cho biết', 'A flame symbol in a yellow triangle on a bottle of alcohol means'], [['chất dễ cháy, để xa nguồn lửa.', 'flammable – keep away from flames.'], ['chất uống được.', 'drinkable.'], ['nhiệt độ thấp.', 'low temperature.'], ['nguồn điện.', 'electricity.']], ['Cồn là chất dễ cháy.', 'Alcohol is flammable.']),
 MC('H', ['Trong hình, biển báo số mấy là biển cảnh báo chất độc? (1) ⚡ (2) ☠️ (3) 🔥 (4) 🍷', 'Which sign warns of toxic substances? (1) ⚡ (2) ☠️ (3) 🔥 (4) 🍷'], [['Số (2).', 'Number (2).'], ['Số (1).', 'Number (1).'], ['Số (3).', 'Number (3).'], ['Số (4).', 'Number (4).']], ['Đầu lâu xương chéo = chất độc.', 'Skull and crossbones = toxic.'], { k: 'icons4', e: ['⚡', '☠️', '🔥', '🍷'] })
],
tf: [
 TF(['Trong giờ thực hành, bạn Nam vừa ăn bánh vừa đun nước bằng đèn cồn, tóc bạn Lan xoã dài.', 'In the lab, Nam eats a snack while heating water on a burner; Lan\'s long hair is loose.'], [
  [['Nam ăn bánh trong phòng thực hành là không an toàn.', 'Eating in the lab is unsafe.'], true, 'B', ['Có thể nhiễm hoá chất.', 'Food may be contaminated.']],
  [['Lan cần buộc tóc gọn gàng.', 'Lan should tie her hair up.'], true, 'B', ['Tránh bén lửa.', 'To avoid catching fire.']],
  [['Khi đun nước có thể dùng tay sờ thử độ nóng của cốc.', 'You may touch the beaker to check its heat.'], false, 'H', ['Dễ bỏng.', 'Risk of burns.']],
  [['Cần có giáo viên hướng dẫn khi dùng đèn cồn.', 'A teacher should supervise use of the burner.'], true, 'H', ['Quy định an toàn.', 'Safety rule.']]]),
 TF(['Ba biển báo: (A) tam giác vàng có tia sét; (B) tròn viền đỏ có điếu thuốc gạch chéo; (C) tròn xanh có hình kính bảo hộ.', 'Signs: (A) yellow triangle with lightning; (B) red-bordered circle with crossed cigarette; (C) blue circle with goggles.'], [
  [['(A) cảnh báo nguy hiểm về điện.', '(A) warns of electrical danger.'], true, 'B', ['Tia sét = điện.', 'Lightning = electricity.']],
  [['(B) là biển cấm hút thuốc, cấm lửa.', '(B) prohibits smoking/flames.'], true, 'B', ['Viền đỏ, gạch chéo.', 'Red border, slash.']],
  [['(C) là biển cảnh báo chất độc.', '(C) warns of toxic substances.'], false, 'H', ['(C) bắt buộc đeo kính bảo vệ.', '(C) means goggles must be worn.']],
  [['Cả ba biển có cùng hình dạng.', 'All three have the same shape.'], false, 'B', ['Tam giác và hình tròn.', 'Triangle vs circles.']]]),
 TF(['Bạn Hà thấy dây điện của bếp điện thí nghiệm bị hở lõi đồng.', 'Ha sees the lab hotplate cable with exposed copper wire.'], [
  [['Hà nên báo ngay cho giáo viên.', 'Ha should tell the teacher immediately.'], true, 'B', ['Có nguy cơ điện giật.', 'Risk of electric shock.']],
  [['Hà có thể tự quấn lại bằng giấy rồi dùng tiếp.', 'Ha can wrap it with paper and continue.'], false, 'H', ['Giấy không cách điện an toàn, dễ cháy.', 'Paper is not safe insulation.']],
  [['Không chạm tay ướt vào thiết bị điện.', 'Do not touch electrical devices with wet hands.'], true, 'B', ['Nước làm tăng nguy cơ điện giật.', 'Water increases shock risk.']],
  [['Nguồn điện là một mối nguy trong phòng thực hành.', 'Electricity is a lab hazard.'], true, 'H', ['Theo SGK.', 'Per the textbook.']]]),
 TF(['Sau thí nghiệm, nhóm 3 đổ hoá chất thừa vào bồn rửa tay, để dụng cụ bừa bãi rồi ra về.', 'After the experiment group 3 pours leftovers into the sink, leaves equipment messy and goes home.'], [
  [['Nhóm 3 làm đúng quy định.', 'Group 3 followed the rules.'], false, 'B', ['Sai quy định.', 'They broke the rules.']],
  [['Chất thải cần thu gom đúng nơi quy định.', 'Waste must go to the designated place.'], true, 'B', ['Tránh ô nhiễm, nguy hiểm.', 'Avoids pollution and danger.']],
  [['Cần lau dọn, xếp dụng cụ đúng chỗ.', 'Clean up and put equipment back.'], true, 'B', ['Quy định sau thí nghiệm.', 'Post-experiment rule.']],
  [['Rửa tay bằng xà phòng sau thí nghiệm là không cần thiết.', 'Washing hands afterwards is unnecessary.'], false, 'H', ['Rất cần để loại bỏ hoá chất bám tay.', 'Needed to remove chemicals.']]]),
 TF(['Bạn Minh muốn biết dung dịch trong ống nghiệm có mùi gì nên đưa sát mũi ngửi.', 'Minh wants to know a solution\'s smell and sniffs the test tube directly.'], [
  [['Ngửi trực tiếp hoá chất là không an toàn.', 'Sniffing chemicals directly is unsafe.'], true, 'B', ['Có thể hít phải khí độc.', 'Toxic fumes.']],
  [['Minh nên hỏi giáo viên trước.', 'Minh should ask the teacher first.'], true, 'H', ['Làm theo hướng dẫn.', 'Follow instructions.']],
  [['Nếm thử hoá chất an toàn hơn ngửi.', 'Tasting is safer than sniffing.'], false, 'B', ['Tuyệt đối không nếm.', 'Never taste.']],
  [['Đeo khẩu trang khi làm việc với hoá chất có mùi là cần thiết.', 'Wearing a mask with smelly chemicals is needed.'], true, 'V', ['Hạn chế hít khí.', 'Reduces inhaling fumes.']]])
],
sa: [
 SA('B', 'set', '14', ['Việc làm nào an toàn? (1) đeo găng tay; (2) nếm hoá chất; (3) ăn trong phòng thực hành; (4) buộc tóc gọn. Ghi số tăng dần.', 'Which are safe? (1) wear gloves; (2) taste chemicals; (3) eat in the lab; (4) tie hair. Increasing order.'], ['(1), (4) ⇒ <b>14</b>.', '(1), (4) ⇒ <b>14</b>.']),
 SA('B', 'num', '3', ['Có mấy loại biển báo chính trong phòng thực hành: cảnh báo, cấm, bắt buộc/chỉ dẫn?', 'How many main kinds of lab signs: warning, prohibition, mandatory?'], ['<b>3</b> loại.', '<b>3</b>.']),
 SA('H', 'num', '3', ['Trong hình, biển số mấy cảnh báo chất dễ cháy? (1) ☠️ (2) ⚡ (3) 🔥 (4) 🔪', 'Which warns of flammable substances? (1) ☠️ (2) ⚡ (3) 🔥 (4) 🔪'], ['Ngọn lửa (3).', 'The flame (3).'], { k: 'icons4', e: ['☠️', '⚡', '🔥', '🔪'] }),
 SA('H', 'set', '234', ['Việc làm không an toàn: (1) đọc nhãn hoá chất; (2) dùng tay nhặt mảnh thuỷ tinh vỡ; (3) chạy nhảy; (4) cắm điện bằng tay ướt. Ghi số tăng dần.', 'Unsafe: (1) read labels; (2) pick up broken glass by hand; (3) run around; (4) plug in with wet hands. Increasing order.'], ['(2), (3), (4) ⇒ <b>234</b>.', '<b>234</b>.']),
 SA('V', 'set', '13', ['Hoá chất đổ ra bàn, em nên: (1) báo giáo viên; (2) lấy tay lau; (3) tránh xa, cảnh báo bạn; (4) ngửi xem mùi gì. Ghi số tăng dần.', 'A chemical spills: (1) tell the teacher; (2) wipe by hand; (3) step back and warn others; (4) sniff it. Increasing order.'], ['(1), (3) ⇒ <b>13</b>.', '<b>13</b>.']),
 SA('V', 'num', '6', ['Trong phòng thực hành có 10 bạn, 4 bạn chưa đeo kính bảo vệ. Có bao nhiêu bạn đã đeo kính?', 'Of 10 pupils, 4 lack goggles. How many wear goggles?'], ['10 − 4 = <b>6</b>.', '10 − 4 = <b>6</b>.'])
]};

BANKS.B3 = {
mc: [
 MC('B', ['Kính lúp có thể phóng to ảnh của vật khoảng', 'A magnifier enlarges an image about'], [['3 – 20 lần.', '3 – 20 times.'], ['40 – 3 000 lần.', '40 – 3 000 times.'], ['1 000 lần trở lên.', 'over 1 000 times.'], ['không phóng to.', 'not at all.']], ['Theo SGK: 3 – 20 lần.', 'Textbook: 3 – 20 times.']),
 MC('B', ['Bộ phận của kính lúp tạo ra ảnh phóng to là', 'The part that forms the enlarged image is the'], [['mặt kính.', 'lens.'], ['tay cầm.', 'handle.'], ['khung kính.', 'frame.'], ['hộp đựng.', 'case.']], ['Mặt kính dày ở giữa, mỏng ở rìa.', 'A lens thicker in the middle.']),
 MC('B', ['Mặt kính của kính lúp thường làm bằng', 'A magnifier lens is usually made of'], [['thuỷ tinh hoặc nhựa trong suốt.', 'clear glass or plastic.'], ['gỗ.', 'wood.'], ['sắt.', 'iron.'], ['giấy bóng.', 'shiny paper.']], ['Phải trong suốt để ánh sáng đi qua.', 'It must be transparent.']),
 MC('H', ['Bước đầu tiên khi quan sát bằng kính lúp là', 'The first step with a magnifier is to'], [['đặt kính gần sát vật mẫu.', 'place the lens close to the specimen.'], ['đặt kính thật xa vật.', 'hold it far away.'], ['nhìn lên Mặt Trời.', 'look at the Sun.'], ['lau kính bằng giấy nhám.', 'clean it with sandpaper.']], ['Sau đó dịch ra xa từ từ.', 'Then move it away slowly.']),
 MC('H', ['Vật nào nên quan sát bằng kính lúp?', 'Which suits a magnifier?'], [['Con kiến.', 'An ant.'], ['Tế bào vi khuẩn.', 'A bacterial cell.'], ['Virus.', 'A virus.'], ['Tế bào biểu bì hành.', 'Onion skin cells.']], ['Kiến đủ lớn để kính lúp phóng to.', 'An ant is big enough.']),
 MC('H', ['Khi đã nhìn rõ vật mà tiếp tục dịch kính ra xa hơn nhiều thì ảnh', 'If you move the lens much farther after focusing, the image'], [['mờ đi.', 'becomes blurred.'], ['rõ mãi.', 'stays sharp.'], ['biến mất ngay.', 'vanishes.'], ['đổi màu.', 'changes colour.']], ['Vượt quá vị trí thích hợp thì ảnh mờ.', 'Beyond the right distance it blurs.']),
 MC('B', ['Cách bảo quản kính lúp đúng là', 'Correct care of a magnifier is to'], [['lau bằng khăn mềm.', 'wipe it with a soft cloth.'], ['chà bằng cát.', 'rub it with sand.'], ['để dưới nắng gắt.', 'leave it in strong sun.'], ['dùng làm búa.', 'use it as a hammer.']], ['Tránh trầy xước mặt kính.', 'Avoid scratches.']),
 MC('V', ['Không nhìn Mặt Trời qua kính lúp vì', 'Never look at the Sun through a magnifier because'], [['có thể làm tổn thương mắt.', 'it can damage your eyes.'], ['kính sẽ vỡ.', 'it breaks.'], ['không thấy gì.', 'you see nothing.'], ['Mặt Trời quá nhỏ.', 'the Sun is too small.']], ['Ánh sáng hội tụ rất mạnh.', 'Light is concentrated.']),
 MC('V', ['Bạn Lan muốn quan sát vân tay của mình. Dụng cụ phù hợp nhất là', 'Lan wants to see her fingerprint. The best tool is'], [['kính lúp.', 'a magnifier.'], ['kính hiển vi điện tử.', 'an electron microscope.'], ['kính thiên văn.', 'a telescope.'], ['ống nhòm.', 'binoculars.']], ['Vân tay đủ lớn, chỉ cần kính lúp.', 'A magnifier is enough.']),
 MC('V', ['Phần mềm kính lúp trên điện thoại thông minh có thể phóng to ảnh khoảng', 'A phone magnifier app can enlarge up to about'], [['10 lần.', '10 times.'], ['1 000 lần.', '1 000 times.'], ['3 000 lần.', '3 000 times.'], ['1 triệu lần.', '1 million times.']], ['Theo mục "Em có biết" trong SGK.', 'From the textbook\'s "Did you know".']),
 MC('H', ['Một bạn dùng kính lúp phóng to 5 lần quan sát con kiến dài 4 mm. Ảnh con kiến dài khoảng', 'A 5× magnifier shows a 4 mm ant. The image is about'], [['20 mm.', '20 mm.'], ['9 mm.', '9 mm.'], ['4 mm.', '4 mm.'], ['1 mm.', '1 mm.']], ['4 × 5 = 20 mm.', '4 × 5 = 20 mm.']),
 MC('V', ['Trong hình, dụng cụ số mấy là kính lúp? (1) 🔍 (2) 🔭 (3) 🔬 (4) 🕶', 'Which is a magnifier? (1) 🔍 (2) 🔭 (3) 🔬 (4) 🕶'], [['Số (1).', 'Number (1).'], ['Số (2).', 'Number (2).'], ['Số (3).', 'Number (3).'], ['Số (4).', 'Number (4).']], ['(2) kính thiên văn, (3) kính hiển vi, (4) kính râm.', '(2) telescope, (3) microscope, (4) sunglasses.'], { k: 'icons4', e: ['🔍', '🔭', '🔬', '🕶'] })
],
tf: [
 TF(['Bạn Hùng giữ kính lúp sát chiếc lá rồi từ từ đưa kính ra xa để quan sát gân lá.', 'Hung holds the lens next to a leaf and slowly moves it away to view the veins.'], [
  [['Hùng làm đúng cách sử dụng kính lúp.', 'Hung uses the magnifier correctly.'], true, 'B', ['Đúng các bước SGK.', 'Matches the textbook.']],
  [['Gân lá nhìn qua kính lúp to hơn khi nhìn bằng mắt thường.', 'Veins look bigger through the lens.'], true, 'B', ['Kính lúp phóng to ảnh.', 'It enlarges.']],
  [['Đưa kính càng xa lá thì ảnh càng rõ mãi.', 'The farther the lens, the sharper forever.'], false, 'H', ['Quá xa thì ảnh mờ.', 'Too far – blurry.']],
  [['Có thể dùng kính lúp này quan sát tế bào của lá.', 'He can see leaf cells with it.'], false, 'H', ['Tế bào cần kính hiển vi.', 'Cells need a microscope.']]]),
 TF(['Kính lúp gồm: mặt kính, khung kính, tay cầm.', 'A magnifier has a lens, a frame and a handle.'], [
  [['Mặt kính có phần rìa dày hơn phần giữa.', 'The edge of the lens is thicker than the middle.'], false, 'H', ['Phần giữa dày hơn.', 'The middle is thicker.']],
  [['Khung kính giữ và bảo vệ mặt kính.', 'The frame holds and protects the lens.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Tay cầm giúp cầm kính thuận tiện.', 'The handle makes it easy to hold.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Mặt kính có thể làm bằng nhựa trong.', 'The lens may be clear plastic.'], true, 'B', ['Thuỷ tinh hoặc nhựa trong.', 'Glass or clear plastic.']]]),
 TF(['Ba mẫu vật: (1) chữ in rất nhỏ; (2) tép bưởi; (3) vi khuẩn sữa chua.', 'Specimens: (1) tiny print; (2) a pomelo juice sac; (3) yogurt bacteria.'], [
  [['Mẫu (1) quan sát được bằng kính lúp.', '(1) can be seen with a magnifier.'], true, 'B', ['Đủ lớn.', 'Big enough.']],
  [['Mẫu (2) quan sát được bằng kính lúp.', '(2) can be seen with a magnifier.'], true, 'H', ['Tép bưởi khá lớn.', 'Fairly large.']],
  [['Mẫu (3) quan sát được bằng kính lúp.', '(3) can be seen with a magnifier.'], false, 'H', ['Vi khuẩn cần kính hiển vi.', 'Needs a microscope.']],
  [['Kính lúp phóng to tối đa khoảng 20 lần.', 'A magnifier enlarges up to about 20 times.'], true, 'B', ['Theo SGK.', 'Textbook.']]]),
 TF(['Sau giờ học, bạn Tú lau kính lúp bằng tay áo dính cát rồi để kính trên bậu cửa sổ nhiều nắng.', 'After class Tu wipes the lens with a sandy sleeve and leaves it on a sunny windowsill.'], [
  [['Lau bằng vải dính cát dễ làm xước kính.', 'A sandy cloth scratches the lens.'], true, 'H', ['Hạt cát cứng.', 'Sand is hard.']],
  [['Nên lau bằng khăn mềm, sạch.', 'Wipe with a soft clean cloth.'], true, 'B', ['Theo SGK.', 'Textbook.']],
  [['Để kính lúp dưới nắng có thể gây cháy vật bên dưới.', 'A lens in sunlight may start a fire.'], true, 'V', ['Ánh sáng hội tụ tạo điểm nóng.', 'Focused light heats.']],
  [['Tú bảo quản kính đúng cách.', 'Tu cares for it correctly.'], false, 'B', ['Sai cách.', 'Incorrectly.']]]),
 TF(['Kính lúp A ghi "5x", kính lúp B ghi "10x".', 'Lens A is "5x", lens B is "10x".'], [
  [['Kính B phóng to ảnh nhiều hơn kính A.', 'B magnifies more than A.'], true, 'H', ['10 > 5.', '10 > 5.']],
  [['Qua kính A, vật dài 2 mm có ảnh dài khoảng 10 mm.', 'Through A, a 2 mm object looks about 10 mm.'], true, 'V', ['2 × 5 = 10.', '2 × 5 = 10.']],
  [['Cả hai kính đều phóng to trong khoảng 3 – 20 lần.', 'Both are within 3 – 20 times.'], true, 'B', ['5 và 10 nằm trong khoảng.', '5 and 10 fit.']],
  [['Kính B có thể thay kính hiển vi để xem tế bào.', 'B can replace a microscope for cells.'], false, 'H', ['Không đủ phóng đại.', 'Not enough.']]])
],
sa: [
 SA('B', 'num', '20', ['Kính lúp phóng to ảnh tối đa khoảng bao nhiêu lần?', 'At most about how many times does a magnifier enlarge?'], ['<b>20</b> lần.', '<b>20</b>.']),
 SA('B', 'num', '3', ['Kính lúp có bao nhiêu bộ phận chính (mặt kính, khung, tay cầm)?', 'How many main parts (lens, frame, handle)?'], ['<b>3</b>.', '<b>3</b>.']),
 SA('H', 'num', '12', ['Kính lúp 4x. Vật dài 3 mm có ảnh dài bao nhiêu mm?', 'A 4x lens; object 3 mm. Image length in mm?'], ['3 × 4 = <b>12</b>.', '3 × 4 = <b>12</b>.']),
 SA('H', 'set', '124', ['Vật quan sát được bằng kính lúp: (1) con kiến; (2) gân lá; (3) vi khuẩn; (4) vân tay. Ghi số tăng dần.', 'Visible with a magnifier: (1) ant; (2) leaf veins; (3) bacteria; (4) fingerprint. Increasing order.'], ['(1), (2), (4) ⇒ <b>124</b>.', '<b>124</b>.']),
 SA('V', 'num', '5', ['Con bọ dài 2 mm, ảnh qua kính lúp dài 10 mm. Kính phóng to mấy lần?', 'A 2 mm bug looks 10 mm. Magnification?'], ['10 : 2 = <b>5</b>.', '10 : 2 = <b>5</b>.']),
 SA('V', 'num', '1', ['Trong hình, số mấy là cách cầm kính lúp quan sát đúng (kính gần vật)? (1) 🔍🐜 (2) 🔍☀️ (3) 🔨🔍 (4) 🔍🌊', 'Which shows correct use (lens near the object)? (1) 🔍🐜 (2) 🔍☀️ (3) 🔨🔍 (4) 🔍🌊'], ['(1): soi con kiến. (2) nhìn Mặt Trời – nguy hiểm.', '(1). Looking at the Sun is dangerous.'], { k: 'icons4', e: ['🔍🐜', '🔍☀️', '🔨🔍', '🔍🌊'] })
]};

BANKS.B4 = {
mc: [
 MC('B', ['Kính hiển vi quang học có thể phóng to ảnh khoảng', 'A light microscope enlarges about'], [['40 – 3 000 lần.', '40 – 3 000 times.'], ['3 – 20 lần.', '3 – 20 times.'], ['2 lần.', '2 times.'], ['hàng triệu lần.', 'millions of times.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Bộ phận để mắt nhìn vào là', 'The part you look into is the'], [['thị kính.', 'eyepiece.'], ['vật kính.', 'objective lens.'], ['bàn kính.', 'stage.'], ['chân kính.', 'base.']], ['Thị kính ở trên cùng ống kính.', 'At the top of the tube.']),
 MC('B', ['Tiêu bản được đặt lên', 'The slide is placed on the'], [['bàn kính.', 'stage.'], ['thị kính.', 'eyepiece.'], ['ốc to.', 'coarse knob.'], ['đèn.', 'lamp.']], ['Bàn kính có kẹp giữ tiêu bản.', 'The stage has clips.']),
 MC('B', ['Vật kính là kính', 'The objective lens is'], [['ở sát vật cần quan sát.', 'nearest the specimen.'], ['để mắt nhìn vào.', 'where the eye looks.'], ['chiếu sáng mẫu.', 'the light.'], ['đỡ kính.', 'the stand.']], ['Có ghi 10x, 40x…', 'Marked 10x, 40x…']),
 MC('H', ['Ốc nhỏ dùng để', 'The fine focus knob is used to'], [['điều chỉnh ảnh thật rõ nét.', 'make the image sharp.'], ['bật đèn.', 'switch on the lamp.'], ['đổi vật kính.', 'change objectives.'], ['kẹp tiêu bản.', 'clip the slide.']], ['Vặn thật chậm ở bước cuối.', 'Turned slowly at the last step.']),
 MC('H', ['Thị kính 10x, vật kính 40x. Độ phóng đại là', 'Eyepiece 10x, objective 40x. Magnification?'], [['400 lần.', '400 times.'], ['50 lần.', '50 times.'], ['30 lần.', '30 times.'], ['4 lần.', '4 times.']], ['10 × 40 = 400.', '10 × 40 = 400.']),
 MC('H', ['Bước đầu tiên khi sử dụng kính hiển vi là', 'The first step in using a microscope is to'], [['chọn vật kính thích hợp.', 'choose a suitable objective.'], ['vặn ốc nhỏ.', 'turn the fine knob.'], ['nhìn vào thị kính.', 'look into the eyepiece.'], ['lau tiêu bản.', 'wipe the slide.']], ['5 bước theo SGK.', 'Textbook steps.']),
 MC('H', ['Khi vặn ốc to hạ vật kính xuống gần tiêu bản cần nhìn từ bên ngoài để', 'When lowering the objective, watch from the side to'], [['vật kính không chạm làm vỡ tiêu bản.', 'avoid hitting the slide.'], ['đèn sáng hơn.', 'brighten the lamp.'], ['mắt đỡ mỏi.', 'rest your eyes.'], ['đổi vật kính.', 'change lenses.']], ['Bảo vệ tiêu bản và vật kính.', 'Protects slide and lens.']),
 MC('V', ['Mẫu vật phải dùng kính hiển vi mới quan sát được là', 'Which needs a microscope?'], [['tế bào biểu bì vảy hành.', 'onion epidermis cells.'], ['con ruồi.', 'a fly.'], ['tép cam.', 'an orange sac.'], ['gân lá.', 'leaf veins.']], ['Tế bào rất nhỏ.', 'Cells are tiny.']),
 MC('V', ['Khi di chuyển kính hiển vi, cách cầm đúng là', 'To carry a microscope you should'], [['một tay cầm thân kính, một tay đỡ chân kính.', 'hold the arm and support the base.'], ['cầm vào thị kính.', 'hold the eyepiece.'], ['kéo dây điện.', 'pull the cable.'], ['cầm bàn kính.', 'hold the stage.']], ['Tránh rơi, hỏng kính.', 'Prevents dropping.']),
 MC('V', ['Muốn quan sát rõ hơn chi tiết tế bào đã tìm thấy ở vật kính 10x, em nên', 'To see more detail after 10x, you should'], [['chuyển sang vật kính 40x rồi chỉnh ốc nhỏ.', 'switch to 40x and use the fine knob.'], ['tắt đèn.', 'switch off the lamp.'], ['bỏ tiêu bản ra.', 'remove the slide.'], ['vặn mạnh ốc to.', 'turn the coarse knob hard.']], ['Tăng độ phóng đại, chỉnh nét bằng ốc nhỏ.', 'Higher power, fine focus.']),
 MC('H', ['Xem hình động: bộ phận được điều chỉnh để ảnh từ mờ trở nên rõ nét là', 'Watch: which knob turns the blurry image sharp?'], [['ốc nhỏ.', 'the fine knob.'], ['công tắc đèn.', 'the lamp switch.'], ['kẹp giữ tiêu bản.', 'the stage clips.'], ['chân kính.', 'the base.']], ['Ốc nhỏ làm ảnh rõ nét.', 'The fine knob sharpens.'], { k: 'anim_focus', video: true })
],
tf: [
 TF(['Một kính hiển vi có thị kính 10x và các vật kính 10x, 40x.', 'A microscope has a 10x eyepiece and 10x, 40x objectives.'], [
  [['Độ phóng đại nhỏ nhất là 100 lần.', 'The lowest magnification is 100.'], true, 'H', ['10 × 10.', '10 × 10.']],
  [['Độ phóng đại lớn nhất là 50 lần.', 'The highest is 50.'], false, 'H', ['10 × 40 = 400.', '10 × 40 = 400.']],
  [['Nên tìm mẫu ở vật kính 10x trước.', 'Find the specimen at 10x first.'], true, 'V', ['Vùng nhìn rộng, dễ tìm.', 'Wider field.']],
  [['Thị kính là kính để mắt nhìn vào.', 'The eyepiece is where the eye looks.'], true, 'B', ['Đúng.', 'Correct.']]]),
 TF(['Bạn Mai đặt tiêu bản lên bàn kính, vừa nhìn vào thị kính vừa vặn ốc to hạ vật kính xuống thật nhanh.', 'Mai puts a slide on the stage and quickly lowers the objective while looking through the eyepiece.'], [
  [['Mai làm đúng thao tác.', 'Mai did it correctly.'], false, 'H', ['Phải nhìn từ ngoài khi hạ vật kính.', 'Watch from the side when lowering.']],
  [['Vật kính có thể chạm và làm vỡ tiêu bản.', 'The lens may crack the slide.'], true, 'H', ['Không quan sát được khoảng cách.', 'She cannot see the gap.']],
  [['Tiêu bản cần được kẹp giữ trên bàn kính.', 'The slide should be clipped.'], true, 'B', ['Có kẹp giữ.', 'Clips hold it.']],
  [['Sau khi thấy mẫu, dùng ốc nhỏ để chỉnh rõ nét.', 'After finding it, use the fine knob.'], true, 'B', ['Bước 5.', 'Step 5.']]]),
 TF(['Kính hiển vi quang học gồm ống kính, ốc điều chỉnh, bàn kính, đèn, thân kính, chân kính.', 'A light microscope has a tube, focus knobs, stage, lamp, arm and base.'], [
  [['Ống kính gồm thị kính, đĩa quay và vật kính.', 'The tube includes eyepiece, nosepiece and objectives.'], true, 'B', ['Theo SGK.', 'Textbook.']],
  [['Ốc điều chỉnh gồm ốc to và ốc nhỏ.', 'Knobs are coarse and fine.'], true, 'B', ['Theo SGK.', 'Textbook.']],
  [['Đèn dùng để làm nóng mẫu vật.', 'The lamp heats the specimen.'], false, 'H', ['Đèn chiếu sáng mẫu.', 'It lights the specimen.']],
  [['Chân kính giúp kính đứng vững.', 'The base keeps it stable.'], true, 'B', ['Đúng.', 'Correct.']]]),
 TF(['So sánh kính lúp và kính hiển vi quang học.', 'Compare a magnifier and a light microscope.'], [
  [['Kính hiển vi phóng to nhiều hơn kính lúp.', 'A microscope magnifies more.'], true, 'B', ['40 – 3 000 lần so với 3 – 20 lần.', '40 – 3 000 vs 3 – 20.']],
  [['Cả hai đều quan sát được tế bào vảy hành rõ nét.', 'Both show onion cells clearly.'], false, 'H', ['Kính lúp không đủ.', 'A magnifier is not enough.']],
  [['Quan sát con kiến nên dùng kính lúp.', 'Use a magnifier for an ant.'], true, 'V', ['Đủ lớn, thuận tiện.', 'Convenient.']],
  [['Kính hiển vi cần tiêu bản đặt trên bàn kính.', 'A microscope needs a slide on the stage.'], true, 'B', ['Đúng.', 'Correct.']]]),
 TF(['Sau giờ thực hành, nhóm 2 tắt đèn, hạ vật kính thấp nhất, lau kính bằng giấy chuyên dụng, cất vào hộp.', 'After class group 2 switches off the lamp, lowers the objective, cleans with lens paper and stores it.'], [
  [['Nhóm 2 bảo quản kính đúng cách.', 'Group 2 stores it correctly.'], true, 'B', ['Đúng quy trình.', 'Correct.']],
  [['Có thể lau vật kính bằng giấy nhám cho sạch.', 'Sandpaper can clean the lens.'], false, 'B', ['Làm xước kính.', 'Scratches it.']],
  [['Cất kính vào hộp giúp tránh bụi.', 'Storing in a box keeps dust off.'], true, 'H', ['Bảo vệ kính.', 'Protects it.']],
  [['Nên tắt đèn sau khi dùng để tiết kiệm điện, bền đèn.', 'Switch off the lamp to save power.'], true, 'H', ['Đúng.', 'Correct.']]])
],
sa: [
 SA('B', 'num', '5', ['Theo SGK, sử dụng kính hiển vi quang học gồm mấy bước?', 'How many steps are there for using a microscope?'], ['<b>5</b> bước.', '<b>5</b>.']),
 SA('H', 'num', '400', ['Thị kính 10x, vật kính 40x. Độ phóng đại bằng bao nhiêu?', 'Eyepiece 10x, objective 40x. Magnification?'], ['<b>400</b>.', '<b>400</b>.']),
 SA('H', 'num', '150', ['Thị kính 15x, vật kính 10x. Độ phóng đại bằng bao nhiêu?', 'Eyepiece 15x, objective 10x?'], ['15 × 10 = <b>150</b>.', '<b>150</b>.']),
 SA('V', 'num', '40', ['Thị kính 10x, muốn phóng to 400 lần thì dùng vật kính bao nhiêu x?', 'Eyepiece 10x; for 400× which objective?'], ['400 : 10 = <b>40</b>.', '<b>40</b>.']),
 SA('H', 'set', '134', ['Bộ phận thuộc ống kính: (1) thị kính; (2) chân kính; (3) đĩa quay; (4) vật kính. Ghi số tăng dần.', 'Parts of the tube: (1) eyepiece; (2) base; (3) nosepiece; (4) objective. Increasing order.'], ['(1), (3), (4) ⇒ <b>134</b>.', '<b>134</b>.']),
 SA('V', 'num', '3', ['Trong hình, dụng cụ số mấy là kính hiển vi? (1) 🔍 (2) 🔭 (3) 🔬 (4) 📷', 'Which is a microscope? (1) 🔍 (2) 🔭 (3) 🔬 (4) 📷'], ['(3).', '(3).'], { k: 'icons4', e: ['🔍', '🔭', '🔬', '📷'] })
]};

/* ===== LUYỆN TẬP BỔ SUNG ===== */
Object.assign(BANKS.B1, {
  mt: [MT(['Ghép hiện tượng với lĩnh vực.', 'Match phenomenon to field.'], [[['Nước đá tan', 'Ice melting'], ['Vật lí', 'Physics']], [['Gỗ cháy', 'Wood burning'], ['Hoá học', 'Chemistry']], [['Cây ra hoa', 'A plant flowering'], ['Sinh học', 'Biology']], [['Sao chổi', 'A comet'], ['Thiên văn học', 'Astronomy']]])],
  fl: [FL(['Vật sống có trao đổi chất, lớn lên và ___.', 'Living things exchange substances, grow and ___.'], ['sinh sản|sinh sản được', 'reproduce'], [['chuyển động', 'move'], ['có màu', 'are coloured']])],
  cl: [CL(['Phân loại vật sống và vật không sống.', 'Sort living and non-living.'], [['Vật sống', 'Living'], ['Vật không sống', 'Non-living']], [[['Con chim', 'Bird'], 0], [['Cây cam', 'Orange tree'], 0], [['Cái kéo', 'Scissors'], 1], [['Quả bóng', 'Ball'], 1], [['Vi khuẩn', 'Bacterium'], 0], [['Đám mây', 'Cloud'], 1]])],
  ms: [MS(['Những lĩnh vực nào thuộc khoa học tự nhiên?', 'Which are natural sciences?'], [['Vật lí', 'Physics'], ['Hoá học', 'Chemistry'], ['Lịch sử', 'History'], ['Sinh học', 'Biology'], ['Âm nhạc', 'Music']], [0, 1, 3])]
});
Object.assign(BANKS.B2, {
  mt: [MT(['Ghép biển báo với ý nghĩa.', 'Match sign to meaning.'], [[['☠️ trong tam giác vàng', '☠️ in yellow triangle'], ['Chất độc', 'Toxic']], [['🔥 trong tam giác vàng', '🔥 in yellow triangle'], ['Chất dễ cháy', 'Flammable']], [['⚡ trong tam giác vàng', '⚡ in yellow triangle'], ['Nguy hiểm về điện', 'Electrical hazard']], [['🥽 trong hình tròn xanh', '🥽 in blue circle'], ['Bắt buộc đeo kính', 'Goggles required']]])],
  od: [OD(['Sắp xếp việc cần làm sau thí nghiệm.', 'Order the tasks after an experiment.'], [['Thu gom chất thải đúng nơi quy định', 'Dispose of waste properly'], ['Lau dọn sạch chỗ làm việc', 'Clean the bench'], ['Sắp xếp dụng cụ đúng chỗ', 'Put equipment away'], ['Rửa tay bằng xà phòng', 'Wash hands with soap']])],
  cl: [CL(['An toàn hay không an toàn?', 'Safe or unsafe?'], [['An toàn', 'Safe'], ['Không an toàn', 'Unsafe']], [[['Đeo găng tay', 'Wear gloves'], 0], [['Nếm hoá chất', 'Taste chemicals'], 1], [['Buộc tóc gọn', 'Tie hair'], 0], [['Ăn uống trong phòng', 'Eat in the lab'], 1], [['Báo giáo viên khi có sự cố', 'Report incidents'], 0], [['Chạy nhảy', 'Run around'], 1]])],
  fl: [FL(['Chỉ tiến hành thí nghiệm khi có người ___.', 'Only experiment when someone is ___.'], ['hướng dẫn', 'supervising|guiding'])]
});
Object.assign(BANKS.B3, {
  od: [OD(['Sắp xếp các bước dùng kính lúp.', 'Order the steps for using a magnifier.'], [['Đặt kính gần sát vật mẫu', 'Place the lens close to the object'], ['Mắt nhìn vào mặt kính', 'Look through the lens'], ['Từ từ dịch kính ra xa vật', 'Slowly move the lens away'], ['Dừng khi thấy vật rõ nét', 'Stop when the image is sharp']])],
  mt: [MT(['Ghép bộ phận với chức năng.', 'Match part to function.'], [[['Mặt kính', 'Lens'], ['Tạo ảnh phóng to', 'Forms the enlarged image']], [['Khung kính', 'Frame'], ['Giữ, bảo vệ mặt kính', 'Holds the lens']], [['Tay cầm', 'Handle'], ['Để cầm kính', 'For holding']]])],
  fl: [FL(['Kính lúp phóng to ảnh của vật khoảng 3 đến ___ lần.', 'A magnifier enlarges about 3 to ___ times.'], ['20', '20'])],
  ms: [MS(['Vật nào quan sát được bằng kính lúp?', 'Which can a magnifier show?'], [['Con kiến', 'Ant'], ['Gân lá', 'Leaf veins'], ['Vi khuẩn', 'Bacteria'], ['Dòng chữ nhỏ', 'Tiny print'], ['Virus', 'Virus']], [0, 1, 3])]
});
Object.assign(BANKS.B4, {
  od: [OD(['Sắp xếp 5 bước sử dụng kính hiển vi.', 'Order the 5 microscope steps.'], [['Chọn vật kính thích hợp', 'Choose an objective'], ['Bật đèn, chỉnh độ sáng', 'Switch on the lamp'], ['Đặt tiêu bản, hạ vật kính sát tiêu bản (nhìn ngoài)', 'Place the slide, lower the objective (watch from the side)'], ['Nhìn thị kính, vặn ốc to đưa vật kính lên đến khi thấy mẫu', 'Look in, raise with the coarse knob until visible'], ['Vặn ốc nhỏ cho ảnh rõ nét', 'Use the fine knob to sharpen']])],
  mt: [MT(['Ghép bộ phận với chức năng.', 'Match part to function.'], [[['Thị kính', 'Eyepiece'], ['Mắt nhìn vào', 'Where the eye looks']], [['Bàn kính', 'Stage'], ['Đặt tiêu bản', 'Holds the slide']], [['Ốc to', 'Coarse knob'], ['Tìm ảnh nhanh', 'Quick focusing']], [['Ốc nhỏ', 'Fine knob'], ['Chỉnh ảnh rõ nét', 'Sharpens the image']]])],
  fl: [FL(['Độ phóng đại = số trên thị kính × số trên ___.', 'Magnification = eyepiece × ___.'], ['vật kính', 'objective|objective lens'])],
  cl: [CL(['Bộ phận thuộc nhóm nào?', 'Which group?'], [['Ống kính', 'Tube'], ['Ốc điều chỉnh', 'Knobs']], [[['Thị kính', 'Eyepiece'], 0], [['Vật kính', 'Objective'], 0], [['Đĩa quay', 'Nosepiece'], 0], [['Ốc to', 'Coarse'], 1], [['Ốc nhỏ', 'Fine'], 1]])]
});

/* ===== Ô CHỮ CHƯƠNG MỞ ĐẦU (đáp án IN HOA, không dấu; hàng i chứa chữ cái thứ i của từ khoá) ===== */
OCHU[0] = {
  tuKhoa: 'ANTOÀN', goiY: 'Điều quan trọng nhất khi học trong phòng thực hành (2 từ).',
  hang: [
    ['VẬTLÍ', 'Lĩnh vực nghiên cứu về vật chất, năng lượng, chuyển động (2 từ).'],
    ['THỊKÍNH', 'Bộ phận của kính hiển vi để mắt nhìn vào (2 từ).'],
    ['THIÊNVĂNHỌC', 'Lĩnh vực nghiên cứu bầu trời và các thiên thể (3 từ).'],
    ['SINHHỌC', 'Lĩnh vực nghiên cứu về vật sống (2 từ).'],
    ['BÀNKÍNH', 'Nơi đặt tiêu bản trên kính hiển vi (2 từ).'],
    ['ỐCNHỎ', 'Bộ phận chỉnh ảnh thật rõ nét (2 từ).']
  ]
};
