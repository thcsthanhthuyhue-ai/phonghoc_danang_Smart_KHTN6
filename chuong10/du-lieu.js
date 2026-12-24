/* =====================================================================
   CHƯƠNG X – TRÁI ĐẤT VÀ BẦU TRỜI – ngân hàng câu hỏi song ngữ Việt – Anh
   Bài 52 – 55. Cách viết: MC / TF / SA / MT / FL / MS / OD / CL (xem js/thu-vien.js)
   ===================================================================== */
themChuong({
  so: 10, thuMuc: 'chuong10',
  ten: L('Chương X. Trái Đất và bầu trời', 'Chapter X. Earth and sky', 'Chapter X. Earth and sky'),
  kiemTra: { name: L('Kiểm tra tổng hợp Chương X', 'Chapter X review test', 'Chapter X review test'), desc: L('Câu hỏi trộn từ Bài 52 – 55: chuyển động nhìn thấy của Mặt Trời, Mặt Trăng, Hệ Mặt Trời, Ngân Hà.', 'Questions from Lessons 52 – 55.', 'Questions from Lessons 52 – 55.') },
  bai: [
    { id: 'B52', icon: '🌅', name: L('Bài 52. Chuyển động nhìn thấy của Mặt Trời. Thiên thể', 'Lesson 52. Apparent motion of the Sun. Celestial bodies', 'Lesson 52. The Sun\'s motion'), desc: L('Trái Đất tự quay: Mặt Trời mọc ở đằng Đông, lặn ở đằng Tây; sao, hành tinh, vệ tinh.', 'Earth spins: sunrise in the east; stars, planets, moons.', 'Sun\'s motion.'), lab: 'bai52.html' },
    { id: 'B53', icon: '🌙', name: L('Bài 53. Mặt Trăng', 'Lesson 53. The Moon', 'Lesson 53. The Moon'), desc: L('Các pha của Mặt Trăng theo ngày âm lịch; vì sao thấy Mặt Trăng.', 'Moon phases by lunar date; why we see the Moon.', 'Moon.'), lab: 'bai53.html' },
    { id: 'B54', icon: '🪐', name: L('Bài 54. Hệ Mặt Trời', 'Lesson 54. The Solar System', 'Lesson 54. Solar System'), desc: L('8 hành tinh quay quanh Mặt Trời; thứ tự, kích thước, đơn vị thiên văn.', '8 planets: order, sizes, astronomical unit.', 'Solar System.'), lab: 'bai54.html' },
    { id: 'B55', icon: '🌌', name: L('Bài 55. Ngân Hà', 'Lesson 55. The Milky Way', 'Lesson 55. The Milky Way'), desc: L('Thiên hà, Ngân Hà, năm ánh sáng; vị trí Hệ Mặt Trời.', 'Galaxies, the Milky Way, light-years.', 'Milky Way.'), lab: 'bai55.html' }
  ]
});

BANKS.B52 = {
mc: [
 MC('B', ['Hằng ngày, Mặt Trời mọc ở hướng', 'Every day the Sun rises in the'], [['Đông.', 'east.'], ['Tây.', 'west.'], ['Nam.', 'south.'], ['Bắc.', 'north.']], ['Mọc đằng Đông, lặn đằng Tây.', 'Rises east, sets west.']),
 MC('B', ['Ta thấy Mặt Trời "chuyển động" từ Đông sang Tây là do', 'The Sun seems to move east to west because'], [['Trái Đất tự quay quanh trục từ Tây sang Đông.', 'Earth spins from west to east.'], ['Mặt Trời quay quanh Trái Đất mỗi ngày.', 'the Sun circles Earth daily.'], ['gió thổi Mặt Trời.', 'wind blows the Sun.'], ['Mặt Trăng kéo Mặt Trời.', 'the Moon pulls the Sun.']], ['Chuyển động nhìn thấy.', 'Apparent motion.']),
 MC('B', ['Trái Đất tự quay một vòng quanh trục mất khoảng', 'Earth spins once in about'], [['24 giờ (1 ngày).', '24 hours.'], ['1 tháng.', '1 month.'], ['1 năm.', '1 year.'], ['1 giờ.', '1 hour.']], ['Ngày và đêm.', 'Day and night.']),
 MC('B', ['Thiên thể tự phát ra ánh sáng là', 'A celestial body that makes its own light is'], [['sao (ví dụ Mặt Trời).', 'a star (e.g. the Sun).'], ['hành tinh.', 'a planet.'], ['vệ tinh.', 'a moon.'], ['sao chổi đã tắt.', 'a dead comet.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Trái Đất là', 'Earth is'], [['một hành tinh quay quanh Mặt Trời.', 'a planet orbiting the Sun.'], ['một ngôi sao.', 'a star.'], ['một vệ tinh của Mặt Trăng.', 'a moon of the Moon.'], ['một thiên hà.', 'a galaxy.']], ['Hành tinh.', 'Planet.']),
 MC('H', ['Mặt Trăng là', 'The Moon is'], [['vệ tinh tự nhiên của Trái Đất.', 'Earth\'s natural satellite.'], ['một ngôi sao.', 'a star.'], ['một hành tinh.', 'a planet.'], ['một thiên hà.', 'a galaxy.']], ['Quay quanh Trái Đất.', 'Orbits Earth.']),
 MC('H', ['Buổi sáng, bóng của cây cột cờ ở sân trường đổ về phía', 'In the morning, a flagpole\'s shadow points'], [['Tây.', 'west.'], ['Đông.', 'east.'], ['thẳng lên trời.', 'up.'], ['không có bóng.', 'nowhere.']], ['Mặt Trời ở phía Đông, bóng ngược lại.', 'Sun in the east.']),
 MC('H', ['Ngày và đêm luân phiên nhau trên Trái Đất là do', 'Day and night alternate because'], [['Trái Đất tự quay quanh trục.', 'Earth spins on its axis.'], ['Mặt Trời tắt vào ban đêm.', 'the Sun switches off.'], ['Mặt Trăng che Mặt Trời mỗi tối.', 'the Moon covers the Sun.'], ['mây che kín bầu trời.', 'clouds cover the sky.']], ['Nửa được chiếu sáng là ngày.', 'Lit half = day.']),
 MC('V', ['Buổi chiều em đứng quay mặt về phía Mặt Trời đang lặn. Sau lưng em là hướng', 'At sunset you face the Sun. Behind you is'], [['Đông.', 'east.'], ['Tây.', 'west.'], ['Nam.', 'south.'], ['Bắc.', 'north.']], ['Mặt Trời lặn ở Tây.', 'Sun sets west.']),
 MC('V', ['Ở Huế, khi Mặt Trời vừa mọc thì ở nơi xa hơn về phía Tây (ví dụ Pháp) lúc đó đang là', 'When the Sun rises in Hue, far to the west (e.g. France) it is'], [['ban đêm.', 'night.'], ['buổi trưa.', 'noon.'], ['buổi chiều.', 'afternoon.'], ['cùng lúc mặt trời mọc.', 'sunrise too.']], ['Trái Đất quay từ Tây sang Đông, phía Đông thấy Mặt Trời trước.', 'East sees the Sun first.']),
 MC('V', ['Bạn Nam nói "Mặt Trời quay quanh Trái Đất nên mọc ở Đông, lặn ở Tây". Nhận xét đúng là', 'Nam: "The Sun circles Earth, so it rises in the east." Comment:'], [['Sai; đó là chuyển động nhìn thấy do Trái Đất tự quay.', 'Wrong: it is apparent motion from Earth\'s spin.'], ['Đúng hoàn toàn.', 'Fully right.'], ['Sai vì Mặt Trời mọc ở Tây.', 'Wrong: it rises in the west.'], ['Đúng vì Mặt Trời là hành tinh.', 'Right: the Sun is a planet.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Trong hình, thiên thể số mấy là một ngôi sao?', 'Which body is a star?'], [['Số (1).', 'Number (1).'], ['Số (2).', 'Number (2).'], ['Số (3).', 'Number (3).'], ['Số (4).', 'Number (4).']], ['Mặt Trời.', 'The Sun.'], { k: 'icons4', e: ['🌞', '🌍', '🌕', '🪐'] })
],
tf: [
 TF(['Quan sát Mặt Trời trong một ngày ở sân trường.', 'Watching the Sun for a day at school.'], [
  [['Buổi sáng Mặt Trời ở phía Đông.', 'Morning: Sun in the east.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Buổi chiều Mặt Trời ở phía Tây.', 'Afternoon: Sun in the west.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Buổi trưa bóng cột cờ ngắn nhất trong ngày.', 'Shadows are shortest at noon.'], true, 'H', ['Mặt Trời lên cao nhất.', 'Sun highest.']],
  [['Không được nhìn thẳng vào Mặt Trời bằng mắt thường.', 'Never look straight at the Sun.'], true, 'H', ['Hại mắt.', 'Eye damage.']]]),
 TF(['Thiên thể.', 'Celestial bodies.'], [
  [['Mặt Trời là một ngôi sao.', 'The Sun is a star.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Hành tinh tự phát ra ánh sáng.', 'Planets make their own light.'], false, 'H', ['Phản xạ ánh sáng sao.', 'They reflect starlight.']],
  [['Vệ tinh chuyển động quanh hành tinh.', 'Moons orbit planets.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Mặt Trăng là vệ tinh của Trái Đất.', 'The Moon is Earth\'s satellite.'], true, 'B', ['Đúng.', 'Correct.']]]),
 TF(['Trái Đất tự quay quanh trục.', 'Earth\'s rotation.'], [
  [['Trái Đất quay từ Tây sang Đông.', 'It spins west to east.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Một vòng quay mất khoảng 24 giờ.', 'One spin ≈ 24 h.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Nửa Trái Đất được Mặt Trời chiếu sáng là ban ngày.', 'The lit half has day.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Mọi nơi trên Trái Đất cùng lúc thấy Mặt Trời mọc.', 'Everywhere sees sunrise at once.'], false, 'V', ['Phía Đông thấy trước.', 'East first.']]]),
 TF(['Em quay mặt về hướng Mặt Trời mọc, dang hai tay.', 'Face sunrise, arms out.'], [
  [['Trước mặt là hướng Đông.', 'In front is east.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Sau lưng là hướng Tây.', 'Behind is west.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Tay trái chỉ hướng Bắc.', 'Left hand points north.'], true, 'V', ['Mặt Đông: trái Bắc, phải Nam.', 'Facing east: left = north.']],
  [['Tay phải chỉ hướng Bắc.', 'Right hand points north.'], false, 'V', ['Tay phải chỉ Nam.', 'Right = south.']]]),
 TF(['Chuyển động nhìn thấy.', 'Apparent motion.'], [
  [['Ngồi trên tàu chạy, ta thấy cây bên đường chạy ngược lại.', 'From a train, trees seem to move backwards.'], true, 'H', ['Giống chuyển động nhìn thấy của Mặt Trời.', 'Like the Sun.']],
  [['Chuyển động nhìn thấy của Mặt Trời là do Trái Đất tự quay.', 'The Sun\'s apparent motion is due to Earth spinning.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Mặt Trời thật sự đi từ Đông sang Tây quanh Trái Đất mỗi ngày.', 'The Sun really circles Earth daily.'], false, 'H', ['Không.', 'No.']],
  [['Các ngôi sao ban đêm cũng có chuyển động nhìn thấy.', 'Stars also show apparent motion.'], true, 'V', ['Do Trái Đất quay.', 'Earth spins.']]])
],
sa: [
 SA('B', 'num', '1', ['Trong hình, thiên thể số mấy là một ngôi sao?', 'Which is a star?'], ['Mặt Trời: <b>1</b>.', '<b>1</b>.'], { k: 'icons4', e: ['🌞', '🌍', '🌕', '🪐'] }),
 SA('B', 'num', '24', ['Trái Đất tự quay một vòng quanh trục mất khoảng bao nhiêu giờ?', 'Hours for one rotation?'], ['<b>24</b> giờ.', '<b>24</b>.']),
 SA('H', 'num', '2', ['Mặt Trời lặn ở hướng: (1) Đông; (2) Tây; (3) Bắc.', 'The Sun sets in (1) east (2) west (3) north.'], ['<b>2</b>.', '<b>2</b>.']),
 SA('H', 'set', '23', ['Thiên thể không tự phát sáng: (1) Mặt Trời; (2) Trái Đất; (3) Mặt Trăng. Ghi các số tăng dần.', 'Not self-luminous: (1) Sun (2) Earth (3) Moon.'], ['<b>23</b>.', '<b>23</b>.']),
 SA('V', 'num', '1', ['Buổi sáng, bóng cột cờ đổ về: (1) phía Tây; (2) phía Đông.', 'Morning shadow points (1) west (2) east.'], ['<b>1</b>.', '<b>1</b>.']),
 SA('V', 'num', '3', ['Quay mặt về hướng Mặt Trời mọc, tay trái chỉ hướng: (1) Nam; (2) Tây; (3) Bắc.', 'Facing sunrise, left hand points (1) south (2) west (3) north.'], ['<b>3</b>.', '<b>3</b>.'])
]};

BANKS.B53 = {
mc: [
 MC('B', ['Ta nhìn thấy Mặt Trăng vì', 'We see the Moon because'], [['Mặt Trăng được Mặt Trời chiếu sáng.', 'sunlight lights it up.'], ['Mặt Trăng tự phát sáng.', 'it makes its own light.'], ['Trái Đất chiếu sáng nó bằng đèn.', 'Earth\'s lamps light it.'], ['Mặt Trăng là ngôi sao.', 'it is a star.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Trăng tròn thường xuất hiện vào khoảng', 'The full moon appears around'], [['ngày 15, 16 âm lịch.', 'the 15th–16th lunar day.'], ['ngày 1 âm lịch.', 'the 1st lunar day.'], ['ngày 7 âm lịch.', 'the 7th.'], ['ngày 23 âm lịch.', 'the 23rd.']], ['Rằm.', 'Mid-month.']),
 MC('B', ['Vào khoảng ngày mùng 1 âm lịch, ta', 'Around the 1st lunar day we'], [['không nhìn thấy Mặt Trăng (trăng mới).', 'cannot see the Moon (new moon).'], ['thấy trăng tròn.', 'see a full moon.'], ['thấy trăng bán nguyệt.', 'see a half moon.'], ['thấy hai Mặt Trăng.', 'see two moons.']], ['Mặt tối hướng về Trái Đất.', 'Dark side faces us.']),
 MC('B', ['Mặt Trăng chuyển động quanh', 'The Moon moves around'], [['Trái Đất.', 'Earth.'], ['Sao Hoả.', 'Mars.'], ['Sao Kim.', 'Venus.'], ['Ngân Hà trong 1 ngày.', 'the Milky Way in a day.']], ['Vệ tinh của Trái Đất.', 'Earth\'s satellite.']),
 MC('H', ['Hình dạng nhìn thấy của Mặt Trăng thay đổi lặp lại sau khoảng', 'Moon phases repeat about every'], [['29,5 ngày (khoảng 1 tháng âm lịch).', '29.5 days.'], ['1 ngày.', '1 day.'], ['1 tuần.', '1 week.'], ['1 năm.', '1 year.']], ['Một tuần trăng.', 'One lunar cycle.']),
 MC('H', ['Từ ngày 1 đến ngày 15 âm lịch, phần sáng của Mặt Trăng nhìn thấy', 'From day 1 to 15, the lit part'], [['lớn dần.', 'grows.'], ['nhỏ dần.', 'shrinks.'], ['không đổi.', 'stays the same.'], ['biến mất.', 'disappears.']], ['Trăng đầu tháng lớn dần.', 'Waxing.']),
 MC('H', ['Pha trăng nhìn thấy vào khoảng ngày 7, 8 âm lịch là', 'Around day 7–8 we see'], [['trăng bán nguyệt đầu tháng (thượng huyền).', 'first quarter (half moon).'], ['trăng tròn.', 'full moon.'], ['không trăng.', 'new moon.'], ['trăng lưỡi liềm cuối tháng.', 'waning crescent.']], ['Một nửa sáng.', 'Half lit.']),
 MC('H', ['Hình dạng nhìn thấy của Mặt Trăng thay đổi vì', 'Moon phases change because'], [['vị trí Mặt Trăng so với Trái Đất và Mặt Trời thay đổi.', 'the Moon\'s position relative to Earth and Sun changes.'], ['Mặt Trăng bị co lại.', 'the Moon shrinks.'], ['mây che Mặt Trăng.', 'clouds cover it.'], ['Mặt Trăng tự tắt sáng.', 'it switches off.']], ['Ta thấy phần sáng khác nhau.', 'We see different lit parts.']),
 MC('V', ['Tết Trung thu (rằm tháng Tám) thường có trăng', 'At Mid-Autumn Festival (15th of 8th month) the moon is'], [['tròn.', 'full.'], ['lưỡi liềm.', 'crescent.'], ['bán nguyệt.', 'half.'], ['không nhìn thấy.', 'invisible.']], ['Rằm → trăng tròn.', 'Full moon.']),
 MC('V', ['Tối nay là ngày 22 âm lịch. Em dự đoán sẽ thấy', 'Tonight is lunar day 22. You will see'], [['trăng bán nguyệt cuối tháng (hạ huyền).', 'last quarter (half moon).'], ['trăng tròn.', 'full moon.'], ['không trăng.', 'no moon.'], ['trăng lưỡi liềm đầu tháng.', 'waxing crescent.']], ['Khoảng ngày 22 – 23.', 'Around 22–23.']),
 MC('V', ['Ngư dân ven biển thường theo dõi lịch âm vì', 'Fishers track the lunar calendar because'], [['pha Mặt Trăng liên quan đến thuỷ triều và ánh sáng đêm khi đi biển.', 'moon phases relate to tides and night light.'], ['Mặt Trăng phát nhiệt.', 'the Moon gives heat.'], ['Mặt Trăng làm gió.', 'the Moon makes wind.'], ['không có lí do.', 'no reason.']], ['Ứng dụng thực tế.', 'Practical use.']),
 MC('H', ['Trong hình, pha số mấy là trăng tròn?', 'Which picture is a full moon?'], [['Số (4).', 'Number (4).'], ['Số (1).', 'Number (1).'], ['Số (2).', 'Number (2).'], ['Số (3).', 'Number (3).']], ['🌕.', 'Full.'], { k: 'icons4', e: ['🌑', '🌒', '🌓', '🌕'] })
],
tf: [
 TF(['Nhóm em quan sát Mặt Trăng vào các ngày âm lịch 3, 8, 15, 23.', 'Watching the Moon on lunar days 3, 8, 15, 23.'], [
  [['Ngày 3 thấy trăng lưỡi liềm đầu tháng.', 'Day 3: waxing crescent.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Ngày 8 thấy trăng bán nguyệt đầu tháng.', 'Day 8: first quarter.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Ngày 15 thấy trăng tròn.', 'Day 15: full moon.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Ngày 23 không nhìn thấy Mặt Trăng.', 'Day 23: no moon.'], false, 'H', ['Bán nguyệt cuối tháng.', 'Last quarter.']]]),
 TF(['Mặt Trăng.', 'The Moon.'], [
  [['Mặt Trăng tự phát ra ánh sáng.', 'It makes its own light.'], false, 'B', ['Phản xạ ánh sáng Mặt Trời.', 'Reflects sunlight.']],
  [['Mặt Trăng quay quanh Trái Đất.', 'It orbits Earth.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Luôn có một nửa Mặt Trăng được Mặt Trời chiếu sáng.', 'Half of it is always sunlit.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Mặt Trăng thật sự thay đổi hình dạng mỗi ngày.', 'It really changes shape daily.'], false, 'H', ['Chỉ là hình dạng nhìn thấy.', 'Only appearance.']]]),
 TF(['Tuần trăng.', 'The lunar cycle.'], [
  [['Một tuần trăng khoảng 29,5 ngày.', 'About 29.5 days.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Nửa đầu tháng âm lịch, trăng khuyết dần.', 'First half: waning.'], false, 'H', ['Tròn dần.', 'Waxing.']],
  [['Nửa cuối tháng âm lịch, phần sáng nhỏ dần.', 'Second half: lit part shrinks.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Lịch âm của người Việt dựa vào tuần trăng.', 'The Vietnamese lunar calendar follows the Moon.'], true, 'V', ['Đúng.', 'Correct.']]]),
 TF(['Mô hình: đèn pin là Mặt Trời, quả bóng là Mặt Trăng, em đứng giữa là Trái Đất.', 'Model: torch = Sun, ball = Moon, you = Earth.'], [
  [['Khi quả bóng nằm giữa em và đèn, em thấy mặt tối của bóng.', 'Ball between you and torch: you see its dark side.'], true, 'H', ['Giống trăng mới.', 'Like new moon.']],
  [['Khi em nằm giữa đèn và bóng (không che), em thấy cả mặt sáng.', 'You between torch and ball: fully lit.'], true, 'H', ['Giống trăng tròn.', 'Like full moon.']],
  [['Mô hình giải thích được vì sao có các pha Mặt Trăng.', 'It explains phases.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Trong mô hình, quả bóng phải tự phát sáng.', 'The ball must glow by itself.'], false, 'V', ['Chỉ được chiếu sáng.', 'Only lit.']]]),
 TF(['Các pha của Mặt Trăng.', 'Moon phases.'], [
  [['Trăng lưỡi liềm đầu tháng sáng ở phía bên phải (nhìn từ Việt Nam).', 'Waxing crescent is lit on the right (from Viet Nam).'], true, 'V', ['Đúng.', 'Correct.']],
  [['Trăng tròn xảy ra khi Mặt Trăng ở giữa Trái Đất và Mặt Trời.', 'Full moon: Moon between Earth and Sun.'], false, 'V', ['Đó là trăng mới.', 'That is new moon.']],
  [['Có pha trăng bán nguyệt đầu tháng và cuối tháng.', 'There are first and last quarters.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Trăng khuyết cuối tháng xuất hiện sau rằm.', 'Waning gibbous comes after full moon.'], true, 'H', ['Đúng.', 'Correct.']]])
],
sa: [
 SA('B', 'num', '4', ['Trong hình, pha số mấy là trăng tròn?', 'Which is a full moon?'], ['<b>4</b>.', '<b>4</b>.'], { k: 'icons4', e: ['🌑', '🌒', '🌓', '🌕'] }),
 SA('B', 'num', '15', ['Trăng tròn (rằm) thường vào ngày bao nhiêu âm lịch?', 'Lunar day of the full moon?'], ['Ngày <b>15</b> (hoặc 16).', '<b>15</b>.']),
 SA('H', 'num', '1', ['Vào ngày mùng 1 âm lịch: (1) không thấy trăng; (2) trăng tròn; (3) trăng bán nguyệt.', 'Lunar day 1: (1) no moon (2) full (3) half.'], ['<b>1</b>.', '<b>1</b>.']),
 SA('H', 'num', '2', ['Ta thấy Mặt Trăng vì: (1) nó tự phát sáng; (2) nó được Mặt Trời chiếu sáng.', 'We see the Moon because (1) it glows (2) sunlight.'], ['<b>2</b>.', '<b>2</b>.']),
 SA('V', 'num', '2', ['Hình dạng nhìn thấy của Mặt Trăng lặp lại sau khoảng: (1) 1 tuần; (2) 1 tháng âm lịch; (3) 1 năm.', 'Phases repeat every (1) week (2) lunar month (3) year.'], ['<b>2</b>.', '<b>2</b>.']),
 SA('V', 'num', '3', ['Sắp xếp theo thời gian từ đầu tháng âm lịch: (1) trăng tròn; (2) trăng lưỡi liềm đầu tháng; (3) trăng bán nguyệt đầu tháng. Pha nào xuất hiện thứ hai? Ghi số của pha đó.', 'Order from month start: (1) full (2) waxing crescent (3) first quarter. Which comes second?'], ['Lưỡi liềm → bán nguyệt → tròn: <b>3</b>.', '<b>3</b>.'])
]};

BANKS.B54 = {
mc: [
 MC('B', ['Hệ Mặt Trời có bao nhiêu hành tinh?', 'How many planets are in the Solar System?'], [['8.', '8.'], ['9.', '9.'], ['7.', '7.'], ['10.', '10.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Hành tinh gần Mặt Trời nhất là', 'The planet closest to the Sun is'], [['Sao Thuỷ.', 'Mercury.'], ['Sao Kim.', 'Venus.'], ['Trái Đất.', 'Earth.'], ['Sao Hải Vương.', 'Neptune.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Hành tinh lớn nhất trong Hệ Mặt Trời là', 'The largest planet is'], [['Sao Mộc.', 'Jupiter.'], ['Trái Đất.', 'Earth.'], ['Sao Hoả.', 'Mars.'], ['Sao Thuỷ.', 'Mercury.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Trung tâm của Hệ Mặt Trời là', 'The centre of the Solar System is'], [['Mặt Trời.', 'the Sun.'], ['Trái Đất.', 'Earth.'], ['Mặt Trăng.', 'the Moon.'], ['Sao Mộc.', 'Jupiter.']], ['Các hành tinh quay quanh Mặt Trời.', 'Planets orbit the Sun.']),
 MC('H', ['Trái Đất là hành tinh thứ mấy tính từ Mặt Trời?', 'Earth is which planet from the Sun?'], [['Thứ ba.', 'Third.'], ['Thứ nhất.', 'First.'], ['Thứ hai.', 'Second.'], ['Thứ tư.', 'Fourth.']], ['Thuỷ, Kim, Trái Đất.', 'Mercury, Venus, Earth.']),
 MC('H', ['Đơn vị thiên văn (AU) xấp xỉ bằng', 'One astronomical unit (AU) is about'], [['khoảng cách trung bình từ Trái Đất đến Mặt Trời, khoảng 150 triệu km.', 'the Earth–Sun distance, ~150 million km.'], ['khoảng cách từ Trái Đất đến Mặt Trăng.', 'the Earth–Moon distance.'], ['bán kính Trái Đất.', 'Earth\'s radius.'], ['1 000 km.', '1,000 km.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Hành tinh có vành đai rõ nhất, dễ quan sát bằng kính thiên văn nhỏ là', 'The planet with the most obvious rings is'], [['Sao Thổ.', 'Saturn.'], ['Sao Hoả.', 'Mars.'], ['Sao Kim.', 'Venus.'], ['Trái Đất.', 'Earth.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Hành tinh càng xa Mặt Trời thì thời gian quay một vòng quanh Mặt Trời', 'The farther a planet is from the Sun, its orbit time'], [['càng dài.', 'is longer.'], ['càng ngắn.', 'is shorter.'], ['luôn bằng 1 năm.', 'is always 1 year.'], ['bằng 1 ngày.', 'is 1 day.']], ['Quỹ đạo dài hơn.', 'Longer path.']),
 MC('V', ['Sao Hôm, sao Mai mà người Việt thấy lúc chiều tối hoặc sáng sớm thực chất là', 'The "evening/morning star" seen in Viet Nam is really'], [['Sao Kim.', 'Venus.'], ['Sao Mộc.', 'Jupiter.'], ['Mặt Trăng.', 'the Moon.'], ['Sao Bắc Cực.', 'Polaris.']], ['Hành tinh sáng nhất.', 'Brightest planet.']),
 MC('V', ['Trái Đất có sự sống mà Sao Kim, Sao Hoả gần như không, một lí do là', 'Earth has life, unlike Venus and Mars, partly because'], [['Trái Đất có khoảng cách tới Mặt Trời phù hợp, có nước lỏng và không khí.', 'it is at the right distance, with liquid water and air.'], ['Trái Đất lớn nhất.', 'it is the largest.'], ['Trái Đất gần Mặt Trời nhất.', 'it is closest to the Sun.'], ['Trái Đất có vành đai.', 'it has rings.']], ['Điều kiện thuận lợi.', 'Suitable conditions.']),
 MC('V', ['Sao Hoả cách Mặt Trời khoảng 1,5 AU. Khoảng cách đó gần bằng', 'Mars is about 1.5 AU from the Sun, i.e. about'], [['225 triệu km.', '225 million km.'], ['150 triệu km.', '150 million km.'], ['15 triệu km.', '15 million km.'], ['1,5 triệu km.', '1.5 million km.']], ['1,5 × 150 = 225.', '225.']),
 MC('H', ['Trong hình, thiên thể số mấy là hành tinh có vành đai rõ?', 'Which shows a ringed planet?'], [['Số (2).', 'Number (2).'], ['Số (1).', 'Number (1).'], ['Số (3).', 'Number (3).'], ['Số (4).', 'Number (4).']], ['Sao Thổ.', 'Saturn.'], { k: 'icons4', e: ['🌞', '🪐', '🌍', '☄️'] })
],
tf: [
 TF(['Thứ tự các hành tinh từ gần đến xa Mặt Trời: Thuỷ, Kim, Trái Đất, Hoả, Mộc, Thổ, Thiên Vương, Hải Vương.', 'Planet order: Mercury … Neptune.'], [
  [['Sao Hải Vương xa Mặt Trời nhất.', 'Neptune is farthest.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Sao Hoả nằm giữa Trái Đất và Sao Mộc.', 'Mars is between Earth and Jupiter.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Sao Kim xa Mặt Trời hơn Trái Đất.', 'Venus is farther than Earth.'], false, 'H', ['Gần hơn.', 'Closer.']],
  [['Có 4 hành tinh nằm xa Mặt Trời hơn Sao Hoả.', 'Four planets lie beyond Mars.'], true, 'V', ['Mộc, Thổ, Thiên Vương, Hải Vương.', 'Yes.']]]),
 TF(['Hệ Mặt Trời.', 'The Solar System.'], [
  [['Mặt Trời là ngôi sao ở trung tâm.', 'The Sun is the central star.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Các hành tinh quay quanh Mặt Trời.', 'Planets orbit the Sun.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Ngoài hành tinh còn có vệ tinh, tiểu hành tinh, sao chổi.', 'There are also moons, asteroids, comets.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Mặt Trăng là một hành tinh của Hệ Mặt Trời.', 'The Moon is a planet.'], false, 'H', ['Vệ tinh.', 'A satellite.']]]),
 TF(['Kích thước các hành tinh.', 'Planet sizes.'], [
  [['Sao Mộc lớn nhất.', 'Jupiter is largest.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Sao Thuỷ nhỏ nhất.', 'Mercury is smallest.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Trái Đất lớn hơn Sao Mộc.', 'Earth is bigger than Jupiter.'], false, 'B', ['Nhỏ hơn nhiều.', 'Much smaller.']],
  [['Mặt Trời lớn hơn tất cả các hành tinh.', 'The Sun is bigger than every planet.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Đơn vị thiên văn (AU).', 'The astronomical unit.'], [
  [['1 AU là khoảng cách trung bình Trái Đất – Mặt Trời.', '1 AU = Earth–Sun distance.'], true, 'B', ['Đúng.', 'Correct.']],
  [['1 AU khoảng 150 triệu km.', '≈ 150 million km.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Dùng AU để đo khoảng cách giữa các hành tinh cho gọn.', 'AU keeps planet distances compact.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Sao Thuỷ cách Mặt Trời hơn 1 AU.', 'Mercury is over 1 AU away.'], false, 'V', ['Gần hơn Trái Đất (dưới 1 AU).', 'Under 1 AU.']]]),
 TF(['Quan sát bầu trời đêm bằng mắt thường.', 'Naked-eye sky watching.'], [
  [['Có thể thấy Sao Kim lúc chiều tối hoặc sáng sớm.', 'Venus can be seen at dusk or dawn.'], true, 'H', ['Sao Hôm, sao Mai.', 'Yes.']],
  [['Hành tinh sáng vì phản xạ ánh sáng Mặt Trời.', 'Planets shine by reflected sunlight.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Có thể dễ dàng thấy Sao Hải Vương bằng mắt thường.', 'Neptune is easy to see by eye.'], false, 'V', ['Quá xa, mờ.', 'Too faint.']],
  [['Nên quan sát ở nơi tối, ít đèn.', 'Observe somewhere dark.'], true, 'B', ['Đúng.', 'Correct.']]])
],
sa: [
 SA('B', 'num', '2', ['Trong hình, thiên thể số mấy là hành tinh có vành đai rõ?', 'Which is the ringed planet?'], ['Sao Thổ: <b>2</b>.', '<b>2</b>.'], { k: 'icons4', e: ['🌞', '🪐', '🌍', '☄️'] }),
 SA('B', 'num', '8', ['Hệ Mặt Trời có bao nhiêu hành tinh?', 'How many planets?'], ['<b>8</b>.', '<b>8</b>.']),
 SA('H', 'num', '3', ['Trái Đất là hành tinh thứ mấy tính từ Mặt Trời?', 'Earth\'s position from the Sun?'], ['<b>3</b>.', '<b>3</b>.']),
 SA('H', 'num', '4', ['Hành tinh: (1) Thuỷ; (2) Kim; (3) Hoả; (4) Mộc. Hành tinh số mấy lớn nhất?', '(1) Mercury (2) Venus (3) Mars (4) Jupiter. Largest?'], ['<b>4</b>.', '<b>4</b>.']),
 SA('V', 'num', '750', ['Sao Mộc cách Mặt Trời khoảng 5 AU. Biết 1 AU ≈ 150 triệu km, khoảng cách đó gần bằng bao nhiêu triệu km?', 'Jupiter ≈ 5 AU; 1 AU ≈ 150 million km. Distance in million km?'], ['5 × 150 = <b>750</b>.', '<b>750</b>.']),
 SA('V', 'set', '124', ['Hành tinh gần Mặt Trời hơn Sao Hoả: (1) Thuỷ; (2) Kim; (3) Mộc; (4) Trái Đất. Ghi các số tăng dần.', 'Closer than Mars: (1) Mercury (2) Venus (3) Jupiter (4) Earth.'], ['<b>124</b>.', '<b>124</b>.'])
]};

BANKS.B55 = {
mc: [
 MC('B', ['Ngân Hà là', 'The Milky Way is'], [['thiên hà chứa Hệ Mặt Trời của chúng ta.', 'the galaxy containing our Solar System.'], ['một hành tinh.', 'a planet.'], ['một vệ tinh.', 'a moon.'], ['một dòng sông trên Trái Đất.', 'a river on Earth.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Thiên hà là', 'A galaxy is'], [['tập hợp gồm rất nhiều ngôi sao, hành tinh, bụi và khí.', 'a huge system of stars, planets, dust and gas.'], ['một ngôi sao lớn.', 'one big star.'], ['một hành tinh có vành đai.', 'a ringed planet.'], ['một đám mây trên trời.', 'a cloud.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Vào đêm trời quang, ở nơi tối, ta có thể thấy Ngân Hà như', 'On a clear dark night the Milky Way looks like'], [['một dải sáng mờ vắt ngang bầu trời.', 'a faint band of light across the sky.'], ['một quả cầu đỏ.', 'a red ball.'], ['một tia chớp.', 'lightning.'], ['một cầu vồng.', 'a rainbow.']], ['Hàng tỉ ngôi sao ở xa.', 'Billions of distant stars.']),
 MC('B', ['Ngân Hà chứa khoảng', 'The Milky Way contains about'], [['hàng trăm tỉ ngôi sao.', 'hundreds of billions of stars.'], ['10 ngôi sao.', '10 stars.'], ['1 ngôi sao.', '1 star.'], ['8 ngôi sao.', '8 stars.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Năm ánh sáng là', 'A light-year is'], [['quãng đường ánh sáng đi được trong 1 năm.', 'the distance light travels in a year.'], ['thời gian 1 năm.', 'a time of one year.'], ['độ sáng của Mặt Trời.', 'the Sun\'s brightness.'], ['khoảng cách Trái Đất – Mặt Trăng.', 'Earth–Moon distance.']], ['Đơn vị đo khoảng cách.', 'A distance unit.']),
 MC('H', ['Hệ Mặt Trời nằm ở', 'The Solar System lies'], [['trên một nhánh xoắn của Ngân Hà, cách xa tâm.', 'in a spiral arm, far from the centre.'], ['ngay tại tâm Ngân Hà.', 'at the galactic centre.'], ['bên ngoài mọi thiên hà.', 'outside all galaxies.'], ['bên trong Mặt Trời.', 'inside the Sun.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Ngân Hà có hình dạng', 'The Milky Way is shaped like'], [['đĩa xoắn ốc.', 'a spiral disc.'], ['hình lập phương.', 'a cube.'], ['hình tam giác.', 'a triangle.'], ['hình trụ.', 'a cylinder.']], ['Thiên hà xoắn ốc.', 'Spiral galaxy.']),
 MC('H', ['Để đo khoảng cách giữa các ngôi sao, người ta thường dùng', 'Distances between stars are given in'], [['năm ánh sáng.', 'light-years.'], ['mét.', 'metres.'], ['kilôgam.', 'kilograms.'], ['niutơn.', 'newtons.']], ['Khoảng cách rất lớn.', 'Huge distances.']),
 MC('V', ['Ở thành phố nhiều đèn, khó thấy Ngân Hà vì', 'In bright cities the Milky Way is hard to see because of'], [['ô nhiễm ánh sáng làm bầu trời sáng, che ánh sao mờ.', 'light pollution brightening the sky.'], ['Ngân Hà chỉ có ở nông thôn.', 'it only exists in the countryside.'], ['nhà quá cao.', 'tall buildings only.'], ['Ngân Hà tắt vào ban đêm.', 'it switches off at night.']], ['Ô nhiễm ánh sáng.', 'Light pollution.']),
 MC('V', ['Ánh sáng từ một ngôi sao cách 4 năm ánh sáng đến Trái Đất mất khoảng', 'Light from a star 4 light-years away takes'], [['4 năm.', '4 years.'], ['4 ngày.', '4 days.'], ['4 giờ.', '4 hours.'], ['4 giây.', '4 seconds.']], ['Theo định nghĩa năm ánh sáng.', 'By definition.']),
 MC('V', ['Sắp xếp từ nhỏ đến lớn đúng là', 'Correct order small → large:'], [['Trái Đất → Hệ Mặt Trời → Ngân Hà.', 'Earth → Solar System → Milky Way.'], ['Ngân Hà → Trái Đất → Hệ Mặt Trời.', 'Milky Way → Earth → Solar System.'], ['Hệ Mặt Trời → Trái Đất → Ngân Hà.', 'Solar System → Earth → Milky Way.'], ['Ngân Hà → Hệ Mặt Trời → Trái Đất.', 'Milky Way → Solar System → Earth.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Trong hình, số mấy minh hoạ một thiên hà?', 'Which picture shows a galaxy?'], [['Số (3).', 'Number (3).'], ['Số (1).', 'Number (1).'], ['Số (2).', 'Number (2).'], ['Số (4).', 'Number (4).']], ['🌌.', 'Galaxy.'], { k: 'icons4', e: ['🌍', '🌞', '🌌', '🌙'] })
],
tf: [
 TF(['Ngân Hà.', 'The Milky Way.'], [
  [['Ngân Hà là một thiên hà.', 'It is a galaxy.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Hệ Mặt Trời nằm trong Ngân Hà.', 'The Solar System is inside it.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Ngân Hà chỉ gồm 8 ngôi sao.', 'It has only 8 stars.'], false, 'B', ['Hàng trăm tỉ.', 'Hundreds of billions.']],
  [['Ngân Hà có dạng đĩa xoắn ốc.', 'It is a spiral disc.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Năm ánh sáng.', 'Light-years.'], [
  [['Năm ánh sáng là đơn vị đo khoảng cách.', 'A light-year measures distance.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Năm ánh sáng là đơn vị đo thời gian.', 'It measures time.'], false, 'H', ['Đo khoảng cách.', 'Distance.']],
  [['1 năm ánh sáng là quãng đường rất lớn, khoảng 9 460 tỉ km.', 'About 9,460 billion km.'], true, 'V', ['Đúng.', 'Correct.']],
  [['Dùng năm ánh sáng để đo khoảng cách giữa các ngôi sao.', 'Used for star distances.'], true, 'B', ['Đúng.', 'Correct.']]]),
 TF(['Quan sát bầu trời đêm ở vùng quê không có đèn.', 'Night sky in a dark village.'], [
  [['Có thể thấy dải Ngân Hà.', 'You may see the Milky Way.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Thấy nhiều sao hơn ở thành phố.', 'More stars than in a city.'], true, 'H', ['Ít ô nhiễm ánh sáng.', 'Less light pollution.']],
  [['Dải Ngân Hà là một đám mây nước.', 'The band is a water cloud.'], false, 'H', ['Là ánh sáng của nhiều sao.', 'Starlight.']],
  [['Nên tắt bớt đèn không cần thiết để bảo vệ bầu trời đêm.', 'Switch off needless lights to protect dark skies.'], true, 'V', ['Đúng.', 'Correct.']]]),
 TF(['Vị trí của chúng ta trong vũ trụ.', 'Our place in the universe.'], [
  [['Trái Đất thuộc Hệ Mặt Trời.', 'Earth belongs to the Solar System.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Hệ Mặt Trời thuộc Ngân Hà.', 'The Solar System is in the Milky Way.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Ngân Hà là thiên hà duy nhất trong vũ trụ.', 'It is the only galaxy.'], false, 'H', ['Có rất nhiều thiên hà.', 'There are many.']],
  [['Hệ Mặt Trời nằm ở tâm Ngân Hà.', 'The Solar System is at the centre.'], false, 'H', ['Ở một nhánh, xa tâm.', 'In an arm.']]]),
 TF(['Bạn Minh nói: "Ánh sáng từ các ngôi sao xa mà ta thấy tối nay đã rời ngôi sao từ rất lâu".', 'Minh: "Starlight we see tonight left the stars long ago."'], [
  [['Ý kiến của Minh đúng.', 'Minh is right.'], true, 'V', ['Sao ở rất xa.', 'Stars are far.']],
  [['Ánh sáng cần thời gian để đi tới Trái Đất.', 'Light takes time to travel.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Ngôi sao cách 100 năm ánh sáng thì ánh sáng đi tới ta mất khoảng 100 năm.', '100 light-years → ~100 years.'], true, 'V', ['Đúng.', 'Correct.']],
  [['Ánh sáng đi tới Trái Đất ngay lập tức, không mất thời gian.', 'Light arrives instantly.'], false, 'H', ['Có mất thời gian.', 'It takes time.']]])
],
sa: [
 SA('B', 'num', '3', ['Trong hình, số mấy minh hoạ một thiên hà?', 'Which shows a galaxy?'], ['<b>3</b>.', '<b>3</b>.'], { k: 'icons4', e: ['🌍', '🌞', '🌌', '🌙'] }),
 SA('B', 'num', '1', ['Hệ Mặt Trời nằm trong: (1) Ngân Hà; (2) Mặt Trăng; (3) Sao Mộc.', 'The Solar System is in (1) the Milky Way (2) the Moon (3) Jupiter.'], ['<b>1</b>.', '<b>1</b>.']),
 SA('H', 'num', '2', ['Năm ánh sáng là đơn vị đo: (1) thời gian; (2) khoảng cách; (3) khối lượng.', 'A light-year measures (1) time (2) distance (3) mass.'], ['<b>2</b>.', '<b>2</b>.']),
 SA('H', 'num', '10', ['Một ngôi sao cách Trái Đất 10 năm ánh sáng. Ánh sáng từ ngôi sao đó đến Trái Đất mất khoảng bao nhiêu năm?', 'A star 10 light-years away. Years for its light to reach us?'], ['<b>10</b> năm.', '<b>10</b>.']),
 SA('V', 'set', '13', ['Muốn quan sát Ngân Hà rõ, em nên: (1) chọn đêm trời quang, không trăng; (2) đứng dưới cột đèn sáng; (3) đến nơi xa đèn thành phố; (4) chọn đêm trăng tròn. Ghi các số tăng dần.', 'To see the Milky Way: (1) clear moonless night (2) under a streetlight (3) away from city lights (4) full-moon night.'], ['<b>13</b>.', '<b>13</b>.']),
 SA('V', 'num', '2', ['Sắp xếp từ nhỏ đến lớn: (1) Ngân Hà; (2) Trái Đất; (3) Hệ Mặt Trời. Ghi số của thiên thể nhỏ nhất.', 'Small → large: (1) Milky Way (2) Earth (3) Solar System. Smallest?'], ['Trái Đất: <b>2</b>.', '<b>2</b>.'])
]};

Object.assign(BANKS.B52, { cl: [CL(['Sao, hành tinh hay vệ tinh?', 'Star, planet or moon?'], [['Sao', 'Star'], ['Hành tinh', 'Planet'], ['Vệ tinh', 'Moon']], [[['Mặt Trời', 'Sun'], 0], [['Trái Đất', 'Earth'], 1], [['Sao Hoả', 'Mars'], 1], [['Mặt Trăng', 'the Moon'], 2]])], fl: [FL(['Mặt Trời mọc ở hướng ___.', 'The Sun rises in the ___.'], ['Đông', 'east'])] });
Object.assign(BANKS.B53, { od: [OD(['Sắp xếp các pha từ đầu tháng âm lịch.', 'Order the phases from the start of the lunar month.'], [['Không trăng (trăng mới)', 'New moon'], ['Trăng lưỡi liềm đầu tháng', 'Waxing crescent'], ['Trăng bán nguyệt đầu tháng', 'First quarter'], ['Trăng tròn', 'Full moon'], ['Trăng bán nguyệt cuối tháng', 'Last quarter'], ['Trăng lưỡi liềm cuối tháng', 'Waning crescent']])], fl: [FL(['Ta thấy Mặt Trăng vì nó được ___ chiếu sáng.', 'We see the Moon because the ___ lights it.'], ['Mặt Trời', 'Sun'])] });
Object.assign(BANKS.B54, { od: [OD(['Sắp xếp hành tinh từ gần đến xa Mặt Trời.', 'Order planets from the Sun.'], [['Sao Thuỷ', 'Mercury'], ['Sao Kim', 'Venus'], ['Trái Đất', 'Earth'], ['Sao Hoả', 'Mars'], ['Sao Mộc', 'Jupiter'], ['Sao Thổ', 'Saturn'], ['Sao Thiên Vương', 'Uranus'], ['Sao Hải Vương', 'Neptune']])], mt: [MT(['Ghép hành tinh với đặc điểm.', 'Match planet to feature.'], [[['Sao Thuỷ', 'Mercury'], ['Gần Mặt Trời nhất', 'Closest to the Sun']], [['Sao Mộc', 'Jupiter'], ['Lớn nhất', 'Largest']], [['Sao Thổ', 'Saturn'], ['Vành đai rõ nhất', 'Clearest rings']], [['Sao Kim', 'Venus'], ['Sao Hôm, sao Mai', 'Evening/morning star']]])] });
Object.assign(BANKS.B55, { od: [OD(['Sắp xếp từ nhỏ đến lớn.', 'Order small → large.'], [['Mặt Trăng', 'the Moon'], ['Trái Đất', 'Earth'], ['Hệ Mặt Trời', 'Solar System'], ['Ngân Hà', 'Milky Way']])], fl: [FL(['Quãng đường ánh sáng đi được trong 1 năm gọi là 1 năm ___.', 'Distance light travels in a year is a ___-year.'], ['ánh sáng', 'light'])] });

OCHU[10] = {
  tuKhoa: 'MẶTTRỜI', goiY: 'Ngôi sao ở trung tâm hệ hành tinh của chúng ta (2 từ).',
  hang: [
    ['SAOMỘC', 'Hành tinh lớn nhất trong Hệ Mặt Trời (2 từ).'],
    ['NGÂNHÀ', 'Thiên hà chứa Hệ Mặt Trời (2 từ).'],
    ['TRĂNGTRÒN', 'Pha Mặt Trăng nhìn thấy vào ngày rằm (2 từ).'],
    ['VỆTINH', 'Mặt Trăng là … tự nhiên của Trái Đất (2 từ).'],
    ['TRÁIĐẤT', 'Hành tinh thứ ba tính từ Mặt Trời (2 từ).'],
    ['SAOTHỔ', 'Hành tinh có vành đai rõ nhất (2 từ).'],
    ['THIÊNHÀ', 'Tập hợp hàng trăm tỉ ngôi sao, khí và bụi (2 từ).']
  ]
};
