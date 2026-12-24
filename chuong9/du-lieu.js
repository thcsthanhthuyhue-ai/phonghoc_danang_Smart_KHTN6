/* =====================================================================
   CHƯƠNG IX – NĂNG LƯỢNG – ngân hàng câu hỏi song ngữ Việt – Anh
   Bài 46 – 51. Cách viết: MC / TF / SA / MT / FL / MS / OD / CL (xem js/thu-vien.js)
   ===================================================================== */
themChuong({
  so: 9, thuMuc: 'chuong9',
  ten: L('Chương IX. Năng lượng', 'Chapter IX. Energy', 'Chapter IX. Energy'),
  kiemTra: { name: L('Kiểm tra tổng hợp Chương IX', 'Chapter IX review test', 'Chapter IX review test'), desc: L('Câu hỏi trộn từ Bài 46 – 51: năng lượng, các dạng năng lượng, chuyển hoá, hao phí, năng lượng tái tạo, tiết kiệm năng lượng.', 'Questions from Lessons 46 – 51.', 'Questions from Lessons 46 – 51.') },
  bai: [
    { id: 'B46', icon: '⚡', name: L('Bài 46. Năng lượng và sự truyền năng lượng', 'Lesson 46. Energy and energy transfer', 'Lesson 46. Energy'), desc: L('Năng lượng đặc trưng cho khả năng tác dụng lực; truyền năng lượng; nhiên liệu.', 'Energy, transfer, fuels.', 'Energy.'), lab: 'bai46.html' },
    { id: 'B47', icon: '🔆', name: L('Bài 47. Một số dạng năng lượng', 'Lesson 47. Forms of energy', 'Lesson 47. Forms of energy'), desc: L('Động năng, thế năng, nhiệt năng, điện năng, quang năng, hoá năng, năng lượng âm.', 'Kinetic, potential, thermal, electrical, light, chemical, sound.', 'Forms.'), lab: 'bai47.html' },
    { id: 'B48', icon: '🔄', name: L('Bài 48. Sự chuyển hoá năng lượng', 'Lesson 48. Energy conversion', 'Lesson 48. Conversion'), desc: L('Máng trượt chữ U: thế năng ⇄ động năng; định luật bảo toàn năng lượng.', 'U-track: potential ⇄ kinetic; conservation.', 'Conversion.'), lab: 'bai48.html' },
    { id: 'B49', icon: '💡', name: L('Bài 49. Năng lượng hao phí', 'Lesson 49. Wasted energy', 'Lesson 49. Wasted energy'), desc: L('So sánh bóng đèn: năng lượng có ích và hao phí.', 'Compare bulbs: useful and wasted energy.', 'Wasted energy.'), lab: 'bai49.html' },
    { id: 'B50', icon: '☀️', name: L('Bài 50. Năng lượng tái tạo', 'Lesson 50. Renewable energy', 'Lesson 50. Renewables'), desc: L('Pin mặt trời theo giờ và thời tiết; nguồn tái tạo – không tái tạo.', 'Solar panel by hour and weather; renewable vs not.', 'Renewables.'), lab: 'bai50.html' },
    { id: 'B51', icon: '🏠', name: L('Bài 51. Tiết kiệm năng lượng', 'Lesson 51. Saving energy', 'Lesson 51. Saving energy'), desc: L('Ngôi nhà ảo: tắt thiết bị, chọn đèn LED, thói quen tiết kiệm.', 'Virtual house: switch off, LEDs, good habits.', 'Saving energy.'), lab: 'bai51.html' }
  ]
});

BANKS.B46 = {
mc: [
 MC('B', ['Đơn vị đo năng lượng là', 'The unit of energy is'], [['jun (J).', 'the joule (J).'], ['niutơn (N).', 'the newton (N).'], ['kilôgam (kg).', 'the kilogram.'], ['mét (m).', 'the metre.']], ['Kí hiệu J.', 'Symbol J.']),
 MC('B', ['Vật có năng lượng khi', 'An object has energy when'], [['vật có khả năng tác dụng lực hoặc làm nóng vật khác.', 'it can exert a force or heat things.'], ['vật đứng yên trên bàn và không có gì đặc biệt.', 'it just sits there.'], ['vật có màu đỏ.', 'it is red.'], ['vật nhỏ.', 'it is small.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Chất nào sau đây là nhiên liệu?', 'Which is a fuel?'], [['Xăng.', 'Petrol.'], ['Nước.', 'Water.'], ['Cát.', 'Sand.'], ['Muối ăn.', 'Salt.']], ['Đốt cháy toả nhiệt.', 'Burns, releases heat.']),
 MC('B', ['Khi đun nước bằng bếp, năng lượng được truyền', 'When boiling water on a stove, energy passes'], [['từ ngọn lửa sang nồi và nước.', 'from the flame to the pot and water.'], ['từ nước sang ngọn lửa.', 'from water to flame.'], ['không truyền đi đâu.', 'nowhere.'], ['từ nước ra nồi rồi biến mất.', 'and disappears.']], ['Nước nóng lên.', 'Water heats up.']),
 MC('H', ['Quả bóng đang lăn va vào chai nhựa làm chai đổ. Điều này cho thấy', 'A rolling ball knocks over a bottle. This shows'], [['quả bóng truyền năng lượng cho chai.', 'the ball transfers energy to the bottle.'], ['chai truyền năng lượng cho bóng.', 'the bottle gives energy to the ball.'], ['không có năng lượng.', 'there is no energy.'], ['năng lượng tự sinh ra.', 'energy appears from nothing.']], ['Truyền năng lượng.', 'Transfer.']),
 MC('H', ['Than, củi, xăng, dầu, khí gas được gọi chung là', 'Coal, wood, petrol, oil, gas are called'], [['nhiên liệu.', 'fuels.'], ['vật liệu xây dựng.', 'building materials.'], ['lương thực.', 'staple foods.'], ['kim loại.', 'metals.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Cơ thể người lấy năng lượng để hoạt động chủ yếu từ', 'People get energy for activity mainly from'], [['thức ăn.', 'food.'], ['ánh đèn.', 'lamp light.'], ['quần áo.', 'clothes.'], ['nước lạnh.', 'cold water.']], ['Thức ăn cung cấp năng lượng.', 'Food.']),
 MC('H', ['Gió thổi làm quay cánh quạt của tua-bin gió. Năng lượng được truyền từ', 'Wind turns a turbine. Energy passes from'], [['không khí chuyển động sang cánh quạt.', 'moving air to the blades.'], ['cánh quạt sang gió.', 'blades to wind.'], ['đất sang gió.', 'ground to wind.'], ['không có truyền năng lượng.', 'no transfer.']], ['Gió có năng lượng.', 'Wind carries energy.']),
 MC('V', ['Mỗi gia đình nên chọn nhiên liệu đun nấu sao cho', 'A family should choose cooking fuel that'], [['cháy tốt, toả nhiều nhiệt, ít gây ô nhiễm và an toàn.', 'burns well, gives much heat, pollutes little and is safe.'], ['khói càng nhiều càng tốt.', 'makes lots of smoke.'], ['khó cháy.', 'hardly burns.'], ['đắt nhất.', 'is the most expensive.']], ['Tiêu chí chọn nhiên liệu.', 'Criteria.']),
 MC('V', ['Đặt cốc nước nóng vào chậu nước lạnh, sau một lúc', 'Put a cup of hot water in cold water. Later'], [['nước trong cốc nguội đi, nước trong chậu ấm lên.', 'the cup cools and the bowl warms.'], ['cốc nóng hơn.', 'the cup gets hotter.'], ['chậu lạnh hơn.', 'the bowl gets colder.'], ['không có gì thay đổi.', 'nothing changes.']], ['Năng lượng nhiệt truyền từ nóng sang lạnh.', 'Heat flows hot → cold.']),
 MC('V', ['Đun bếp than trong phòng kín có thể gây ngộ độc vì', 'Burning charcoal in a closed room is dangerous because'], [['thiếu oxygen, tạo ra khí carbon monoxide độc.', 'it makes toxic carbon monoxide with little oxygen.'], ['than quá lạnh.', 'charcoal is too cold.'], ['than tạo ra nước.', 'it makes water.'], ['không có nguy hiểm gì.', 'it is safe.']], ['An toàn khi dùng nhiên liệu.', 'Fuel safety.']),
 MC('H', ['Trong hình, chất số mấy là nhiên liệu?', 'Which one is a fuel?'], [['Số (2).', 'Number (2).'], ['Số (1).', 'Number (1).'], ['Số (3).', 'Number (3).'], ['Số (4).', 'Number (4).']], ['Củi gỗ.', 'Firewood.'], { k: 'icons4', e: ['💧', '🪵', '🧂', '🪨'] })
],
tf: [
 TF(['Bạn Hà đun nước bằng bếp gas: lửa cháy, nồi nóng lên, nước sôi.', 'Ha boils water on a gas stove.'], [
  [['Gas là nhiên liệu.', 'Gas is a fuel.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Năng lượng truyền từ ngọn lửa sang nồi nước.', 'Energy passes from flame to pot.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Nước sôi vì nước tự sinh ra năng lượng.', 'Water boils by making its own energy.'], false, 'H', ['Nhận năng lượng từ lửa.', 'From the flame.']],
  [['Cần mở cửa thông thoáng khi đun nấu.', 'Ventilate while cooking.'], true, 'V', ['An toàn.', 'Safety.']]]),
 TF(['Năng lượng.', 'Energy.'], [
  [['Năng lượng có đơn vị là jun.', 'Energy is measured in joules.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Vật có năng lượng có thể tác dụng lực lên vật khác.', 'An energetic object can exert forces.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Năng lượng có thể truyền từ vật này sang vật khác.', 'Energy can pass between objects.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Năng lượng có đơn vị là niutơn.', 'Energy is in newtons.'], false, 'B', ['J.', 'J.']]]),
 TF(['Một số nhiên liệu: than, củi, xăng, dầu hoả, khí gas, cồn.', 'Fuels: coal, wood, petrol, kerosene, gas, alcohol.'], [
  [['Xăng là nhiên liệu lỏng.', 'Petrol is liquid fuel.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Khí gas là nhiên liệu khí.', 'Gas is gaseous fuel.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Than là nhiên liệu rắn.', 'Coal is solid fuel.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Đốt nhiên liệu không gây ô nhiễm môi trường.', 'Burning fuels causes no pollution.'], false, 'H', ['Có khói, khí thải.', 'Smoke and emissions.']]]),
 TF(['Thả quả bóng từ trên cao rơi xuống đè lên đám cát, tạo thành một vết lõm.', 'A ball dropped onto sand makes a dent.'], [
  [['Quả bóng đang rơi có năng lượng.', 'The falling ball has energy.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Quả bóng truyền năng lượng cho cát.', 'It transfers energy to the sand.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Thả từ càng cao, vết lõm càng sâu.', 'Higher drop, deeper dent.'], true, 'V', ['Năng lượng lớn hơn.', 'More energy.']],
  [['Vết lõm không liên quan đến năng lượng.', 'The dent has nothing to do with energy.'], false, 'H', ['Có liên quan.', 'It does.']]]),
 TF(['Năng lượng trong đời sống.', 'Energy in daily life.'], [
  [['Thức ăn cung cấp năng lượng cho cơ thể.', 'Food gives the body energy.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Ánh sáng Mặt Trời cung cấp năng lượng cho cây quang hợp.', 'Sunlight powers photosynthesis.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Pin cung cấp năng lượng cho đèn pin.', 'Batteries power a torch.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Xe máy chạy không cần năng lượng.', 'Motorbikes need no energy.'], false, 'H', ['Cần xăng hoặc điện.', 'Petrol or electricity.']]])
],
sa: [
 SA('B', 'num', '2', ['Trong hình, chất số mấy là nhiên liệu?', 'Which is a fuel?'], ['Củi: <b>2</b>.', '<b>2</b>.'], { k: 'icons4', e: ['💧', '🪵', '🧂', '🪨'] }),
 SA('B', 'set', '124', ['Chất nào là nhiên liệu: (1) than; (2) xăng; (3) nước; (4) khí gas? Ghi các số tăng dần.', 'Fuels: (1) coal (2) petrol (3) water (4) gas.'], ['<b>124</b>.', '<b>124</b>.']),
 SA('H', 'num', '1', ['Đơn vị năng lượng: (1) J; (2) N; (3) kg. Chọn số đúng.', 'Energy unit: (1) J (2) N (3) kg.'], ['<b>1</b>.', '<b>1</b>.']),
 SA('H', 'num', '2', ['Đặt cốc nước nóng vào chậu nước lạnh. Năng lượng nhiệt truyền: (1) từ chậu sang cốc; (2) từ cốc sang chậu.', 'Heat flows (1) bowl → cup (2) cup → bowl.'], ['<b>2</b>.', '<b>2</b>.']),
 SA('V', 'set', '134', ['Tiêu chí chọn nhiên liệu đun nấu: (1) toả nhiều nhiệt; (2) sinh nhiều khói; (3) ít gây ô nhiễm; (4) an toàn, dễ dùng. Ghi các số tăng dần.', 'Choosing a fuel: (1) much heat (2) much smoke (3) low pollution (4) safe and easy.'], ['<b>134</b>.', '<b>134</b>.']),
 SA('V', 'set', '13', ['Việc làm an toàn khi dùng bếp gas: (1) khoá van gas sau khi nấu; (2) để bình gas cạnh bếp đang cháy; (3) ngửi thấy mùi gas thì mở cửa, không bật điện; (4) cho trẻ nhỏ tự bật bếp. Ghi các số tăng dần.', 'Gas safety: (1) close valve (2) cylinder by flame (3) smell gas → open windows, no switches (4) let toddlers light it.'], ['<b>13</b>.', '<b>13</b>.'])
]};

BANKS.B47 = {
mc: [
 MC('B', ['Năng lượng của vật đang chuyển động gọi là', 'Energy of a moving object is'], [['động năng.', 'kinetic energy.'], ['thế năng.', 'potential energy.'], ['quang năng.', 'light energy.'], ['hoá năng.', 'chemical energy.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Quả táo treo trên cành cây có', 'An apple hanging on a branch has'], [['thế năng hấp dẫn.', 'gravitational potential energy.'], ['động năng.', 'kinetic energy.'], ['điện năng.', 'electrical energy.'], ['năng lượng âm.', 'sound energy.']], ['Ở độ cao so với mặt đất.', 'Height above ground.']),
 MC('B', ['Ánh sáng từ bóng đèn mang', 'Light from a bulb carries'], [['quang năng (năng lượng ánh sáng).', 'light energy.'], ['thế năng.', 'potential energy.'], ['hoá năng.', 'chemical energy.'], ['động năng.', 'kinetic energy.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Năng lượng dự trữ trong thức ăn, nhiên liệu, pin là', 'Energy stored in food, fuel, batteries is'], [['hoá năng.', 'chemical energy.'], ['động năng.', 'kinetic energy.'], ['quang năng.', 'light energy.'], ['năng lượng âm.', 'sound energy.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Lò xo bị nén có', 'A compressed spring has'], [['thế năng đàn hồi.', 'elastic potential energy.'], ['quang năng.', 'light energy.'], ['điện năng.', 'electrical energy.'], ['không có năng lượng.', 'no energy.']], ['Vật bị biến dạng đàn hồi.', 'Elastic deformation.']),
 MC('H', ['Tiếng trống vang lên mang', 'A drumbeat carries'], [['năng lượng âm.', 'sound energy.'], ['thế năng.', 'potential energy.'], ['hoá năng.', 'chemical energy.'], ['điện năng.', 'electrical energy.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Hai xe giống nhau chạy cùng tốc độ, xe chở nặng hơn có động năng', 'Two cars at the same speed; the heavier one has'], [['lớn hơn.', 'more kinetic energy.'], ['nhỏ hơn.', 'less.'], ['bằng nhau.', 'the same.'], ['bằng 0.', 'zero.']], ['Khối lượng lớn hơn.', 'More mass.']),
 MC('H', ['Dòng điện chạy qua quạt điện cung cấp', 'Current through a fan supplies'], [['điện năng.', 'electrical energy.'], ['quang năng.', 'light energy.'], ['hoá năng.', 'chemical energy.'], ['thế năng.', 'potential energy.']], ['Năng lượng điện.', 'Electricity.']),
 MC('V', ['Cùng một hòn đá, đặt ở vị trí nào thì thế năng hấp dẫn lớn nhất?', 'Same stone: where is its potential energy largest?'], [['Trên nóc nhà cao tầng.', 'On a tall roof.'], ['Trên mặt bàn.', 'On a table.'], ['Trên mặt đất.', 'On the ground.'], ['Dưới hố.', 'In a pit.']], ['Càng cao thế năng càng lớn.', 'Higher = more.']),
 MC('V', ['Bếp điện đang đun nước: nước nóng lên có thêm', 'An electric stove heats water. The water gains'], [['nhiệt năng.', 'thermal energy.'], ['thế năng đàn hồi.', 'elastic energy.'], ['năng lượng âm.', 'sound energy.'], ['quang năng.', 'light energy.']], ['Năng lượng nhiệt.', 'Heat.']),
 MC('V', ['Mũi tên được bắn đi nhờ dây cung bị kéo căng. Trước khi bắn, cung có', 'A drawn bow, before release, has'], [['thế năng đàn hồi.', 'elastic potential energy.'], ['quang năng.', 'light energy.'], ['điện năng.', 'electrical energy.'], ['năng lượng âm.', 'sound energy.']], ['Dây cung biến dạng.', 'Deformed string.']),
 MC('H', ['Trong hình, vật số mấy phát ra năng lượng âm?', 'Which gives out sound energy?'], [['Số (3).', 'Number (3).'], ['Số (1).', 'Number (1).'], ['Số (2).', 'Number (2).'], ['Số (4).', 'Number (4).']], ['Cái trống.', 'The drum.'], { k: 'icons4', e: ['💡', '🔋', '🥁', '🍞'] })
],
tf: [
 TF(['Chiếc xe đồ chơi chạy bằng pin, có đèn sáng và phát nhạc.', 'A battery toy car with lights and music.'], [
  [['Pin có hoá năng.', 'The battery stores chemical energy.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Xe đang chạy có động năng.', 'The moving car has kinetic energy.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Đèn sáng phát ra quang năng.', 'The lamp gives light energy.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Tiếng nhạc là thế năng đàn hồi.', 'The music is elastic energy.'], false, 'H', ['Năng lượng âm.', 'Sound.']]]),
 TF(['Thế năng.', 'Potential energy.'], [
  [['Vật ở càng cao thì thế năng hấp dẫn càng lớn.', 'Higher = more potential energy.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Cùng độ cao, vật nặng hơn có thế năng lớn hơn.', 'Same height, heavier = more.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Lò xo bị nén có thế năng đàn hồi.', 'A compressed spring has elastic energy.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Vật nằm trên mặt đất luôn có thế năng lớn nhất.', 'Objects on the ground have the most.'], false, 'B', ['Nhỏ nhất (chọn mặt đất làm mốc).', 'Least.']]]),
 TF(['Động năng.', 'Kinetic energy.'], [
  [['Vật đứng yên có động năng bằng 0.', 'A still object has zero KE.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Vật chuyển động càng nhanh, động năng càng lớn.', 'Faster = more KE.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Gió thổi có động năng.', 'Wind has KE.'], true, 'H', ['Không khí chuyển động.', 'Moving air.']],
  [['Xe tải đứng yên có động năng lớn hơn xe đạp đang chạy.', 'A parked truck has more KE than a moving bike.'], false, 'V', ['Đứng yên: 0.', 'Zero.']]]),
 TF(['Các dạng năng lượng trong bữa sáng: nồi cơm điện nấu cơm, đèn chiếu sáng, đài phát tin tức.', 'Breakfast: rice cooker, lamp, radio.'], [
  [['Nồi cơm điện nhận điện năng.', 'The cooker uses electricity.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Cơm chín, nóng có nhiệt năng.', 'Hot rice has thermal energy.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Đài phát ra năng lượng âm.', 'The radio gives sound energy.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Cơm ăn vào cung cấp quang năng cho cơ thể.', 'Rice gives the body light energy.'], false, 'H', ['Hoá năng.', 'Chemical.']]]),
 TF(['Thác nước đổ từ trên cao xuống.', 'A waterfall.'], [
  [['Nước ở đỉnh thác có thế năng.', 'Water at the top has PE.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Nước đang rơi có động năng.', 'Falling water has KE.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Tiếng thác đổ là năng lượng âm.', 'Its roar is sound energy.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Năng lượng của dòng nước không thể dùng làm quay tua-bin.', 'Moving water cannot turn turbines.'], false, 'V', ['Thuỷ điện.', 'Hydropower.']]])
],
sa: [
 SA('B', 'num', '3', ['Trong hình, vật số mấy phát ra năng lượng âm?', 'Which gives sound energy?'], ['Trống: <b>3</b>.', '<b>3</b>.'], { k: 'icons4', e: ['💡', '🔋', '🥁', '🍞'] }),
 SA('B', 'num', '1', ['Xe đang chạy có: (1) động năng; (2) thế năng đàn hồi; (3) quang năng.', 'A moving car has (1) KE (2) elastic (3) light.'], ['<b>1</b>.', '<b>1</b>.']),
 SA('H', 'set', '134', ['Vật có hoá năng: (1) thức ăn; (2) ánh sáng; (3) pin; (4) xăng. Ghi các số tăng dần.', 'Chemical energy: (1) food (2) light (3) battery (4) petrol.'], ['<b>134</b>.', '<b>134</b>.']),
 SA('H', 'num', '3', ['Cùng một quả bóng ở: (1) mặt đất; (2) mặt bàn; (3) nóc tủ. Vị trí số mấy có thế năng hấp dẫn lớn nhất?', 'Ball on (1) floor (2) table (3) wardrobe. Most PE?'], ['<b>3</b>.', '<b>3</b>.']),
 SA('V', 'set', '24', ['Vật có thế năng đàn hồi: (1) quả bóng nằm yên trên sàn; (2) lò xo bị nén; (3) nước chảy; (4) dây cung đang kéo căng. Ghi các số tăng dần.', 'Elastic energy: (1) ball at rest (2) compressed spring (3) running water (4) drawn bow.'], ['<b>24</b>.', '<b>24</b>.']),
 SA('V', 'num', '2', ['Hai quả bóng giống nhau lăn trên sân: quả (1) lăn chậm, quả (2) lăn nhanh. Quả số mấy có động năng lớn hơn?', 'Two same balls: (1) slow (2) fast. More KE?'], ['<b>2</b>.', '<b>2</b>.'])
]};

BANKS.B48 = {
mc: [
 MC('B', ['Định luật bảo toàn năng lượng: năng lượng không tự sinh ra cũng không tự mất đi, nó chỉ', 'Conservation of energy: energy is not created or destroyed, it only'], [['chuyển hoá từ dạng này sang dạng khác, hoặc truyền từ vật này sang vật khác.', 'changes form or passes between objects.'], ['biến mất khi vật dừng lại.', 'vanishes when things stop.'], ['tăng lên mãi.', 'keeps increasing.'], ['chỉ có ở Mặt Trời.', 'exists only in the Sun.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Quả bóng rơi từ trên cao xuống: thế năng', 'A falling ball: potential energy'], [['chuyển hoá dần thành động năng.', 'changes into kinetic energy.'], ['tăng lên.', 'increases.'], ['chuyển thành điện năng.', 'becomes electricity.'], ['không thay đổi.', 'stays the same.']], ['Càng xuống thấp càng nhanh.', 'Lower, faster.']),
 MC('B', ['Bóng đèn điện chuyển hoá điện năng chủ yếu thành', 'A lamp converts electricity mainly into'], [['quang năng và nhiệt năng.', 'light and heat.'], ['động năng.', 'kinetic energy.'], ['hoá năng.', 'chemical energy.'], ['thế năng.', 'potential energy.']], ['Sáng và nóng.', 'Light and heat.']),
 MC('B', ['Quạt điện chuyển hoá điện năng chủ yếu thành', 'A fan converts electricity mainly into'], [['động năng của cánh quạt.', 'kinetic energy of the blades.'], ['quang năng.', 'light.'], ['hoá năng.', 'chemical energy.'], ['thế năng.', 'potential energy.']], ['Cánh quạt quay.', 'Blades spin.']),
 MC('H', ['Trong nhà máy thuỷ điện, năng lượng của nước được chuyển hoá thành', 'A hydro plant turns water energy into'], [['điện năng.', 'electricity.'], ['hoá năng.', 'chemical energy.'], ['quang năng.', 'light.'], ['năng lượng âm.', 'sound.']], ['Nước làm quay tua-bin, máy phát điện.', 'Turbine → generator.']),
 MC('H', ['Khi xoa hai bàn tay vào nhau, tay ấm lên. Động năng đã chuyển hoá thành', 'Rubbing hands warms them. KE becomes'], [['nhiệt năng.', 'thermal energy.'], ['quang năng.', 'light.'], ['điện năng.', 'electricity.'], ['hoá năng.', 'chemical energy.']], ['Ma sát sinh nhiệt.', 'Friction heats.']),
 MC('H', ['Pin mặt trời chuyển hoá', 'A solar panel converts'], [['quang năng thành điện năng.', 'light into electricity.'], ['điện năng thành quang năng.', 'electricity into light.'], ['hoá năng thành động năng.', 'chemical into kinetic.'], ['nhiệt năng thành hoá năng.', 'heat into chemical.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Viên bi lăn từ đỉnh máng chữ U xuống đáy rồi lên phía bên kia. Ở đáy máng, viên bi có', 'A marble rolls down a U-track. At the bottom it has'], [['động năng lớn nhất.', 'the most kinetic energy.'], ['thế năng lớn nhất.', 'the most potential energy.'], ['động năng bằng 0.', 'zero KE.'], ['không có năng lượng.', 'no energy.']], ['Thấp nhất, nhanh nhất.', 'Lowest, fastest.']),
 MC('V', ['Viên bi lăn trong máng chữ U lên phía bên kia không cao bằng lúc thả. Lí do là', 'The marble rises less high on the other side because'], [['một phần năng lượng chuyển hoá thành nhiệt do ma sát.', 'some energy turns into heat by friction.'], ['năng lượng tự mất đi.', 'energy just disappears.'], ['viên bi nhẹ đi.', 'it gets lighter.'], ['máng chữ U bị lệch.', 'the track is crooked.']], ['Năng lượng vẫn bảo toàn.', 'Energy is still conserved.']),
 MC('V', ['Khi bạn đạp xe, năng lượng chuyển hoá theo thứ tự', 'Cycling converts energy as'], [['hoá năng (thức ăn) → động năng (xe chuyển động).', 'chemical (food) → kinetic.'], ['quang năng → hoá năng.', 'light → chemical.'], ['điện năng → âm.', 'electric → sound.'], ['động năng → hoá năng.', 'kinetic → chemical.']], ['Cơ thể dùng năng lượng từ thức ăn.', 'From food.']),
 MC('V', ['Đèn pin sáng: chuỗi chuyển hoá năng lượng đúng là', 'Torch: the correct chain is'], [['hoá năng (pin) → điện năng → quang năng.', 'chemical → electrical → light.'], ['quang năng → điện năng → hoá năng.', 'light → electrical → chemical.'], ['động năng → hoá năng.', 'kinetic → chemical.'], ['âm → điện năng.', 'sound → electrical.']], ['Pin → dòng điện → ánh sáng.', 'Battery → current → light.']),
 MC('H', ['Trong hình, thiết bị số mấy chuyển hoá điện năng chủ yếu thành năng lượng âm?', 'Which turns electricity mainly into sound?'], [['Số (2).', 'Number (2).'], ['Số (1).', 'Number (1).'], ['Số (3).', 'Number (3).'], ['Số (4).', 'Number (4).']], ['Loa.', 'Speaker.'], { k: 'icons4', e: ['💡', '🔊', '🪭', '🍳'] })
],
tf: [
 TF(['Thả viên bi từ đỉnh A của máng chữ U, bi lăn xuống đáy B rồi lên C phía bên kia.', 'Marble from A down to B then up to C.'], [
  [['Từ A đến B, thế năng chuyển hoá thành động năng.', 'A → B: PE → KE.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Tại B, động năng lớn nhất.', 'KE is greatest at B.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Từ B đến C, động năng chuyển hoá thành thế năng.', 'B → C: KE → PE.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Điểm C cao hơn điểm A.', 'C is higher than A.'], false, 'V', ['Thấp hơn vì ma sát.', 'Lower due to friction.']]]),
 TF(['Định luật bảo toàn năng lượng.', 'Conservation of energy.'], [
  [['Năng lượng không tự sinh ra, không tự mất đi.', 'Energy is neither created nor destroyed.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Năng lượng có thể chuyển hoá từ dạng này sang dạng khác.', 'It can change form.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Có thể chế tạo máy chạy mãi không cần cung cấp năng lượng.', 'A machine can run forever without energy input.'], false, 'V', ['Trái định luật.', 'Violates the law.']],
  [['Năng lượng có thể truyền từ vật này sang vật khác.', 'It can pass between objects.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Một số thiết bị điện trong nhà.', 'Home appliances.'], [
  [['Bàn là: điện năng → nhiệt năng.', 'Iron: electric → heat.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Quạt: điện năng → động năng.', 'Fan: electric → kinetic.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Loa: điện năng → năng lượng âm.', 'Speaker: electric → sound.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Nồi cơm điện: điện năng → quang năng là chủ yếu.', 'Rice cooker: mainly light.'], false, 'H', ['Chủ yếu nhiệt năng.', 'Mainly heat.']]]),
 TF(['Nhà máy thuỷ điện: nước từ hồ cao chảy xuống làm quay tua-bin, máy phát tạo ra điện.', 'Hydro: water falls, turns turbine, generator makes electricity.'], [
  [['Nước ở hồ cao có thế năng.', 'High water has PE.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Nước chảy xuống: thế năng → động năng.', 'Falling: PE → KE.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Máy phát: động năng → điện năng.', 'Generator: KE → electricity.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Hồ nước càng thấp thì càng tạo ra nhiều điện.', 'Lower reservoir gives more power.'], false, 'V', ['Càng cao càng nhiều thế năng.', 'Higher = more PE.']]]),
 TF(['Quả bóng thả rơi xuống sàn rồi nảy lên, mỗi lần nảy thấp hơn lần trước.', 'A dropped ball bounces lower each time.'], [
  [['Khi rơi, thế năng chuyển hoá thành động năng.', 'Falling: PE → KE.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Một phần năng lượng chuyển thành nhiệt và âm khi chạm sàn.', 'Some becomes heat and sound on impact.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Năng lượng của quả bóng bị mất hẳn, không đi đâu cả.', 'Its energy just vanishes.'], false, 'V', ['Chuyển sang dạng khác.', 'Changes form.']],
  [['Quả bóng cuối cùng sẽ nằm yên trên sàn.', 'Eventually it rests.'], true, 'H', ['Đúng.', 'Correct.']]])
],
sa: [
 SA('B', 'num', '2', ['Trong hình, thiết bị số mấy chuyển điện năng chủ yếu thành năng lượng âm?', 'Which turns electricity into sound?'], ['Loa: <b>2</b>.', '<b>2</b>.'], { k: 'icons4', e: ['💡', '🔊', '🪭', '🍳'] }),
 SA('B', 'num', '1', ['Quả táo rơi: (1) thế năng → động năng; (2) động năng → thế năng.', 'Falling apple: (1) PE → KE (2) KE → PE.'], ['<b>1</b>.', '<b>1</b>.']),
 SA('H', 'num', '2', ['Viên bi trong máng chữ U: (1) đỉnh A; (2) đáy B; (3) điểm C ở lưng chừng. Ở vị trí số mấy bi chạy nhanh nhất?', 'U-track: (1) top A (2) bottom B (3) midway C. Fastest?'], ['<b>2</b>.', '<b>2</b>.']),
 SA('H', 'set', '14', ['Thiết bị chuyển điện năng chủ yếu thành nhiệt năng: (1) bàn là; (2) quạt; (3) loa; (4) ấm siêu tốc. Ghi các số tăng dần.', 'Mainly heat: (1) iron (2) fan (3) speaker (4) electric kettle.'], ['<b>14</b>.', '<b>14</b>.']),
 SA('V', 'num', '3', ['Chuỗi chuyển hoá của đèn pin: (1) quang → điện → hoá; (2) điện → hoá → quang; (3) hoá → điện → quang.', 'Torch chain: (1) light→elec→chem (2) elec→chem→light (3) chem→elec→light.'], ['<b>3</b>.', '<b>3</b>.']),
 SA('V', 'num', '1', ['Bạn Nam nói: "Viên bi lăn trong máng chữ U lên không cao bằng lúc thả vì một phần năng lượng chuyển thành nhiệt do ma sát". Ghi 1 nếu đúng, 0 nếu sai.', '"The marble rises less because friction turns some energy into heat." 1 = true, 0 = false.'], ['Đúng: <b>1</b>.', '<b>1</b>.'])
]};

BANKS.B49 = {
mc: [
 MC('B', ['Năng lượng hao phí là phần năng lượng', 'Wasted energy is energy that'], [['không được sử dụng cho mục đích mong muốn.', 'is not used for the intended purpose.'], ['được dùng đúng mục đích.', 'is used as intended.'], ['tự sinh ra.', 'creates itself.'], ['không bao giờ có.', 'never exists.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Với bóng đèn, năng lượng có ích là', 'For a lamp the useful energy is'], [['quang năng (ánh sáng).', 'light.'], ['nhiệt năng làm nóng bóng.', 'heat warming the bulb.'], ['năng lượng âm.', 'sound.'], ['động năng.', 'kinetic energy.']], ['Mục đích chiếu sáng.', 'Purpose: lighting.']),
 MC('B', ['Với quạt điện, năng lượng hao phí chủ yếu là', 'For a fan, wasted energy is mainly'], [['nhiệt năng làm nóng động cơ và tiếng ồn.', 'heat in the motor and noise.'], ['động năng của cánh quạt.', 'blade motion.'], ['gió mát.', 'cool breeze.'], ['điện năng.', 'electricity.']], ['Không phục vụ mục đích làm mát.', 'Not useful.']),
 MC('B', ['Năng lượng toàn phần cung cấp cho thiết bị bằng', 'Total energy supplied equals'], [['năng lượng có ích cộng năng lượng hao phí.', 'useful plus wasted energy.'], ['chỉ năng lượng có ích.', 'useful only.'], ['chỉ năng lượng hao phí.', 'wasted only.'], ['năng lượng có ích trừ hao phí.', 'useful minus wasted.']], ['Bảo toàn năng lượng.', 'Conservation.']),
 MC('H', ['Đèn dây tóc và đèn LED cùng sáng như nhau. Đèn nào hao phí ít hơn?', 'Filament bulb vs LED, same brightness. Less waste?'], [['Đèn LED.', 'The LED.'], ['Đèn dây tóc.', 'The filament bulb.'], ['Như nhau.', 'Same.'], ['Không so sánh được.', 'Cannot say.']], ['LED ít nóng hơn.', 'LED runs cooler.']),
 MC('H', ['Sờ vào bóng đèn dây tóc đang sáng thấy rất nóng, chứng tỏ', 'A lit filament bulb is very hot. This shows'], [['nhiều điện năng chuyển thành nhiệt năng hao phí.', 'much electricity becomes wasted heat.'], ['bóng đèn tiết kiệm năng lượng.', 'it saves energy.'], ['không có hao phí.', 'no waste.'], ['bóng đèn tạo ra năng lượng.', 'it creates energy.']], ['Hao phí nhiều.', 'High waste.']),
 MC('H', ['Ô tô chạy, năng lượng hao phí xuất hiện ở dạng', 'In a moving car, wasted energy appears as'], [['nhiệt (động cơ nóng) và âm (tiếng ồn).', 'heat (hot engine) and noise.'], ['động năng của xe.', 'the car\'s motion.'], ['ánh sáng đèn pha.', 'headlights.'], ['hoá năng của xăng.', 'chemical energy of petrol.']], ['Không phục vụ việc chạy.', 'Not useful.']),
 MC('H', ['Để giảm năng lượng hao phí do ma sát trong máy, người ta', 'To cut friction losses in a machine we'], [['tra dầu mỡ, dùng ổ bi.', 'oil it and use bearings.'], ['làm nhám các bộ phận.', 'roughen the parts.'], ['cho máy chạy liên tục không nghỉ.', 'run it non-stop.'], ['tháo dầu ra.', 'drain the oil.']], ['Giảm ma sát.', 'Less friction.']),
 MC('V', ['Bóng đèn nhận 100 J điện năng, phát ra 20 J quang năng. Năng lượng hao phí là', 'A lamp gets 100 J and gives 20 J light. Wasted:'], [['80 J.', '80 J.'], ['20 J.', '20 J.'], ['120 J.', '120 J.'], ['100 J.', '100 J.']], ['100 − 20 = 80 J.', '80 J.']),
 MC('V', ['Gia đình muốn thay đèn để giảm hao phí. Nên chọn', 'To cut waste, a family should choose'], [['đèn LED.', 'LED lamps.'], ['đèn dây tóc công suất lớn.', 'high-power filament bulbs.'], ['bật nhiều đèn cùng lúc.', 'more lamps at once.'], ['đèn cũ đã yếu.', 'old weak bulbs.']], ['Hiệu quả hơn.', 'More efficient.']),
 MC('V', ['Bạn Lan nói: "Năng lượng hao phí là năng lượng bị mất đi hoàn toàn". Nhận xét đúng là', 'Lan: "Wasted energy disappears completely." Comment:'], [['Sai; năng lượng hao phí chuyển thành dạng không mong muốn (thường là nhiệt).', 'Wrong: it becomes unwanted forms (usually heat).'], ['Đúng hoàn toàn.', 'Fully right.'], ['Sai vì không có hao phí.', 'Wrong: there is no waste.'], ['Đúng với mọi máy.', 'Right for all machines.']], ['Bảo toàn năng lượng.', 'Conservation.']),
 MC('H', ['Trong hình, thiết bị số mấy có năng lượng có ích là nhiệt năng?', 'Which device\'s useful energy is heat?'], [['Số (4).', 'Number (4).'], ['Số (1).', 'Number (1).'], ['Số (2).', 'Number (2).'], ['Số (3).', 'Number (3).']], ['Bếp: mục đích làm nóng.', 'Cooker heats.'], { k: 'icons4', e: ['💡', '🪭', '📺', '🍳'] })
],
tf: [
 TF(['So sánh 3 bóng đèn cùng nhận 100 J điện năng: đèn dây tóc phát 5 J ánh sáng, đèn compact 20 J, đèn LED 40 J.', 'Three bulbs, 100 J each: filament 5 J light, CFL 20 J, LED 40 J.'], [
  [['Đèn LED cho nhiều ánh sáng nhất.', 'LED gives most light.'], true, 'B', ['40 J.', '40 J.']],
  [['Đèn dây tóc hao phí 95 J.', 'Filament wastes 95 J.'], true, 'H', ['100 − 5.', '95 J.']],
  [['Đèn compact hao phí ít hơn đèn LED.', 'CFL wastes less than LED.'], false, 'H', ['80 J > 60 J.', 'No.']],
  [['Nên dùng đèn LED để tiết kiệm điện.', 'Use LEDs to save electricity.'], true, 'V', ['Đúng.', 'Correct.']]]),
 TF(['Năng lượng có ích và hao phí.', 'Useful and wasted energy.'], [
  [['Quạt: có ích là động năng cánh quạt.', 'Fan: useful is blade motion.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Bàn là: có ích là nhiệt năng.', 'Iron: useful is heat.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Tivi: tiếng và hình là có ích.', 'TV: sound and picture are useful.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Bóng đèn: nhiệt làm nóng bóng là có ích.', 'Lamp: bulb heat is useful.'], false, 'H', ['Hao phí.', 'Wasted.']]]),
 TF(['Năng lượng toàn phần = có ích + hao phí.', 'Total = useful + wasted.'], [
  [['Máy nhận 200 J, có ích 150 J thì hao phí 50 J.', '200 J in, 150 J useful → 50 J wasted.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Năng lượng có ích luôn lớn hơn năng lượng toàn phần.', 'Useful > total.'], false, 'B', ['Không thể.', 'Impossible.']],
  [['Mọi thiết bị đều có năng lượng hao phí.', 'All devices waste some energy.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Năng lượng hao phí thường ở dạng nhiệt.', 'Waste is often heat.'], true, 'B', ['Đúng.', 'Correct.']]]),
 TF(['Cách giảm năng lượng hao phí.', 'Reducing waste.'], [
  [['Bôi trơn các bộ phận chuyển động.', 'Lubricate moving parts.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Dùng thiết bị có nhãn tiết kiệm năng lượng.', 'Use energy-label devices.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Để tủ lạnh mở cửa lâu.', 'Leave the fridge open.'], false, 'B', ['Tốn điện.', 'Wasteful.']],
  [['Bảo dưỡng xe định kì.', 'Service vehicles regularly.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Khi chạy bộ, cơ thể nóng lên và đổ mồ hôi.', 'Running makes you hot and sweaty.'], [
  [['Cơ thể dùng hoá năng từ thức ăn.', 'The body uses chemical energy from food.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Động năng là năng lượng có ích khi chạy.', 'KE is the useful part.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Nhiệt làm cơ thể nóng lên là năng lượng hao phí.', 'Body heat is waste.'], true, 'V', ['Không dùng để chạy.', 'Not for running.']],
  [['Chạy bộ không tiêu tốn năng lượng.', 'Running uses no energy.'], false, 'B', ['Có tiêu tốn.', 'It does.']]])
],
sa: [
 SA('B', 'num', '4', ['Trong hình, thiết bị số mấy có năng lượng có ích là nhiệt năng?', 'Which has heat as useful energy?'], ['Bếp: <b>4</b>.', '<b>4</b>.'], { k: 'icons4', e: ['💡', '🪭', '📺', '🍳'] }),
 SA('H', 'num', '60', ['Đèn nhận 100 J, phát 40 J ánh sáng. Năng lượng hao phí bao nhiêu jun?', '100 J in, 40 J light. Wasted (J)?'], ['<b>60</b> J.', '<b>60</b>.']),
 SA('H', 'num', '3', ['Đèn cùng độ sáng: (1) dây tóc; (2) compact; (3) LED. Đèn số mấy hao phí ít nhất?', '(1) filament (2) CFL (3) LED. Least waste?'], ['<b>3</b>.', '<b>3</b>.']),
 SA('B', 'num', '2', ['Với bóng đèn, nhiệt làm nóng bóng là năng lượng: (1) có ích; (2) hao phí.', 'Lamp heat is (1) useful (2) wasted.'], ['<b>2</b>.', '<b>2</b>.']),
 SA('V', 'set', '124', ['Cách giảm năng lượng hao phí: (1) dùng đèn LED; (2) tra dầu máy móc; (3) bật đèn khi trời sáng; (4) dùng thiết bị dán nhãn năng lượng. Ghi các số tăng dần.', 'Cut waste: (1) LEDs (2) oil machines (3) lights on in daylight (4) energy-label devices.'], ['<b>124</b>.', '<b>124</b>.']),
 SA('V', 'num', '30', ['Quạt điện nhận 150 J điện năng, năng lượng có ích (làm quay cánh quạt) là 120 J. Năng lượng hao phí là bao nhiêu jun?', 'A fan gets 150 J; 120 J is useful. Wasted (J)?'], ['150 − 120 = <b>30</b> J.', '<b>30</b>.']),
]};

BANKS.B50 = {
mc: [
 MC('B', ['Năng lượng tái tạo là năng lượng', 'Renewable energy'], [['từ nguồn có sẵn trong thiên nhiên, được bổ sung liên tục.', 'comes from natural sources that keep being replenished.'], ['sẽ cạn kiệt sau một thời gian ngắn.', 'runs out soon.'], ['chỉ có trong phòng thí nghiệm.', 'exists only in labs.'], ['từ than đá.', 'comes from coal.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Nguồn nào là năng lượng tái tạo?', 'Which is renewable?'], [['Năng lượng Mặt Trời.', 'Solar energy.'], ['Than đá.', 'Coal.'], ['Dầu mỏ.', 'Oil.'], ['Khí tự nhiên.', 'Natural gas.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Nguồn năng lượng không tái tạo là', 'A non-renewable source is'], [['dầu mỏ.', 'oil.'], ['gió.', 'wind.'], ['nước chảy.', 'running water.'], ['Mặt Trời.', 'the Sun.']], ['Sẽ cạn kiệt.', 'Will run out.']),
 MC('B', ['Pin mặt trời dùng để', 'Solar panels'], [['biến ánh sáng Mặt Trời thành điện.', 'turn sunlight into electricity.'], ['đun sôi nước bằng gas.', 'boil water with gas.'], ['tạo ra gió.', 'make wind.'], ['đốt than.', 'burn coal.']], ['Quang năng → điện năng.', 'Light → electricity.']),
 MC('H', ['Ưu điểm của năng lượng tái tạo là', 'An advantage of renewables:'], [['ít gây ô nhiễm môi trường, không cạn kiệt.', 'low pollution and inexhaustible.'], ['gây nhiều khói bụi.', 'lots of smoke.'], ['sẽ hết sau vài năm.', 'run out in years.'], ['làm Trái Đất nóng lên nhanh.', 'speed up warming.']], ['Thân thiện môi trường.', 'Clean.']),
 MC('H', ['Pin mặt trời tạo ra nhiều điện nhất vào', 'Solar panels make most electricity'], [['buổi trưa trời nắng.', 'at sunny midday.'], ['ban đêm.', 'at night.'], ['lúc trời mưa to.', 'in heavy rain.'], ['sáng sớm trời nhiều mây.', 'on a cloudy dawn.']], ['Ánh sáng mạnh nhất.', 'Strongest light.']),
 MC('H', ['Các tua-bin gió thường được đặt ở', 'Wind turbines are usually placed'], [['ven biển, đồi cao nhiều gió.', 'on coasts and windy hills.'], ['trong hầm kín.', 'in closed tunnels.'], ['trong nhà.', 'indoors.'], ['dưới đáy sông.', 'on riverbeds.']], ['Cần gió mạnh, đều.', 'Steady wind.']),
 MC('H', ['Sử dụng nhiều than, dầu để sản xuất điện gây hậu quả', 'Using lots of coal and oil for power causes'], [['ô nhiễm không khí, góp phần biến đổi khí hậu.', 'air pollution and climate change.'], ['làm không khí trong lành hơn.', 'cleaner air.'], ['làm tăng rừng.', 'more forests.'], ['không có hậu quả.', 'no harm.']], ['Khí thải.', 'Emissions.']),
 MC('V', ['Ở vùng ven biển Ninh Thuận, Bình Thuận nhiều nắng và gió, nên ưu tiên phát triển', 'Sunny, windy coastal provinces should develop'], [['điện mặt trời và điện gió.', 'solar and wind power.'], ['nhiệt điện than.', 'coal power.'], ['đốt rơm rạ.', 'burning straw.'], ['khai thác dầu.', 'oil drilling.']], ['Tận dụng nguồn tái tạo tại chỗ.', 'Local renewables.']),
 MC('V', ['Nhược điểm của điện mặt trời là', 'A drawback of solar power:'], [['phụ thuộc thời tiết, ban đêm không phát điện.', 'depends on weather; none at night.'], ['gây nhiều khói.', 'lots of smoke.'], ['sẽ cạn kiệt.', 'will run out.'], ['thải khí độc.', 'toxic gas.']], ['Cần trữ điện.', 'Needs storage.']),
 MC('V', ['Trường em muốn dùng năng lượng tái tạo. Đề xuất phù hợp là', 'Your school wants renewables. A good idea:'], [['lắp pin mặt trời trên mái nhà.', 'roof solar panels.'], ['mua máy phát chạy dầu.', 'a diesel generator.'], ['đốt than sưởi ấm.', 'coal heating.'], ['bật đèn cả ngày.', 'lights on all day.']], ['Tận dụng nắng.', 'Use sunshine.']),
 MC('H', ['Trong hình, nguồn số mấy là năng lượng không tái tạo?', 'Which source is non-renewable?'], [['Số (4).', 'Number (4).'], ['Số (1).', 'Number (1).'], ['Số (2).', 'Number (2).'], ['Số (3).', 'Number (3).']], ['Dầu mỏ (thùng dầu).', 'Oil.'], { k: 'icons4', e: ['☀️', '🌬️', '🌊', '🛢️'] })
],
tf: [
 TF(['Nhóm em đo điện tạo ra từ tấm pin mặt trời: 8 giờ sáng nắng nhẹ; 12 giờ trưa nắng to; 15 giờ nhiều mây; 20 giờ tối.', 'Solar panel at 8 h light sun, 12 h strong sun, 15 h cloudy, 20 h dark.'], [
  [['Lúc 12 giờ tấm pin tạo ra nhiều điện nhất.', 'Most at noon.'], true, 'B', ['Nắng to nhất.', 'Strongest sun.']],
  [['Lúc 20 giờ tấm pin gần như không tạo ra điện.', 'Almost none at 20 h.'], true, 'B', ['Không có nắng.', 'No sun.']],
  [['Mây không ảnh hưởng đến lượng điện tạo ra.', 'Clouds don\'t matter.'], false, 'H', ['Mây làm giảm.', 'Clouds reduce it.']],
  [['Nên có thiết bị trữ điện để dùng ban đêm.', 'Store energy for night use.'], true, 'V', ['Đúng.', 'Correct.']]]),
 TF(['Nguồn năng lượng tái tạo.', 'Renewable sources.'], [
  [['Gió là nguồn tái tạo.', 'Wind is renewable.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Năng lượng của dòng nước là nguồn tái tạo.', 'Hydro is renewable.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Than đá là nguồn tái tạo.', 'Coal is renewable.'], false, 'B', ['Không tái tạo.', 'Non-renewable.']],
  [['Sinh khối (rơm, trấu, phân) có thể dùng làm năng lượng.', 'Biomass can be used.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['So sánh nhiệt điện than và điện gió.', 'Coal power vs wind power.'], [
  [['Nhiệt điện than thải nhiều khí, bụi.', 'Coal emits gases and dust.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Điện gió không thải khí độc khi hoạt động.', 'Wind emits no toxic gas in operation.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Điện gió hoạt động như nhau dù có gió hay không.', 'Wind power works without wind.'], false, 'H', ['Cần có gió.', 'Needs wind.']],
  [['Than đá sẽ cạn kiệt nếu khai thác mãi.', 'Coal runs out eventually.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Bạn Minh đề xuất dùng bình nước nóng năng lượng mặt trời cho gia đình.', 'Minh suggests a solar water heater.'], [
  [['Bình dùng năng lượng tái tạo.', 'It uses renewable energy.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Giúp giảm tiền điện.', 'It cuts electricity bills.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Hoạt động tốt nhất vào những ngày nắng.', 'Works best on sunny days.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Bình chỉ hoạt động vào ban đêm.', 'It only works at night.'], false, 'B', ['Cần nắng.', 'Needs sun.']]]),
 TF(['Năng lượng không tái tạo.', 'Non-renewable energy.'], [
  [['Dầu mỏ, khí tự nhiên là nguồn không tái tạo.', 'Oil and gas are non-renewable.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Nguồn không tái tạo hình thành trong thời gian rất dài.', 'They took ages to form.'], true, 'H', ['Hàng triệu năm.', 'Millions of years.']],
  [['Có thể dùng nguồn không tái tạo mãi mãi.', 'They last forever.'], false, 'H', ['Sẽ cạn.', 'They run out.']],
  [['Cần tiết kiệm và tìm nguồn thay thế.', 'We should save them and find alternatives.'], true, 'V', ['Đúng.', 'Correct.']]])
],
sa: [
 SA('B', 'num', '4', ['Trong hình, nguồn số mấy là năng lượng không tái tạo?', 'Which is non-renewable?'], ['Dầu mỏ: <b>4</b>.', '<b>4</b>.'], { k: 'icons4', e: ['☀️', '🌬️', '🌊', '🛢️'] }),
 SA('B', 'set', '134', ['Nguồn tái tạo: (1) Mặt Trời; (2) than đá; (3) gió; (4) nước chảy. Ghi các số tăng dần.', 'Renewable: (1) Sun (2) coal (3) wind (4) running water.'], ['<b>134</b>.', '<b>134</b>.']),
 SA('H', 'num', '2', ['Tấm pin mặt trời tạo nhiều điện nhất lúc: (1) 7 giờ sáng; (2) 12 giờ trưa nắng; (3) 19 giờ tối.', 'Most solar power at (1) 7 h (2) sunny noon (3) 19 h.'], ['<b>2</b>.', '<b>2</b>.']),
 SA('H', 'set', '12', ['Ưu điểm của năng lượng tái tạo: (1) ít ô nhiễm; (2) không cạn kiệt; (3) hoạt động như nhau mọi thời tiết; (4) thải nhiều khí. Ghi các số tăng dần.', 'Advantages: (1) low pollution (2) inexhaustible (3) same in all weather (4) many emissions.'], ['<b>12</b>.', '<b>12</b>.']),
 SA('V', 'set', '13', ['Vùng ven biển nhiều nắng, gió nên phát triển: (1) điện mặt trời; (2) nhiệt điện than; (3) điện gió; (4) đốt dầu. Ghi các số tăng dần.', 'Sunny windy coast: (1) solar (2) coal (3) wind (4) oil.'], ['<b>13</b>.', '<b>13</b>.']),
 SA('V', 'num', '1', ['Bạn Hoa nói: "Muốn dùng điện mặt trời vào ban đêm thì cần có pin (ắc quy) để trữ điện". Ghi 1 nếu đúng, 0 nếu sai.', '"To use solar power at night you need storage batteries." 1/0.'], ['Đúng: <b>1</b>.', '<b>1</b>.'])
]};

BANKS.B51 = {
mc: [
 MC('B', ['Tiết kiệm năng lượng là', 'Saving energy means'], [['sử dụng năng lượng hợp lí, đúng lúc, đúng chỗ, không lãng phí.', 'using energy wisely, without waste.'], ['không dùng điện bao giờ.', 'never using electricity.'], ['bật đèn cả ngày.', 'lights on all day.'], ['mua nhiều thiết bị điện.', 'buying many appliances.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Việc làm tiết kiệm điện là', 'Which saves electricity?'], [['tắt đèn, quạt khi ra khỏi phòng.', 'switching off lights and fans when leaving.'], ['để tivi chạy khi không xem.', 'leaving the TV on.'], ['mở cửa tủ lạnh lâu.', 'keeping the fridge open.'], ['bật điều hoà ở 16 °C cả ngày.', 'AC at 16 °C all day.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Khi trời sáng, để tiết kiệm điện ở lớp học nên', 'In daylight, to save power in class'], [['mở cửa sổ lấy ánh sáng tự nhiên, tắt bớt đèn.', 'open windows and switch off some lights.'], ['đóng kín rèm, bật hết đèn.', 'close curtains and switch on all lights.'], ['bật thêm quạt.', 'add more fans.'], ['không làm gì.', 'do nothing.']], ['Tận dụng ánh sáng tự nhiên.', 'Natural light.']),
 MC('B', ['Đi học bằng xe đạp hoặc đi bộ thay vì đi xe máy giúp', 'Cycling or walking to school instead of motorbike'], [['tiết kiệm nhiên liệu và giảm ô nhiễm.', 'saves fuel and cuts pollution.'], ['tốn thêm xăng.', 'uses more petrol.'], ['tăng khí thải.', 'raises emissions.'], ['không có lợi ích gì.', 'has no benefit.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Rút phích cắm sạc điện thoại khi pin đã đầy giúp', 'Unplugging a charger when the phone is full'], [['tránh lãng phí điện và an toàn hơn.', 'avoids waste and is safer.'], ['làm pin đầy hơn.', 'fills the battery more.'], ['tốn thêm điện.', 'uses more power.'], ['làm hỏng điện thoại.', 'damages the phone.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Khi đun nấu, cách tiết kiệm năng lượng là', 'Saving energy when cooking:'], [['đậy nắp nồi, điều chỉnh lửa vừa với đáy nồi.', 'cover pots; match flame to pot size.'], ['mở nắp nồi suốt thời gian nấu.', 'keep lids off.'], ['để lửa to tràn ra ngoài đáy nồi.', 'flames past the pot edge.'], ['đun nước nhiều hơn mức cần dùng.', 'boil extra water.']], ['Giảm nhiệt thất thoát.', 'Less heat loss.']),
 MC('H', ['Nhãn năng lượng có nhiều sao trên thiết bị điện cho biết', 'More stars on an energy label means'], [['thiết bị tiết kiệm điện hơn.', 'more energy-efficient.'], ['thiết bị đắt nhất.', 'most expensive.'], ['thiết bị tốn điện hơn.', 'uses more power.'], ['thiết bị mới sơn.', 'newly painted.']], ['Càng nhiều sao càng tiết kiệm.', 'More stars, more efficient.']),
 MC('H', ['Đặt nhiệt độ điều hoà khoảng 26 – 28 °C vào mùa hè giúp', 'Setting AC to 26–28 °C in summer'], [['tiết kiệm điện mà vẫn mát.', 'saves power while staying cool.'], ['tốn nhiều điện hơn.', 'uses more power.'], ['làm phòng nóng hơn ngoài trời.', 'makes the room hotter than outside.'], ['không có tác dụng.', 'does nothing.']], ['Khuyến cáo tiết kiệm.', 'Recommended.']),
 MC('V', ['Nhà bạn An có bình nóng lạnh luôn bật cả ngày. Lời khuyên hợp lí là', 'An\'s water heater is on all day. Good advice:'], [['chỉ bật trước khi dùng khoảng 15 – 30 phút, dùng xong thì tắt.', 'switch on 15–30 min before use, then off.'], ['bật suốt cả tuần.', 'leave it on all week.'], ['tháo bình ra.', 'remove it.'], ['bật nhiệt độ cao nhất.', 'set it to max.']], ['Dùng đúng lúc.', 'Use when needed.']),
 MC('V', ['Lớp em xây dựng "Giờ Trái Đất". Hoạt động phù hợp là', 'For Earth Hour your class could'], [['tắt đèn và thiết bị điện không cần thiết trong 1 giờ.', 'switch off unneeded lights and devices for an hour.'], ['bật tất cả đèn.', 'turn on all lights.'], ['đốt pháo.', 'set off fireworks.'], ['mở điều hoà.', 'run the AC.']], ['Hưởng ứng tiết kiệm năng lượng.', 'Saving energy.']),
 MC('V', ['Một hộ gia đình thay 5 bóng đèn dây tóc bằng đèn LED cùng độ sáng. Kết quả là', 'A family swaps 5 filament bulbs for LEDs. Result:'], [['điện năng tiêu thụ cho chiếu sáng giảm đáng kể.', 'lighting electricity drops a lot.'], ['tiền điện tăng.', 'bills rise.'], ['nhà tối hơn.', 'the house is darker.'], ['không thay đổi gì.', 'no change.']], ['LED tiết kiệm.', 'LEDs are efficient.']),
 MC('H', ['Trong hình, hành động số mấy giúp tiết kiệm năng lượng?', 'Which picture shows saving energy?'], [['Số (2).', 'Number (2).'], ['Số (1).', 'Number (1).'], ['Số (3).', 'Number (3).'], ['Số (4).', 'Number (4).']], ['Đi xe đạp.', 'Cycling.'], { k: 'icons4', e: ['🚗', '🚲', '📺', '🔥'] })
],
tf: [
 TF(['Kiểm tra ngôi nhà vào buổi trưa: đèn phòng khách bật dù trời sáng, tivi bật không ai xem, tủ lạnh đóng kín, quạt phòng ngủ chạy khi không có người.', 'Noon check: lights on in daylight, TV on unwatched, fridge closed, fan on in empty room.'], [
  [['Tắt đèn phòng khách là hợp lí.', 'Switch off the lights.'], true, 'B', ['Trời đã sáng.', 'Daylight.']],
  [['Tắt tivi không ai xem là hợp lí.', 'Switch off the TV.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Nên mở cửa tủ lạnh để tiết kiệm điện.', 'Open the fridge to save power.'], false, 'H', ['Tốn điện hơn.', 'Wastes power.']],
  [['Có 3 thiết bị đang gây lãng phí điện.', '3 devices waste power.'], true, 'V', ['Đèn, tivi, quạt.', 'Lights, TV, fan.']]]),
 TF(['Thói quen tiết kiệm năng lượng.', 'Energy-saving habits.'], [
  [['Tắt thiết bị điện khi không dùng.', 'Switch off unused devices.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Dùng đèn LED thay đèn dây tóc.', 'Use LEDs.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Phơi quần áo dưới nắng thay vì dùng máy sấy khi trời nắng.', 'Sun-dry clothes on sunny days.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Để điện thoại sạc qua đêm dù pin đã đầy.', 'Charge overnight after full.'], false, 'H', ['Lãng phí, không an toàn.', 'Wasteful, unsafe.']]]),
 TF(['Tiết kiệm nhiên liệu khi đi lại.', 'Saving fuel in transport.'], [
  [['Đi bộ, đi xe đạp với quãng đường ngắn.', 'Walk or cycle short trips.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Dùng phương tiện giao thông công cộng.', 'Use public transport.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Nổ máy xe chờ lâu khi dừng.', 'Idle the engine for long.'], false, 'H', ['Tốn xăng.', 'Wastes fuel.']],
  [['Đi chung xe khi cùng đường.', 'Car-share.'], true, 'V', ['Đúng.', 'Correct.']]]),
 TF(['Lợi ích của tiết kiệm năng lượng.', 'Benefits of saving energy.'], [
  [['Giảm chi phí cho gia đình.', 'Lower family costs.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Giảm ô nhiễm môi trường.', 'Less pollution.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Kéo dài thời gian sử dụng nguồn nhiên liệu không tái tạo.', 'Makes fossil fuels last longer.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Làm tăng khí thải gây biến đổi khí hậu.', 'Increases greenhouse emissions.'], false, 'H', ['Giảm.', 'Decreases.']]]),
 TF(['Khi nấu cơm, nấu canh.', 'Cooking rice and soup.'], [
  [['Đậy nắp nồi giúp nấu nhanh, tiết kiệm.', 'Lids speed cooking.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Lửa to tràn ra ngoài đáy nồi giúp tiết kiệm gas.', 'Flames past the pot save gas.'], false, 'H', ['Lãng phí.', 'Wasteful.']],
  [['Tắt bếp ngay khi nấu xong.', 'Turn off right after cooking.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Dùng nồi có đáy phù hợp với bếp.', 'Match pot to burner.'], true, 'V', ['Đúng.', 'Correct.']]])
],
sa: [
 SA('B', 'num', '2', ['Trong hình, hành động số mấy giúp tiết kiệm năng lượng?', 'Which saves energy?'], ['Đi xe đạp: <b>2</b>.', '<b>2</b>.'], { k: 'icons4', e: ['🚗', '🚲', '📺', '🔥'] }),
 SA('B', 'set', '124', ['Việc làm tiết kiệm điện: (1) tắt đèn khi ra khỏi phòng; (2) dùng đèn LED; (3) để tivi chạy khi không xem; (4) rút sạc khi pin đầy. Ghi các số tăng dần.', 'Saves power: (1) lights off (2) LEDs (3) TV left on (4) unplug charger.'], ['<b>124</b>.', '<b>124</b>.']),
 SA('H', 'num', '3', ['Nhãn năng lượng: (1) 1 sao; (2) 3 sao; (3) 5 sao. Thiết bị số mấy tiết kiệm điện nhất?', 'Labels: (1) 1 star (2) 3 stars (3) 5 stars. Most efficient?'], ['<b>3</b>.', '<b>3</b>.']),
 SA('H', 'set', '13', ['Khi đun nấu: (1) đậy nắp nồi; (2) để lửa tràn ra ngoài đáy nồi; (3) tắt bếp ngay khi xong; (4) đun nhiều nước hơn cần dùng. Việc nào tiết kiệm? Ghi các số tăng dần.', 'Cooking: (1) lid on (2) oversized flame (3) off when done (4) extra water.'], ['<b>13</b>.', '<b>13</b>.']),
 SA('V', 'set', '23', ['Vào mùa hè, nên: (1) đặt điều hoà 16 °C; (2) đặt điều hoà 26 – 28 °C; (3) đóng kín cửa khi bật điều hoà; (4) mở cửa sổ khi bật điều hoà. Ghi các số tăng dần.', 'Summer AC: (1) 16 °C (2) 26–28 °C (3) close doors (4) open windows.'], ['<b>23</b>.', '<b>23</b>.']),
 SA('V', 'set', '134', ['Lớp em lập kế hoạch tiết kiệm năng lượng ở trường: (1) phân công tắt đèn, quạt cuối buổi; (2) bật đèn khi trời đã sáng; (3) dán nhắc nhở cạnh công tắc; (4) mở cửa sổ lấy ánh sáng tự nhiên. Ghi các số tăng dần.', 'Class plan: (1) switch-off monitors (2) lights on in daylight (3) reminder stickers (4) open windows for light.'], ['<b>134</b>.', '<b>134</b>.'])
]};

Object.assign(BANKS.B46, { cl: [CL(['Có phải nhiên liệu không?', 'Fuel or not?'], [['Nhiên liệu', 'Fuel'], ['Không phải', 'Not a fuel']], [[['Than', 'Coal'], 0], [['Xăng', 'Petrol'], 0], [['Khí gas', 'Gas'], 0], [['Nước', 'Water'], 1], [['Cát', 'Sand'], 1]])], fl: [FL(['Đơn vị đo năng lượng là ___.', 'Energy is measured in ___.'], ['jun', 'joules'])] });
Object.assign(BANKS.B47, { mt: [MT(['Ghép vật với dạng năng lượng.', 'Match object to energy form.'], [[['Xe đang chạy', 'Moving car'], ['Động năng', 'Kinetic']], [['Quả táo trên cành', 'Apple on branch'], ['Thế năng hấp dẫn', 'Gravitational PE']], [['Lò xo bị nén', 'Compressed spring'], ['Thế năng đàn hồi', 'Elastic PE']], [['Pin, thức ăn', 'Battery, food'], ['Hoá năng', 'Chemical']], [['Tiếng trống', 'Drumbeat'], ['Năng lượng âm', 'Sound']]])] });
Object.assign(BANKS.B48, { mt: [MT(['Ghép thiết bị với chuyển hoá năng lượng chính.', 'Match device to main conversion.'], [[['Quạt điện', 'Fan'], ['Điện → động năng', 'Electric → kinetic']], [['Bàn là', 'Iron'], ['Điện → nhiệt', 'Electric → heat']], [['Pin mặt trời', 'Solar panel'], ['Quang → điện', 'Light → electric']], [['Loa', 'Speaker'], ['Điện → âm', 'Electric → sound']]])], od: [OD(['Chuỗi chuyển hoá ở nhà máy thuỷ điện.', 'Hydropower chain.'], [['Thế năng của nước ở hồ cao', 'PE of high water'], ['Động năng của dòng nước', 'KE of flowing water'], ['Động năng của tua-bin', 'KE of turbine'], ['Điện năng', 'Electricity']])] });
Object.assign(BANKS.B49, { cl: [CL(['Năng lượng có ích hay hao phí (bóng đèn)?', 'Lamp: useful or wasted?'], [['Có ích', 'Useful'], ['Hao phí', 'Wasted']], [[['Ánh sáng', 'Light'], 0], [['Nhiệt làm nóng bóng', 'Heat in bulb'], 1]])], fl: [FL(['Năng lượng toàn phần = năng lượng có ích + năng lượng ___.', 'Total = useful + ___.'], ['hao phí', 'wasted'])] });
Object.assign(BANKS.B50, { cl: [CL(['Tái tạo hay không tái tạo?', 'Renewable or not?'], [['Tái tạo', 'Renewable'], ['Không tái tạo', 'Non-renewable']], [[['Mặt Trời', 'Sun'], 0], [['Gió', 'Wind'], 0], [['Nước chảy', 'Running water'], 0], [['Than đá', 'Coal'], 1], [['Dầu mỏ', 'Oil'], 1], [['Khí tự nhiên', 'Natural gas'], 1]])] });
Object.assign(BANKS.B51, { ms: [MS(['Việc làm tiết kiệm năng lượng?', 'Energy-saving actions?'], [['Tắt đèn khi ra khỏi phòng', 'Lights off when leaving'], ['Đi xe đạp đi học', 'Cycle to school'], ['Mở tủ lạnh lâu', 'Keep fridge open'], ['Dùng đèn LED', 'Use LEDs']], [0, 1, 3])], cl: [CL(['Tiết kiệm hay lãng phí?', 'Saving or wasting?'], [['Tiết kiệm', 'Saving'], ['Lãng phí', 'Wasting']], [[['Đậy nắp nồi khi nấu', 'Lid on pot'], 0], [['Rút sạc khi pin đầy', 'Unplug full charger'], 0], [['Bật đèn ban ngày', 'Lights in daylight'], 1], [['Tivi bật không ai xem', 'TV unwatched'], 1]])] });

OCHU[9] = {
  tuKhoa: 'TÁITẠO', goiY: 'Loại năng lượng từ Mặt Trời, gió, nước được bổ sung liên tục trong tự nhiên (2 từ).',
  hang: [
    ['THẾNĂNG', 'Năng lượng của quả táo treo trên cành (2 từ).'],
    ['HAOPHÍ', 'Phần năng lượng không được dùng đúng mục đích, thường ở dạng nhiệt (2 từ).'],
    ['NHIÊNLIỆU', 'Than, xăng, dầu, khí gas được gọi chung là (2 từ).'],
    ['TIẾTKIỆM', 'Sử dụng năng lượng hợp lí, đúng lúc, không lãng phí là … năng lượng (2 từ).'],
    ['HOÁNĂNG', 'Năng lượng dự trữ trong thức ăn, pin (2 từ).'],
    ['ĐỘNGNĂNG', 'Năng lượng của vật đang chuyển động (2 từ).']
  ]
};
