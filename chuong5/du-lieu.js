/* =====================================================================
   CHƯƠNG V – TẾ BÀO – ngân hàng câu hỏi song ngữ Việt – Anh
   Cách viết: MC / TF / SA / MT / FL / MS / OD / CL (xem js/thu-vien.js)
   ===================================================================== */
themChuong({
  so: 5, thuMuc: 'chuong5',
  ten: L('Chương V. Tế bào', 'Chapter V. Cells', 'Chapter V. Cells'),
  kiemTra: { name: L('Kiểm tra tổng hợp Chương V', 'Chapter V review test', 'Chapter V review test'), desc: L('Câu hỏi trộn từ Bài 18 – 21: tế bào, cấu tạo, lớn lên, sinh sản, thực hành.', 'Questions from Lessons 18 – 21.', 'Questions from Lessons 18 – 21.') },
  bai: [
    { id: 'B18', icon: '🧫', name: L('Bài 18. Tế bào – Đơn vị cơ bản của sự sống', 'Lesson 18. The cell – the basic unit of life', 'Lesson 18. The cell'), desc: L('Thước kích thước tế bào, hình dạng và chức năng.', 'Cell size ruler, shapes and functions.', 'Cell size, shapes.'), lab: 'bai18.html' },
    { id: 'B19', icon: '🔬', name: L('Bài 19. Cấu tạo và chức năng các thành phần của tế bào', 'Lesson 19. Cell structure and functions', 'Lesson 19. Cell structure'), desc: L('Khám phá tế bào động vật, thực vật, nhân sơ; so sánh.', 'Explore animal, plant and prokaryotic cells.', 'Explore cells.'), lab: 'bai19.html' },
    { id: 'B20', icon: '🔄', name: L('Bài 20. Sự lớn lên và sinh sản của tế bào', 'Lesson 20. Cell growth and division', 'Lesson 20. Cell growth and division'), desc: L('Phân chia 2ⁿ, vi khuẩn sinh sản, ý nghĩa.', 'Doubling 2ⁿ, bacterial growth, significance.', 'Doubling 2ⁿ.'), lab: 'bai20.html' },
    { id: 'B21', icon: '🧅', name: L('Bài 21. Thực hành: Quan sát và phân biệt một số loại tế bào', 'Lesson 21. Practical: observing different cells', 'Lesson 21. Practical: observing cells'), desc: L('Làm tiêu bản vảy hành, kính hiển vi ảo, trứng cá.', 'Onion slide, virtual microscope, fish eggs.', 'Onion slide, microscope.'), lab: 'bai21.html' }
  ]
});
IMGK.tb_dv_tv = () => svgOpen(540, 220) + `<rect width="540" height="220" fill="#fdfbff"/><path d="M40 110 C35 40 130 25 180 40 C250 60 260 130 230 170 C200 210 80 205 55 175Z" fill="#ffe0d6" stroke="#c48b7e" stroke-width="4"/><circle cx="150" cy="110" r="28" fill="#ce93d8" stroke="#6a1b9a" stroke-width="2"/>${numLbl(150, 214, 1)}
  <rect x="310" y="30" width="200" height="150" rx="8" fill="#c5e1a5" stroke="#33691e" stroke-width="9"/><rect x="318" y="38" width="184" height="134" fill="#f1f8e9"/><circle cx="360" cy="80" r="20" fill="#ce93d8" stroke="#6a1b9a" stroke-width="2"/>${[[340, 140], [470, 60], [460, 150], [400, 150]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="7" fill="#43a047"/>`).join('')}${numLbl(410, 214, 2)}</svg>`;
IMGK.anim_chia = () => svgOpen(420, 200) + `<rect width="420" height="200" fill="#fdfbff"/><g><ellipse cx="210" cy="100" rx="50" ry="50" fill="#ffe0d6" stroke="#c48b7e" stroke-width="3"><animate attributeName="rx" values="40;70;70" keyTimes="0;.5;1" dur="6s" fill="freeze"/><animate attributeName="opacity" values="1;1;0" keyTimes="0;.6;.65" dur="6s" fill="freeze"/></ellipse></g>
  ${[150, 270].map(x => `<circle cx="${x}" cy="100" r="40" fill="#ffe0d6" stroke="#c48b7e" stroke-width="3" opacity="0"><animate attributeName="opacity" values="0;0;1" keyTimes="0;.6;.65" dur="6s" fill="freeze"/></circle><circle cx="${x}" cy="100" r="10" fill="#8e24aa" opacity="0"><animate attributeName="opacity" values="0;0;1" keyTimes="0;.6;.65" dur="6s" fill="freeze"/></circle>`).join('')}</svg>`;
IMGK.anim_vk = () => svgOpen(420, 200) + `<rect width="420" height="200" fill="#111"/><circle cx="210" cy="100" r="95" fill="#fffef4"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${150 + (i % 4) * 30}" y="${70 + Math.floor(i / 4) * 40}" width="22" height="9" rx="4" fill="#5e35b1" opacity="${i < 1 ? 1 : 0}"><animate attributeName="opacity" values="0;0;1" keyTimes="0;${(Math.floor(Math.log2(i + 1)) / 4).toFixed(2)};${(Math.floor(Math.log2(i + 1)) / 4 + .05).toFixed(2)}" dur="8s" fill="freeze"/></rect>`).join('')}</svg>`;

BANKS.B18 = {
mc: [
 MC('B', ['Đơn vị cấu trúc và chức năng cơ bản của cơ thể sống là', 'The basic unit of structure and function of living things is the'], [['tế bào.', 'cell.'], ['mô.', 'tissue.'], ['cơ quan.', 'organ.'], ['hệ cơ quan.', 'organ system.']], ['Mọi cơ thể sống đều cấu tạo từ tế bào.', 'All organisms are made of cells.']),
 MC('B', ['Hầu hết tế bào chỉ quan sát được bằng', 'Most cells can only be seen with'], [['kính hiển vi.', 'a microscope.'], ['mắt thường.', 'the naked eye.'], ['ống nhòm.', 'binoculars.'], ['kính thiên văn.', 'a telescope.']], ['Tế bào rất nhỏ.', 'Cells are tiny.']),
 MC('B', ['Tế bào nào có thể nhìn thấy bằng mắt thường?', 'Which cell is visible to the naked eye?'], [['Trứng cá.', 'A fish egg.'], ['Vi khuẩn.', 'A bacterium.'], ['Hồng cầu.', 'A red blood cell.'], ['Tế bào thần kinh nhìn ngang.', 'A nerve cell body.']], ['Trứng cá khoảng 1 mm.', 'About 1 mm.']),
 MC('B', ['Hồng cầu có hình dạng', 'A red blood cell is shaped like'], [['đĩa lõm hai mặt.', 'a biconcave disc.'], ['sợi dài.', 'a long fibre.'], ['hình sao.', 'a star.'], ['hình que.', 'a rod.']], ['Phù hợp vận chuyển oxygen.', 'Suits carrying oxygen.']),
 MC('H', ['Tế bào thần kinh có nhiều sợi dài phù hợp với chức năng', 'Nerve cells have long fibres to'], [['dẫn truyền tín hiệu.', 'carry signals.'], ['quang hợp.', 'photosynthesise.'], ['chứa thức ăn.', 'store food.'], ['bảo vệ cơ thể.', 'protect the body.']], ['Truyền thông tin đi xa.', 'Carry messages far.']),
 MC('H', ['Nhận định nào về tế bào là đúng?', 'Which statement about cells is correct?'], [['Các loại tế bào khác nhau thường có hình dạng, kích thước khác nhau.', 'Different cells usually differ in shape and size.'], ['Mọi tế bào có cùng hình dạng.', 'All cells have the same shape.'], ['Mọi tế bào có cùng kích thước.', 'All cells are the same size.'], ['Chỉ động vật mới có tế bào.', 'Only animals have cells.']], ['Theo SGK, ý kiến của bạn D.', 'Textbook: student D.']),
 MC('H', ['Vì sao tế bào là đơn vị cơ bản của sự sống?', 'Why is the cell the basic unit of life?'], [['Vì tế bào thực hiện các quá trình sống cơ bản.', 'It carries out the basic life processes.'], ['Vì tế bào rất nhỏ.', 'Because it is small.'], ['Vì tế bào có màu.', 'Because it is coloured.'], ['Vì tế bào không đổi.', 'Because it never changes.']], ['Trao đổi chất, lớn lên, sinh sản, cảm ứng.', 'Metabolism, growth, reproduction, response.']),
 MC('H', ['Tế bào cơ có hình', 'Muscle cells are'], [['sợi dài, hình thoi.', 'long, spindle-shaped fibres.'], ['đĩa lõm.', 'biconcave discs.'], ['hình cầu.', 'spheres.'], ['hình đa giác.', 'polygons.']], ['Phù hợp co, duỗi.', 'Suits contraction.']),
 MC('V', ['Tép bưởi mọng nước, nhìn rõ bằng mắt thường. Mỗi tép bưởi là', 'A pomelo juice sac is clearly visible. It is'], [['một tế bào lớn chứa nhiều dịch.', 'a large juice-filled cell.'], ['một hạt bụi.', 'a speck of dust.'], ['một vi khuẩn.', 'a bacterium.'], ['một cơ quan.', 'an organ.']], ['Tế bào lớn, quan sát bằng mắt thường.', 'A large cell.']),
 MC('V', ['Muốn quan sát vi khuẩn trong sữa chua, em cần', 'To see yogurt bacteria you need'], [['kính hiển vi.', 'a microscope.'], ['kính lúp.', 'a magnifier.'], ['mắt thường.', 'naked eye.'], ['ống nhòm.', 'binoculars.']], ['Vi khuẩn khoảng vài µm.', 'A few micrometres.']),
 MC('V', ['Hồng cầu dài khoảng 8 µm, vi khuẩn dài khoảng 2 µm. Hồng cầu dài gấp mấy lần vi khuẩn?', 'A red cell ~8 µm, a bacterium ~2 µm. How many times longer?'], [['4 lần.', '4 times.'], ['2 lần.', '2 times.'], ['6 lần.', '6 times.'], ['10 lần.', '10 times.']], ['8 : 2 = 4.', '8 : 2 = 4.']),
 MC('H', ['Trong hình, tế bào số mấy là tế bào thực vật?', 'Which is a plant cell?'], [['Số (2).', 'Number (2).'], ['Số (1).', 'Number (1).'], ['Cả hai.', 'Both.'], ['Không có.', 'Neither.']], ['Có thành tế bào và lục lạp.', 'Cell wall and chloroplasts.'], { k: 'tb_dv_tv' })
],
tf: [
 TF(['Kích thước một số tế bào: vi khuẩn ~2 µm; hồng cầu ~8 µm; tế bào vảy hành ~0,25 mm; trứng cá ~1 mm.', 'Sizes: bacterium ~2 µm; red cell ~8 µm; onion cell ~0.25 mm; fish egg ~1 mm.'], [
  [['Trứng cá là tế bào lớn nhất trong các tế bào trên.', 'The fish egg is the largest.'], true, 'B', ['1 mm.', '1 mm.']],
  [['Vi khuẩn nhìn rõ bằng mắt thường.', 'Bacteria are visible to the naked eye.'], false, 'B', ['Cần kính hiển vi.', 'Microscope needed.']],
  [['1 mm = 1 000 µm.', '1 mm = 1 000 µm.'], true, 'H', ['Đổi đơn vị.', 'Unit conversion.']],
  [['Trứng cá dài gấp 500 lần vi khuẩn.', 'A fish egg is 500 times longer than a bacterium.'], true, 'V', ['1 000 : 2 = 500.', '1 000 : 2 = 500.']]]),
 TF(['Bốn bạn thảo luận về tế bào.', 'Four pupils discuss cells.'], [
  [['A: "Mọi tế bào có cùng hình dạng."', 'A: "All cells have the same shape."'], false, 'B', ['Hình dạng đa dạng.', 'Shapes vary.']],
  [['B: "Mọi tế bào có cùng kích thước."', 'B: "All cells are the same size."'], false, 'B', ['Kích thước khác nhau.', 'Sizes vary.']],
  [['D: "Các loại tế bào khác nhau thường có hình dạng, kích thước khác nhau."', 'D: "Different cells usually differ in shape and size."'], true, 'H', ['Đúng.', 'Correct.']],
  [['Hình dạng tế bào phù hợp với chức năng của nó.', 'Cell shape suits its function.'], true, 'H', ['Ví dụ hồng cầu, thần kinh.', 'E.g. red cells, neurons.']]]),
 TF(['Cơ thể người được cấu tạo từ hàng chục nghìn tỉ tế bào.', 'The human body contains tens of trillions of cells.'], [
  [['Tế bào là đơn vị cấu tạo nên cơ thể người.', 'Cells build the human body.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Mỗi tế bào thực hiện các quá trình sống cơ bản.', 'Each cell carries out basic life processes.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Tế bào người đều nhìn thấy bằng mắt thường.', 'All human cells are visible to the eye.'], false, 'B', ['Hầu hết rất nhỏ.', 'Most are tiny.']],
  [['Cơ thể người chỉ có một loại tế bào.', 'The body has only one cell type.'], false, 'H', ['Nhiều loại: hồng cầu, cơ, thần kinh…', 'Many types.']]]),
 TF(['Một nhóm quan sát tép cam và vi khuẩn sữa chua.', 'A group observes orange sacs and yogurt bacteria.'], [
  [['Tép cam quan sát được bằng mắt thường.', 'Orange sacs are visible to the eye.'], true, 'B', ['Tế bào lớn.', 'Large cells.']],
  [['Vi khuẩn sữa chua cần kính hiển vi.', 'Yogurt bacteria need a microscope.'], true, 'B', ['Rất nhỏ.', 'Tiny.']],
  [['Tép cam và vi khuẩn có kích thước như nhau.', 'They are the same size.'], false, 'H', ['Khác rất xa.', 'Very different.']],
  [['Cả hai đều là tế bào.', 'Both are cells.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Tế bào lá cây chứa nhiều lục lạp; hồng cầu không có nhân ở người trưởng thành.', 'Leaf cells contain chloroplasts; mature human red cells lack a nucleus.'], [
  [['Tế bào lá cây có chức năng quang hợp.', 'Leaf cells photosynthesise.'], true, 'H', ['Nhờ lục lạp.', 'Thanks to chloroplasts.']],
  [['Hồng cầu vận chuyển oxygen.', 'Red cells carry oxygen.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Hồng cầu có lục lạp.', 'Red cells have chloroplasts.'], false, 'B', ['Chỉ tế bào thực vật có lục lạp.', 'Only plant cells.']],
  [['Tế bào khác nhau đảm nhận chức năng khác nhau.', 'Different cells have different jobs.'], true, 'H', ['Đúng.', 'Correct.']]])
],
sa: [
 SA('B', 'set', '12', ['Tế bào nhìn được bằng mắt thường: (1) trứng cá; (2) tép bưởi; (3) vi khuẩn; (4) hồng cầu. Ghi số tăng dần.', 'Visible to the eye: (1) fish egg; (2) pomelo sac; (3) bacterium; (4) red cell. Increasing order.'], ['<b>12</b>.', '<b>12</b>.']),
 SA('H', 'num', '4', ['Tế bào thực hiện mấy quá trình sống cơ bản: trao đổi chất, lớn lên, sinh sản, cảm ứng?', 'How many basic life processes: metabolism, growth, reproduction, response?'], ['<b>4</b>.', '<b>4</b>.']),
 SA('H', 'num', '1000', ['1 mm bằng bao nhiêu micromet (µm)?', 'How many µm in 1 mm?'], ['<b>1000</b>.', '<b>1000</b>.']),
 SA('V', 'num', '4', ['Hồng cầu dài 8 µm, vi khuẩn dài 2 µm. Hồng cầu dài gấp mấy lần?', 'Red cell 8 µm, bacterium 2 µm. How many times?'], ['<b>4</b>.', '<b>4</b>.']),
 SA('V', 'num', '125', ['Trứng cá dài 1 mm = 1 000 µm. Xếp liền nhau bao nhiêu hồng cầu (8 µm) thì dài bằng trứng cá?', 'Fish egg 1 000 µm. How many 8 µm red cells end to end?'], ['1 000 : 8 = <b>125</b>.', '<b>125</b>.']),
 SA('H', 'num', '1', ['Trong hình, tế bào số mấy là tế bào động vật?', 'Which is the animal cell?'], ['Không có thành tế bào, lục lạp ⇒ (1).', '(1).'], { k: 'tb_dv_tv' })
]};

BANKS.B19 = {
mc: [
 MC('B', ['Ba thành phần chính của tế bào là', 'The three main parts of a cell are'], [['màng tế bào, tế bào chất, nhân (hoặc vùng nhân).', 'membrane, cytoplasm, nucleus (or nucleoid).'], ['thành tế bào, lục lạp, không bào.', 'wall, chloroplasts, vacuole.'], ['mô, cơ quan, hệ cơ quan.', 'tissue, organ, system.'], ['roi, lông, vỏ.', 'flagellum, hairs, shell.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Thành phần điều khiển mọi hoạt động sống của tế bào là', 'The part controlling cell activities is the'], [['nhân.', 'nucleus.'], ['màng tế bào.', 'membrane.'], ['tế bào chất.', 'cytoplasm.'], ['thành tế bào.', 'cell wall.']], ['Nhân chứa vật chất di truyền.', 'It holds genetic material.']),
 MC('B', ['Màng tế bào có chức năng', 'The cell membrane'], [['bảo vệ, kiểm soát các chất ra vào tế bào.', 'protects and controls what enters and leaves.'], ['quang hợp.', 'photosynthesises.'], ['chứa vật chất di truyền.', 'stores genetic material.'], ['giúp di chuyển.', 'moves the cell.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Nơi diễn ra hầu hết hoạt động sống của tế bào là', 'Most cell activities take place in the'], [['tế bào chất.', 'cytoplasm.'], ['nhân.', 'nucleus.'], ['màng tế bào.', 'membrane.'], ['thành tế bào.', 'wall.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Thành phần có ở tế bào thực vật nhưng không có ở tế bào động vật là', 'Found in plant but not animal cells:'], [['lục lạp.', 'chloroplasts.'], ['nhân.', 'nucleus.'], ['màng tế bào.', 'membrane.'], ['tế bào chất.', 'cytoplasm.']], ['Lục lạp quang hợp.', 'For photosynthesis.']),
 MC('H', ['Tế bào nhân sơ khác tế bào nhân thực ở chỗ', 'Prokaryotic cells differ from eukaryotic cells in'], [['chưa có màng nhân.', 'having no nuclear membrane.'], ['không có màng tế bào.', 'having no membrane.'], ['không có tế bào chất.', 'having no cytoplasm.'], ['có lục lạp.', 'having chloroplasts.']], ['Vật chất di truyền ở vùng nhân.', 'DNA lies in the nucleoid.']),
 MC('H', ['Sinh vật có tế bào nhân sơ là', 'Which has prokaryotic cells?'], [['vi khuẩn.', 'bacteria.'], ['nấm.', 'fungi.'], ['cây ngô.', 'maize.'], ['con mèo.', 'a cat.']], ['Vi khuẩn là nhân sơ.', 'Bacteria are prokaryotes.']),
 MC('H', ['Thành tế bào ở tế bào thực vật giúp', 'The plant cell wall'], [['bảo vệ và tạo hình dạng cố định cho tế bào.', 'protects and gives a fixed shape.'], ['quang hợp.', 'photosynthesises.'], ['điều khiển tế bào.', 'controls the cell.'], ['tạo năng lượng ánh sáng.', 'makes light.']], ['Theo SGK.', 'Textbook.']),
 MC('V', ['Lá cây có màu xanh lục vì tế bào lá chứa', 'Leaves are green because their cells contain'], [['lục lạp có diệp lục.', 'chloroplasts with chlorophyll.'], ['nhân màu xanh.', 'green nuclei.'], ['màng màu xanh.', 'green membranes.'], ['nhiều nước.', 'lots of water.']], ['Diệp lục có màu xanh.', 'Chlorophyll is green.']),
 MC('V', ['Nếu ví tế bào như một nhà máy thì nhân giống như', 'If a cell is a factory, the nucleus is like the'], [['phòng điều khiển.', 'control room.'], ['tường rào.', 'fence.'], ['kho chứa.', 'warehouse.'], ['bãi đỗ xe.', 'car park.']], ['Nhân điều khiển hoạt động.', 'It controls activities.']),
 MC('V', ['Tế bào nấm men là tế bào', 'Yeast cells are'], [['nhân thực.', 'eukaryotic.'], ['nhân sơ.', 'prokaryotic.'], ['không có nhân và không có vùng nhân.', 'without nucleus or nucleoid.'], ['có lục lạp.', 'chloroplast-containing.']], ['Nấm là sinh vật nhân thực.', 'Fungi are eukaryotes.']),
 MC('H', ['Trong hình, tế bào (2) có thành phần nào mà tế bào (1) không có?', 'What does cell (2) have that cell (1) lacks?'], [['Thành tế bào và lục lạp.', 'Wall and chloroplasts.'], ['Nhân.', 'Nucleus.'], ['Tế bào chất.', 'Cytoplasm.'], ['Màng tế bào.', 'Membrane.']], ['(2) là tế bào thực vật.', '(2) is a plant cell.'], { k: 'tb_dv_tv' })
],
tf: [
 TF(['So sánh tế bào vi khuẩn và tế bào lá cây.', 'Compare a bacterial cell and a leaf cell.'], [
  [['Cả hai đều có màng tế bào và tế bào chất.', 'Both have membrane and cytoplasm.'], true, 'B', ['Thành phần chung.', 'Common parts.']],
  [['Tế bào vi khuẩn có nhân hoàn chỉnh.', 'Bacteria have a true nucleus.'], false, 'B', ['Chỉ có vùng nhân.', 'Only a nucleoid.']],
  [['Tế bào lá cây có lục lạp.', 'Leaf cells have chloroplasts.'], true, 'B', ['Quang hợp.', 'Photosynthesis.']],
  [['Tế bào lá cây là tế bào nhân thực.', 'Leaf cells are eukaryotic.'], true, 'H', ['Có màng nhân.', 'Nuclear membrane.']]]),
 TF(['Các thành phần: (1) màng tế bào; (2) tế bào chất; (3) nhân; (4) lục lạp; (5) thành tế bào.', 'Parts: (1) membrane; (2) cytoplasm; (3) nucleus; (4) chloroplast; (5) wall.'], [
  [['Tế bào động vật có (1), (2), (3).', 'Animal cells have (1), (2), (3).'], true, 'B', ['Đúng.', 'Correct.']],
  [['Tế bào động vật có (4).', 'Animal cells have (4).'], false, 'B', ['Không có lục lạp.', 'No chloroplasts.']],
  [['Tế bào lá cây có cả 5 thành phần trên.', 'Leaf cells have all 5 of these parts.'], true, 'H', ['Đúng. Tế bào thực vật có thành tế bào; tế bào ở phần xanh của cây (như lá) mới có lục lạp, còn tế bào vảy hành, tế bào rễ không có lục lạp.', 'Correct. Plant cells have a cell wall; only cells in green parts (such as leaves) have chloroplasts – onion scale and root cells do not.']],
  [['(5) kiểm soát các chất đi vào, đi ra tế bào.', '(5) controls what enters and leaves.'], false, 'H', ['Đó là chức năng của màng tế bào (1).', 'That is the membrane.']]]),
 TF(['Ví tế bào như một ngôi trường.', 'Compare a cell to a school.'], [
  [['Màng tế bào giống cổng trường kiểm soát người ra vào.', 'The membrane is like the gate.'], true, 'H', ['Kiểm soát ra vào.', 'Controls entry.']],
  [['Nhân giống ban giám hiệu điều hành mọi hoạt động.', 'The nucleus is like the head office.'], true, 'H', ['Điều khiển.', 'Control.']],
  [['Tế bào chất giống sân trường bỏ trống, không có hoạt động.', 'Cytoplasm is an empty yard with no activity.'], false, 'H', ['Là nơi diễn ra hoạt động sống.', 'Activities happen there.']],
  [['So sánh giúp dễ nhớ chức năng các thành phần.', 'Analogies help remember functions.'], true, 'V', ['Đúng.', 'Correct.']]]),
 TF(['Vi khuẩn E. coli là sinh vật đơn bào nhân sơ.', 'E. coli is a single-celled prokaryote.'], [
  [['Vật chất di truyền của E. coli nằm ở vùng nhân.', 'Its DNA is in the nucleoid.'], true, 'B', ['Đúng.', 'Correct.']],
  [['E. coli có màng nhân.', 'E. coli has a nuclear membrane.'], false, 'B', ['Không có.', 'No.']],
  [['Nhiều vi khuẩn có roi giúp di chuyển.', 'Many bacteria have flagella.'], true, 'H', ['Đúng.', 'Correct.']],
  [['E. coli có lục lạp.', 'E. coli has chloroplasts.'], false, 'B', ['Không.', 'No.']]]),
 TF(['Quan sát tế bào biểu bì vảy hành dưới kính hiển vi.', 'Onion epidermis under a microscope.'], [
  [['Thấy rõ thành tế bào.', 'Cell walls are clear.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Thấy nhân tế bào.', 'Nuclei are visible.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Tế bào vảy hành có nhiều lục lạp màu xanh.', 'Onion scale cells have many chloroplasts.'], false, 'H', ['Vảy hành nằm trong củ, không có lục lạp.', 'Bulb scales lack chloroplasts.']],
  [['Tế bào vảy hành là tế bào nhân thực.', 'Onion cells are eukaryotic.'], true, 'H', ['Đúng.', 'Correct.']]])
],
sa: [
 SA('B', 'num', '3', ['Tế bào có mấy thành phần chính?', 'How many main cell parts?'], ['<b>3</b>.', '<b>3</b>.']),
 SA('H', 'set', '45', ['Thành phần chỉ có ở tế bào thực vật: (1) màng tế bào; (2) tế bào chất; (3) nhân; (4) lục lạp; (5) thành tế bào xenlulose. Ghi số tăng dần.', 'Only in plant cells: (1) membrane; (2) cytoplasm; (3) nucleus; (4) chloroplast; (5) cellulose wall. Increasing order.'], ['<b>45</b>.', '<b>45</b>.']),
 SA('H', 'set', '13', ['Sinh vật nhân sơ: (1) vi khuẩn lao; (2) nấm men; (3) vi khuẩn lactic; (4) cây lúa. Ghi số tăng dần.', 'Prokaryotes: (1) TB bacteria; (2) yeast; (3) lactic bacteria; (4) rice. Increasing order.'], ['<b>13</b>.', '<b>13</b>.']),
 SA('V', 'num', '3', ['Thành phần nào điều khiển hoạt động sống? Ghi số: (1) màng; (2) tế bào chất; (3) nhân.', 'Which controls the cell? (1) membrane; (2) cytoplasm; (3) nucleus.'], ['<b>3</b>.', '<b>3</b>.']),
 SA('V', 'num', '2', ['Một tế bào có thành tế bào, lục lạp, nhân. Đó là tế bào số mấy: (1) động vật; (2) thực vật; (3) vi khuẩn?', 'A cell with wall, chloroplasts, nucleus is: (1) animal; (2) plant; (3) bacterium?'], ['<b>2</b>.', '<b>2</b>.']),
 SA('H', 'num', '2', ['Trong hình, tế bào số mấy có thành tế bào?', 'Which cell has a wall?'], ['<b>2</b>.', '<b>2</b>.'], { k: 'tb_dv_tv' })
]};

BANKS.B20 = {
mc: [
 MC('B', ['Một tế bào phân chia một lần tạo ra', 'One cell division produces'], [['2 tế bào con.', '2 daughter cells.'], ['4 tế bào con.', '4 cells.'], ['1 tế bào con.', '1 cell.'], ['3 tế bào con.', '3 cells.']], ['1 → 2.', '1 → 2.']),
 MC('B', ['Tế bào lớn lên nhờ', 'Cells grow by'], [['quá trình trao đổi chất.', 'metabolism.'], ['phân chia.', 'dividing.'], ['chết đi.', 'dying.'], ['hấp thụ ánh sáng.', 'absorbing light.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Tế bào phân chia khi', 'Cells divide when'], [['lớn lên đến một kích thước nhất định.', 'they reach a certain size.'], ['vừa mới hình thành.', 'just formed.'], ['bị chết.', 'dead.'], ['trời tối.', 'it is dark.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Từ 1 tế bào, sau 3 lần phân chia tạo ra', 'From 1 cell, after 3 divisions there are'], [['8 tế bào.', '8 cells.'], ['6 tế bào.', '6 cells.'], ['3 tế bào.', '3 cells.'], ['9 tế bào.', '9 cells.']], ['2³ = 8.', '2³ = 8.']),
 MC('H', ['Từ 1 tế bào, sau 5 lần phân chia tạo ra', 'After 5 divisions there are'], [['32 tế bào.', '32 cells.'], ['10 tế bào.', '10 cells.'], ['25 tế bào.', '25 cells.'], ['16 tế bào.', '16 cells.']], ['2⁵ = 32.', '2⁵ = 32.']),
 MC('H', ['Khi tế bào lớn lên, kích thước tế bào chất và nhân', 'As a cell grows, its cytoplasm and nucleus'], [['đều tăng lên.', 'both increase.'], ['đều giảm.', 'both decrease.'], ['không đổi.', 'stay the same.'], ['biến mất.', 'disappear.']], ['Quan sát Hình 20.1.', 'See Fig. 20.1.']),
 MC('H', ['Ý nghĩa của sự lớn lên và sinh sản của tế bào là', 'The significance of cell growth and division is'], [['giúp cơ thể lớn lên và thay thế tế bào già, chết, tổn thương.', 'body growth and replacing old, dead or damaged cells.'], ['làm cơ thể nhỏ đi.', 'shrinking the body.'], ['tạo ra lục lạp.', 'making chloroplasts.'], ['làm tế bào chết.', 'killing cells.']], ['Theo SGK.', 'Textbook.']),
 MC('V', ['Vết xước ở da lành lại nhờ', 'A scraped knee heals thanks to'], [['tế bào da sinh sản tạo tế bào mới.', 'skin cells dividing.'], ['bôi thật nhiều nước.', 'adding water.'], ['tế bào da biến mất.', 'skin cells vanishing.'], ['ánh nắng mặt trời.', 'sunlight.']], ['Thay thế tế bào tổn thương.', 'Replacing damaged cells.']),
 MC('V', ['Một vi khuẩn cứ 20 phút phân chia một lần. Sau 1 giờ, từ 1 vi khuẩn tạo ra', 'A bacterium divides every 20 min. After 1 hour there are'], [['8 vi khuẩn.', '8 bacteria.'], ['3 vi khuẩn.', '3.'], ['6 vi khuẩn.', '6.'], ['60 vi khuẩn.', '60.']], ['3 lần: 2³ = 8.', '3 times: 8.']),
 MC('V', ['Vì sao thức ăn để ngoài không khí lâu dễ bị hỏng?', 'Why does food left out spoil quickly?'], [['Vi khuẩn sinh sản rất nhanh trong thức ăn.', 'Bacteria multiply very fast in it.'], ['Thức ăn tự lớn lên.', 'Food grows by itself.'], ['Không khí có màu.', 'Air is coloured.'], ['Thức ăn quá lạnh.', 'Food is too cold.']], ['Số vi khuẩn tăng theo 2ⁿ.', 'Numbers double repeatedly.']),
 MC('H', ['Tế bào có lớn lên mãi được không?', 'Can a cell keep growing forever?'], [['Không, đến kích thước nhất định thì phân chia.', 'No – at a certain size it divides.'], ['Có, lớn mãi.', 'Yes, forever.'], ['Có, đến bằng cơ thể.', 'Yes, as big as the body.'], ['Không, tế bào không lớn.', 'No, cells never grow.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Xem hình động: quá trình được mô tả là', 'Watch: the process shown is'], [['tế bào lớn lên rồi phân chia thành 2.', 'a cell growing then dividing in two.'], ['tế bào chết.', 'a cell dying.'], ['tế bào quang hợp.', 'photosynthesis.'], ['tế bào di chuyển.', 'a cell moving.']], ['Lớn lên → phân chia.', 'Grow → divide.'], { k: 'anim_chia', video: true })
],
tf: [
 TF(['Từ 1 tế bào ban đầu, tế bào phân chia liên tiếp nhiều lần.', 'One cell divides repeatedly.'], [
  [['Sau 1 lần phân chia có 2 tế bào.', 'After 1 division: 2 cells.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Sau 2 lần phân chia có 4 tế bào.', 'After 2: 4 cells.'], true, 'B', ['2² = 4.', '2² = 4.']],
  [['Sau 4 lần phân chia có 8 tế bào.', 'After 4: 8 cells.'], false, 'H', ['2⁴ = 16.', '2⁴ = 16.']],
  [['Sau 6 lần phân chia có 64 tế bào.', 'After 6: 64 cells.'], true, 'V', ['2⁶ = 64.', '2⁶ = 64.']]]),
 TF(['Em bé khi sinh dài khoảng 50 cm, người trưởng thành cao khoảng 154 – 164 cm.', 'A newborn is ~50 cm; adults are ~154 – 164 cm.'], [
  [['Cơ thể lớn lên nhờ tế bào lớn lên và phân chia.', 'Bodies grow by cell growth and division.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Người lớn có nhiều tế bào hơn em bé.', 'Adults have more cells than babies.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Mỗi tế bào ở người lớn to bằng quả bóng.', 'Each adult cell is ball-sized.'], false, 'B', ['Tế bào vẫn rất nhỏ.', 'Cells stay tiny.']],
  [['Cần ăn uống đủ chất để tế bào lớn lên, sinh sản tốt.', 'Good nutrition helps cells grow and divide.'], true, 'V', ['Trao đổi chất cần dinh dưỡng.', 'Metabolism needs nutrients.']]]),
 TF(['Vi khuẩn trong thức ăn cứ 20 phút phân chia 1 lần (điều kiện ấm).', 'Bacteria in warm food divide every 20 minutes.'], [
  [['Sau 40 phút từ 1 vi khuẩn có 4 vi khuẩn.', 'After 40 min: 4 bacteria.'], true, 'H', ['2 lần: 4.', '2 divisions: 4.']],
  [['Sau 2 giờ từ 1 vi khuẩn có 64 vi khuẩn.', 'After 2 h: 64.'], true, 'V', ['6 lần: 2⁶ = 64.', '6 divisions: 64.']],
  [['Để thức ăn trong tủ lạnh giúp vi khuẩn sinh sản nhanh hơn.', 'The fridge speeds up bacteria.'], false, 'H', ['Nhiệt độ thấp làm chậm.', 'Cold slows them.']],
  [['Số vi khuẩn tăng gấp đôi sau mỗi lần phân chia.', 'Numbers double each division.'], true, 'B', ['Đúng.', 'Correct.']]]),
 TF(['Thằn lằn bị đứt đuôi sau một thời gian mọc lại đuôi mới.', 'A lizard regrows a lost tail.'], [
  [['Đuôi mới mọc nhờ các tế bào lớn lên và phân chia.', 'The new tail grows thanks to cells growing and dividing.'], true, 'H', ['Đúng. Các tế bào ở chỗ đứt lớn lên và phân chia tạo ra tế bào mới.', 'Correct. Cells at the wound grow and divide to make new cells.']],
  [['Đây là ví dụ về thay thế phần cơ thể bị tổn thương.', 'An example of replacing damaged parts.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Tế bào không liên quan đến việc mọc lại đuôi.', 'Cells are unrelated to regrowth.'], false, 'B', ['Sai.', 'False.']],
  [['Tế bào mới hình thành có kích thước nhỏ rồi lớn dần.', 'New cells are small, then grow.'], true, 'B', ['Theo SGK.', 'Textbook.']]]),
 TF(['Sơ đồ: 1 tế bào → lớn lên → phân chia thành 2 → lớn lên → phân chia thành 4.', 'Diagram: 1 cell → grow → 2 → grow → 4.'], [
  [['Giữa hai lần phân chia, tế bào lớn lên.', 'Cells grow between divisions.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Tế bào con mới hình thành lớn hơn tế bào mẹ.', 'New daughter cells are bigger than the parent.'], false, 'H', ['Nhỏ hơn.', 'Smaller.']],
  [['Sau lần phân chia thứ ba sẽ có 8 tế bào.', 'After the third: 8 cells.'], true, 'H', ['2³ = 8.', '2³ = 8.']],
  [['Quá trình này giúp cơ thể đa bào lớn lên.', 'This lets multicellular bodies grow.'], true, 'B', ['Đúng.', 'Correct.']]])
],
sa: [
 SA('B', 'num', '2', ['Một tế bào phân chia 1 lần tạo ra bao nhiêu tế bào con?', 'How many daughter cells from one division?'], ['<b>2</b>.', '<b>2</b>.']),
 SA('H', 'num', '16', ['Từ 1 tế bào, sau 4 lần phân chia tạo ra bao nhiêu tế bào?', 'Cells after 4 divisions from 1?'], ['2⁴ = <b>16</b>.', '<b>16</b>.']),
 SA('H', 'num', '20', ['Từ 5 tế bào, mỗi tế bào phân chia 2 lần. Tổng số tế bào con là bao nhiêu?', '5 cells each divide twice. Total cells?'], ['5 × 4 = <b>20</b>.', '<b>20</b>.']),
 SA('V', 'num', '64', ['Vi khuẩn 20 phút phân chia 1 lần. Sau 2 giờ, từ 1 vi khuẩn tạo ra bao nhiêu vi khuẩn?', 'Divides every 20 min. After 2 h from 1?'], ['6 lần: 2⁶ = <b>64</b>.', '<b>64</b>.']),
 SA('V', 'num', '5', ['Cần bao nhiêu lần phân chia để từ 1 tế bào tạo ra 32 tế bào?', 'How many divisions from 1 to 32 cells?'], ['2⁵ = 32 ⇒ <b>5</b>.', '<b>5</b>.']),
 SA('H', 'num', '512', ['Xem hình động vi khuẩn sinh sản. Nếu tiếp tục, sau 9 lần phân chia từ 1 vi khuẩn có bao nhiêu vi khuẩn?', 'Watch the bacteria. After 9 divisions from 1?'], ['2⁹ = <b>512</b>.', '<b>512</b>.'], { k: 'anim_vk', video: true })
]};

BANKS.B21 = {
mc: [
 MC('B', ['Lớp tế bào dùng làm tiêu bản ở vảy hành là', 'Which layer is used for the onion slide?'], [['lớp biểu bì mặt trong vảy hành.', 'the inner epidermis of a scale.'], ['rễ hành.', 'the roots.'], ['lá hành khô.', 'dry leaves.'], ['cả củ hành.', 'the whole bulb.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Dụng cụ dùng để lột lớp biểu bì vảy hành là', 'Peel the epidermis using'], [['panh hoặc kim mũi mác.', 'forceps or a mounting needle.'], ['thước kẻ.', 'a ruler.'], ['nhiệt kế.', 'a thermometer.'], ['ống đong.', 'a measuring cylinder.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Trước khi đặt lớp biểu bì lên lam kính cần', 'Before placing the epidermis on the slide,'], [['nhỏ sẵn một giọt nước cất.', 'add a drop of distilled water.'], ['hơ nóng lam kính.', 'heat the slide.'], ['bôi dầu.', 'apply oil.'], ['để lam kính khô hoàn toàn.', 'keep it fully dry.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Đậy lamen bằng cách trượt từ một cạnh để', 'Lower the coverslip from one edge to'], [['tránh tạo bọt khí.', 'avoid air bubbles.'], ['làm vỡ lamen.', 'break it.'], ['nhuộm màu.', 'stain it.'], ['làm nóng mẫu.', 'heat it.']], ['Bọt khí che mẫu vật.', 'Bubbles hide the specimen.']),
 MC('H', ['Giấy thấm dùng để', 'Blotting paper is used to'], [['thấm nước thừa tràn ra ngoài lamen.', 'soak up excess water.'], ['lau thị kính.', 'wipe the eyepiece.'], ['che mắt.', 'cover the eye.'], ['giữ lam kính.', 'hold the slide.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Khi quan sát tiêu bản, nên bắt đầu với vật kính', 'Start observing with the objective'], [['10x.', '10x.'], ['40x.', '40x.'], ['100x.', '100x.'], ['không cần vật kính.', 'none.']], ['Vùng nhìn rộng dễ tìm.', 'Wider field.']),
 MC('H', ['Tế bào trứng cá nên quan sát bằng', 'Fish eggs are best observed with'], [['mắt thường hoặc kính lúp.', 'the naked eye or a magnifier.'], ['kính hiển vi điện tử.', 'an electron microscope.'], ['ống nhòm.', 'binoculars.'], ['kính thiên văn.', 'a telescope.']], ['Tế bào lớn.', 'Large cells.']),
 MC('V', ['Ở tế bào vảy hành quan sát được rõ', 'In onion cells you clearly see'], [['thành tế bào và nhân.', 'walls and nuclei.'], ['lục lạp.', 'chloroplasts.'], ['roi.', 'flagella.'], ['vùng nhân.', 'a nucleoid.']], ['Tế bào nhân thực, có thành.', 'Eukaryotic with walls.']),
 MC('V', ['Tiêu bản có nhiều bọt khí tròn che tế bào. Nguyên nhân có thể là', 'Many round bubbles cover the cells. Likely cause:'], [['đậy lamen không đúng cách.', 'the coverslip was lowered wrongly.'], ['vật kính quá sạch.', 'the lens was too clean.'], ['đèn quá sáng.', 'the lamp was too bright.'], ['vảy hành quá tươi.', 'the onion was too fresh.']], ['Cần trượt lamen từ một cạnh.', 'Lower from one edge.']),
 MC('V', ['Muốn tế bào vảy hành rõ nét hơn ở vật kính 40x, em vặn', 'To sharpen onion cells at 40x, turn the'], [['ốc nhỏ.', 'fine knob.'], ['ốc to thật mạnh.', 'coarse knob hard.'], ['công tắc đèn.', 'lamp switch.'], ['đĩa quay liên tục.', 'nosepiece repeatedly.']], ['Ở vật kính lớn chỉ chỉnh ốc nhỏ.', 'Use the fine knob at high power.']),
 MC('B', ['Mẫu vật trong bài thực hành gồm', 'The specimens in this practical are'], [['củ hành tây và trứng cá.', 'onion bulb and fish eggs.'], ['lá rêu và nấm.', 'moss and fungi.'], ['vi khuẩn và virus.', 'bacteria and viruses.'], ['giun và sán.', 'worms.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Trong hình, số mấy là tiêu bản biểu bì vảy hành (tế bào đa giác xếp sát nhau)?', 'Which shows onion epidermis (packed polygons)?'], [['Số (1).', 'Number (1).'], ['Số (2).', 'Number (2).'], ['Số (3).', 'Number (3).'], ['Số (4).', 'Number (4).']], ['(1) tế bào xếp như viên gạch.', '(1) brick-like cells.'], { k: 'icons4', e: ['🧱', '🫧', '🟣', 'VK'] })
],
tf: [
 TF(['Các bước làm tiêu bản vảy hành của nhóm 1: (a) lột biểu bì; (b) đặt lên lam kính có giọt nước; (c) đậy lamen; (d) thấm nước thừa; (e) quan sát.', 'Group 1 steps: (a) peel; (b) place on slide with water; (c) coverslip; (d) blot; (e) observe.'], [
  [['Thứ tự các bước của nhóm 1 là hợp lí.', 'The order is sensible.'], true, 'H', ['Theo SGK.', 'Textbook.']],
  [['Có thể bỏ giọt nước trên lam kính.', 'The water drop can be skipped.'], false, 'H', ['Mẫu sẽ khô, khó quan sát.', 'It dries out.']],
  [['Quan sát ở vật kính 10x trước rồi 40x.', 'Observe at 10x then 40x.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Lớp biểu bì càng dày càng dễ quan sát.', 'Thicker layers are easier to see.'], false, 'H', ['Phải mỏng để ánh sáng đi qua.', 'Must be thin.']]]),
 TF(['So sánh tế bào vảy hành và tế bào trứng cá.', 'Compare onion cells and fish eggs.'], [
  [['Trứng cá là tế bào lớn.', 'Fish eggs are large cells.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Tế bào vảy hành phải dùng kính hiển vi.', 'Onion cells need a microscope.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Cả hai đều là tế bào nhân thực.', 'Both are eukaryotic.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Tế bào trứng cá có thành tế bào xenlulose.', 'Fish eggs have cellulose walls.'], false, 'H', ['Tế bào động vật không có thành.', 'Animal cells lack walls.']]]),
 TF(['Bạn Lan quan sát ở vật kính 40x nhưng chỉ thấy vùng sáng trắng.', 'At 40x Lan sees only bright white.'], [
  [['Có thể mẫu vật chưa nằm giữa vùng sáng.', 'The specimen may not be centred.'], true, 'H', ['Cần tìm ở 10x trước.', 'Find it at 10x first.']],
  [['Lan nên chuyển về vật kính 10x để tìm mẫu.', 'She should go back to 10x.'], true, 'V', ['Đúng.', 'Correct.']],
  [['Nguyên nhân chắc chắn là kính hỏng.', 'The microscope must be broken.'], false, 'H', ['Chưa chắc.', 'Not necessarily.']],
  [['Vặn ốc nhỏ có thể giúp ảnh rõ hơn khi đã thấy mẫu.', 'The fine knob sharpens once found.'], true, 'B', ['Đúng.', 'Correct.']]]),
 TF(['Bảng thu hoạch: tế bào vảy hành quan sát được thành tế bào, nhân, tế bào chất.', 'Results: onion cells show wall, nucleus, cytoplasm.'], [
  [['Nhân tế bào vảy hành thường nằm sát thành tế bào.', 'The nucleus often lies near the wall.'], true, 'H', ['Do không bào lớn.', 'Large vacuole.']],
  [['Tế bào vảy hành có lục lạp xanh.', 'Onion cells have green chloroplasts.'], false, 'B', ['Không.', 'No.']],
  [['Các tế bào vảy hành xếp sát nhau.', 'Onion cells are packed tightly.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Vẽ lại hình quan sát giúp ghi nhớ cấu tạo tế bào.', 'Drawing helps remember structure.'], true, 'V', ['Đúng.', 'Correct.']]]),
 TF(['An toàn khi thực hành: dùng dao mổ, kim mũi mác, lam kính thuỷ tinh.', 'Safety: scalpels, needles, glass slides.'], [
  [['Cần cẩn thận vì dao mổ sắc.', 'Scalpels are sharp.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Lam kính, lamen dễ vỡ.', 'Slides and coverslips break easily.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Có thể đùa nghịch với kim mũi mác.', 'You may play with needles.'], false, 'B', ['Nguy hiểm.', 'Dangerous.']],
  [['Rửa tay sau khi thực hành.', 'Wash hands afterwards.'], true, 'H', ['Đúng.', 'Correct.']]])
],
sa: [
 SA('B', 'set', '12', ['Vì sao phải quan sát tiêu bản ở vật kính 10x trước rồi mới chuyển sang 40x? (1) Vùng nhìn rộng, dễ tìm thấy mẫu; (2) Dễ lấy nét hơn; (3) Ở 10x ảnh phóng to lớn nhất; (4) Vật kính 40x không dùng được cho mẫu thực vật. Ghi các ý đúng theo thứ tự tăng dần.', 'Why observe at 10x before 40x? (1) Wider field, easy to find the sample; (2) Easier to focus; (3) 10x magnifies most; (4) 40x cannot be used for plant samples. Write the correct numbers in increasing order.'], ['Vật kính 10x có vùng nhìn rộng, dễ tìm mẫu và lấy nét (1), (2) ⇒ <b>12</b>.', '(1), (2) ⇒ <b>12</b>.']),
 SA('H', 'num', '400', ['Thị kính 10x, vật kính 40x. Tế bào vảy hành được phóng to bao nhiêu lần?', 'Eyepiece 10x, objective 40x. Magnification?'], ['<b>400</b>.', '<b>400</b>.']),
 SA('H', 'set', '123', ['Thấy được ở tế bào vảy hành: (1) thành tế bào; (2) nhân; (3) tế bào chất; (4) lục lạp. Ghi số tăng dần.', 'Seen in onion cells: (1) wall; (2) nucleus; (3) cytoplasm; (4) chloroplast. Increasing order.'], ['<b>123</b>.', '<b>123</b>.']),
 SA('V', 'set', '12', ['Vì sao phải lột lớp biểu bì vảy hành thật mỏng? (1) Để ánh sáng xuyên qua được mẫu; (2) Để các tế bào xếp thành một lớp, không chồng lên nhau, dễ quan sát; (3) Để tiêu bản có màu đỏ đẹp hơn; (4) Để tế bào to ra. Ghi các ý đúng theo thứ tự tăng dần.', 'Why must the onion epidermis be very thin? (1) So light can pass through; (2) So cells form one layer and do not overlap; (3) To make it redder; (4) To make the cells bigger. Write the correct numbers in increasing order.'], ['Lớp mỏng cho ánh sáng đi qua (1) và tế bào xếp một lớp (2) ⇒ <b>12</b>.', '(1), (2) ⇒ <b>12</b>.']),
 SA('V', 'num', '100', ['Thị kính 10x, vật kính 10x. Độ phóng đại bằng bao nhiêu?', 'Eyepiece 10x, objective 10x?'], ['<b>100</b>.', '<b>100</b>.']),
 SA('H', 'num', '1', ['Trong hình, số mấy gợi tả các tế bào xếp sát nhau như vảy hành?', 'Which picture suggests tightly packed onion cells?'], ['🧱 (1).', '(1).'], { k: 'icons4', e: ['🧱', '🫧', '🟣', 'VK'] })
]};
Object.assign(BANKS.B18, { mt: [MT(['Ghép tế bào với hình dạng.', 'Match cell to shape.'], [[['Hồng cầu', 'Red cell'], ['Đĩa lõm hai mặt', 'Biconcave disc']], [['Tế bào thần kinh', 'Nerve cell'], ['Hình sao, sợi dài', 'Star with long fibre']], [['Tế bào cơ', 'Muscle cell'], ['Sợi dài, hình thoi', 'Long spindle']], [['Vi khuẩn', 'Bacterium'], ['Que, cầu, xoắn', 'Rod, sphere, spiral']]])], fl: [FL(['Tế bào là đơn vị cơ bản của ___.', 'The cell is the basic unit of ___.'], ['sự sống|cơ thể sống', 'life'])], cl: [CL(['Quan sát bằng gì?', 'Observe with?'], [['Mắt thường', 'Naked eye'], ['Kính hiển vi', 'Microscope']], [[['Trứng cá', 'Fish egg'], 0], [['Tép bưởi', 'Pomelo sac'], 0], [['Vi khuẩn', 'Bacterium'], 1], [['Hồng cầu', 'Red cell'], 1]])] });
Object.assign(BANKS.B19, { mt: [MT(['Ghép thành phần với chức năng.', 'Match part to function.'], [[['Màng tế bào', 'Membrane'], ['Kiểm soát chất ra vào', 'Controls entry and exit']], [['Tế bào chất', 'Cytoplasm'], ['Nơi diễn ra hoạt động sống', 'Where activities happen']], [['Nhân', 'Nucleus'], ['Điều khiển hoạt động sống', 'Controls the cell']], [['Lục lạp', 'Chloroplast'], ['Quang hợp', 'Photosynthesis']]])], cl: [CL(['Nhân sơ hay nhân thực?', 'Prokaryote or eukaryote?'], [['Nhân sơ', 'Prokaryote'], ['Nhân thực', 'Eukaryote']], [[['Vi khuẩn', 'Bacterium'], 0], [['Nấm men', 'Yeast'], 1], [['Cây lúa', 'Rice'], 1], [['Con người', 'Human'], 1]])], fl: [FL(['Tế bào nhân sơ có vật chất di truyền nằm ở vùng ___.', 'In prokaryotes, DNA lies in the ___.'], ['nhân', 'nucleoid'])] });
Object.assign(BANKS.B20, { od: [OD(['Sắp xếp quá trình.', 'Order the process.'], [['Tế bào con mới hình thành, kích thước nhỏ', 'A small new cell forms'], ['Tế bào trao đổi chất, lớn dần', 'It grows by metabolism'], ['Đạt kích thước nhất định', 'Reaches a certain size'], ['Phân chia thành 2 tế bào con', 'Divides into 2']])], fl: [FL(['Sau n lần phân chia, từ 1 tế bào tạo ra 2 mũ ___ tế bào.', 'After n divisions, 1 cell gives 2 to the power ___.'], ['n', 'n'])], ms: [MS(['Ý nghĩa của sinh sản tế bào?', 'Significance of cell division?'], [['Cơ thể lớn lên', 'Body growth'], ['Thay tế bào chết', 'Replacing dead cells'], ['Lành vết thương', 'Healing wounds'], ['Làm cơ thể nhỏ lại', 'Shrinking the body']], [0, 1, 2])] });
Object.assign(BANKS.B21, { od: [OD(['Các bước làm tiêu bản vảy hành.', 'Onion slide steps.'], [['Tách vảy hành, cắt ô vuông 7 – 8 mm', 'Cut a 7 – 8 mm square'], ['Lột lớp biểu bì', 'Peel the epidermis'], ['Đặt lên lam kính có giọt nước', 'Place on a wet slide'], ['Đậy lamen, thấm nước thừa', 'Coverslip, blot'], ['Quan sát 10x rồi 40x', 'Observe 10x then 40x']])], mt: [MT(['Ghép dụng cụ với công dụng.', 'Match tool to use.'], [[['Lamen', 'Coverslip'], ['Đậy lên mẫu vật', 'Covers the specimen']], [['Giấy thấm', 'Blotting paper'], ['Hút nước thừa', 'Absorbs excess water']], [['Kim mũi mác', 'Mounting needle'], ['Lột, tách mẫu', 'Peels the sample']], [['Đĩa petri', 'Petri dish'], ['Đựng trứng cá', 'Holds fish eggs']]])] });
OCHU[5] = {
  tuKhoa: 'TẾBÀO', goiY: 'Đơn vị cơ bản của sự sống (2 từ).',
  hang: [
    ['TẾBÀOCHẤT', 'Nơi diễn ra hầu hết hoạt động sống của tế bào (3 từ).'],
    ['MÀNGTẾBÀO', 'Thành phần bao bọc, kiểm soát các chất ra vào tế bào (3 từ).'],
    ['THÀNHTẾBÀO', 'Lớp vỏ bảo vệ, tạo hình dạng cố định cho tế bào thực vật (3 từ).'],
    ['HỒNGCẦU', 'Tế bào máu hình đĩa lõm hai mặt (2 từ).'],
    ['NHÂNSƠ', 'Loại tế bào chưa có màng nhân, ví dụ vi khuẩn (2 từ).']
  ]
};
