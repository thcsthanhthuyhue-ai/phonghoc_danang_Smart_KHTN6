/* =====================================================================
   CHƯƠNG VIII – LỰC TRONG ĐỜI SỐNG – ngân hàng câu hỏi song ngữ Việt – Anh
   Bài 40 – 45. Cách viết: MC / TF / SA / MT / FL / MS / OD / CL (xem js/thu-vien.js)
   ===================================================================== */
themChuong({
  so: 8, thuMuc: 'chuong8',
  ten: L('Chương VIII. Lực trong đời sống', 'Chapter VIII. Forces in everyday life', 'Chapter VIII. Forces'),
  kiemTra: { name: L('Kiểm tra tổng hợp Chương VIII', 'Chapter VIII review test', 'Chapter VIII review test'), desc: L('Câu hỏi trộn từ Bài 40 – 45: lực, biểu diễn lực, biến dạng lò xo, trọng lượng, ma sát, lực cản của nước.', 'Questions from Lessons 40 – 45.', 'Questions from Lessons 40 – 45.') },
  bai: [
    { id: 'B40', icon: '🤜', name: L('Bài 40. Lực là gì?', 'Lesson 40. What is a force?', 'Lesson 40. Force'), desc: L('Lực đẩy, lực kéo; lực tiếp xúc – không tiếp xúc; tác dụng của lực.', 'Pushes and pulls, contact and non-contact forces, effects.', 'Forces.'), lab: 'bai40.html' },
    { id: 'B41', icon: '➡️', name: L('Bài 41. Biểu diễn lực', 'Lesson 41. Representing forces', 'Lesson 41. Force arrows'), desc: L('Mũi tên lực: điểm đặt, phương, chiều, độ lớn theo tỉ xích.', 'Force arrows: point, direction, size to scale.', 'Force arrows.'), lab: 'bai41.html' },
    { id: 'B42', icon: '🌀', name: L('Bài 42. Biến dạng của lò xo', 'Lesson 42. Stretching a spring', 'Lesson 42. Springs'), desc: L('Treo quả nặng, đo độ dãn, vẽ đồ thị; lực kế.', 'Hang masses, measure extension, plot; spring balance.', 'Springs.'), lab: 'bai42.html' },
    { id: 'B43', icon: '🌍', name: L('Bài 43. Trọng lượng, lực hấp dẫn', 'Lesson 43. Weight and gravity', 'Lesson 43. Weight'), desc: L('Khối lượng – trọng lượng; trọng lượng trên Trái Đất và Mặt Trăng.', 'Mass and weight on Earth and the Moon.', 'Weight.'), lab: 'bai43.html' },
    { id: 'B44', icon: '🧱', name: L('Bài 44. Lực ma sát', 'Lesson 44. Friction', 'Lesson 44. Friction'), desc: L('Ma sát nghỉ, ma sát trượt trên các mặt; lợi và hại của ma sát.', 'Static and sliding friction; pros and cons.', 'Friction.'), lab: 'bai44.html' },
    { id: 'B45', icon: '🚤', name: L('Bài 45. Lực cản của nước', 'Lesson 45. Water resistance', 'Lesson 45. Water resistance'), desc: L('Đua thuyền: hình dạng và diện tích mặt cản ảnh hưởng đến lực cản.', 'Boat race: shape and frontal area vs resistance.', 'Water resistance.'), lab: 'bai45.html' }
  ]
});

BANKS.B40 = {
mc: [
 MC('B', ['Đơn vị đo lực là', 'The unit of force is'], [['niutơn (N).', 'the newton (N).'], ['kilôgam (kg).', 'the kilogram (kg).'], ['mét (m).', 'the metre (m).'], ['jun (J).', 'the joule (J).']], ['Kí hiệu N.', 'Symbol N.']),
 MC('B', ['Lực là', 'A force is'], [['sự đẩy hoặc sự kéo của vật này lên vật khác.', 'a push or a pull of one object on another.'], ['khối lượng của vật.', 'the mass of an object.'], ['độ dài quãng đường vật đi.', 'the distance travelled.'], ['nhiệt độ của vật.', 'the temperature of an object.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Lực nào sau đây là lực không tiếp xúc?', 'Which is a non-contact force?'], [['Lực hút của nam châm lên đinh sắt đặt gần.', 'A magnet pulling a nearby iron nail.'], ['Tay đẩy cánh cửa.', 'A hand pushing a door.'], ['Chân đá quả bóng.', 'A foot kicking a ball.'], ['Người kéo chiếc xe.', 'A person pulling a cart.']], ['Nam châm hút được sắt dù không chạm vào.', 'Acts without touching.']),
 MC('B', ['Khi em kéo chiếc ngăn kéo ra, tay em tác dụng lên ngăn kéo', 'When you open a drawer your hand exerts'], [['lực kéo.', 'a pull.'], ['lực đẩy.', 'a push.'], ['lực hấp dẫn.', 'gravity.'], ['lực từ.', 'a magnetic force.']], ['Kéo về phía mình.', 'Towards you.']),
 MC('H', ['Quả bóng đang lăn chậm dần rồi dừng lại khi em dùng chân chặn. Lực của chân đã làm quả bóng', 'You stop a rolling ball with your foot. The force'], [['thay đổi tốc độ (dừng lại).', 'changed its speed (stopped it).'], ['biến dạng mãi mãi.', 'deformed it forever.'], ['tăng khối lượng.', 'increased its mass.'], ['nóng lên.', 'heated it.']], ['Lực làm thay đổi tốc độ.', 'Change of speed.']),
 MC('H', ['Dùng tay bóp quả bóng cao su, quả bóng bị méo. Đó là tác dụng', 'Squeezing a rubber ball changes its shape. This is'], [['làm vật biến dạng.', 'deformation.'], ['làm vật đổi hướng.', 'change of direction.'], ['làm vật nhanh lên.', 'speeding up.'], ['không có tác dụng gì.', 'no effect.']], ['Biến dạng = thay đổi hình dạng.', 'Shape change.']),
 MC('H', ['Cầu thủ đánh đầu làm quả bóng đổi hướng bay. Lực của đầu', 'A header changes the ball\'s direction. The force'], [['làm thay đổi hướng chuyển động của quả bóng.', 'changes the ball\'s direction of motion.'], ['làm quả bóng đứng yên mãi.', 'keeps the ball still forever.'], ['là lực không tiếp xúc.', 'is a non-contact force.'], ['không tác dụng lên quả bóng.', 'does not act on the ball.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Quả táo rơi từ cành cây xuống đất là do', 'An apple falls from the tree because of'], [['lực hút của Trái Đất.', 'Earth\'s pull (gravity).'], ['lực đẩy của gió.', 'the wind.'], ['lực ma sát.', 'friction.'], ['lực của cành cây.', 'the branch.']], ['Lực không tiếp xúc.', 'Non-contact.']),
 MC('V', ['Bạn Nam đá quả bóng: bóng vừa bị lõm vào một chút vừa bay đi. Lực của chân đã', 'Nam kicks a ball: it dents a little and flies off. The force'], [['vừa làm bóng biến dạng, vừa làm bóng thay đổi tốc độ.', 'both deformed it and changed its speed.'], ['chỉ làm bóng biến dạng.', 'only deformed it.'], ['chỉ làm bóng đổi màu.', 'only changed its colour.'], ['không có tác dụng.', 'had no effect.']], ['Một lực có thể gây nhiều tác dụng cùng lúc.', 'Several effects at once.']),
 MC('V', ['Muốn chiếc xe đẩy hàng đang đứng yên bắt đầu chuyển động, em cần', 'To start a still trolley moving you must'], [['tác dụng lực đẩy hoặc kéo lên xe.', 'push or pull it.'], ['nhìn chằm chằm vào xe.', 'stare at it.'], ['chờ xe tự chạy.', 'wait for it to move.'], ['sơn lại xe.', 'paint it.']], ['Cần có lực.', 'A force is needed.']),
 MC('V', ['Thủ môn bắt dính quả bóng đang bay tới. Lực của tay thủ môn đã', 'A goalkeeper catches a flying ball. The hands'], [['làm quả bóng dừng lại.', 'stop the ball.'], ['làm quả bóng nhanh hơn.', 'speed it up.'], ['là lực không tiếp xúc.', 'exert a non-contact force.'], ['làm quả bóng nặng hơn.', 'make it heavier.']], ['Thay đổi tốc độ đến 0.', 'Speed to zero.']),
 MC('H', ['Trong hình, trường hợp số mấy là lực không tiếp xúc?', 'Which picture shows a non-contact force?'], [['Số (3).', 'Number (3).'], ['Số (1).', 'Number (1).'], ['Số (2).', 'Number (2).'], ['Số (4).', 'Number (4).']], ['Nam châm hút từ xa.', 'Magnet.'], { k: 'icons4', e: ['⚽', '🛒', '🧲', '🏋️'] })
],
tf: [
 TF(['Bạn An đẩy thùng hàng trên sàn nhà: thùng bắt đầu trượt đi.', 'An pushes a box; it starts sliding.'], [
  [['Tay An tác dụng lực đẩy lên thùng.', 'An exerts a push on the box.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Lực của tay An là lực tiếp xúc.', 'It is a contact force.'], true, 'B', ['Tay chạm vào thùng.', 'Hand touches.']],
  [['Lực đã làm thay đổi tốc độ của thùng.', 'The force changed the box\'s speed.'], true, 'H', ['Từ đứng yên → chuyển động.', 'From rest to moving.']],
  [['Thùng tự chuyển động, không cần lực.', 'The box moved by itself.'], false, 'H', ['Cần có lực.', 'A force was needed.']]]),
 TF(['Các tác dụng của lực.', 'Effects of forces.'], [
  [['Lực có thể làm vật biến dạng.', 'Forces can change shape.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Lực có thể làm thay đổi tốc độ của vật.', 'Forces can change speed.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Lực có thể làm thay đổi hướng chuyển động.', 'Forces can change direction.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Lực luôn làm vật chuyển động nhanh lên.', 'Forces always speed things up.'], false, 'H', ['Có thể làm chậm lại, dừng lại.', 'They can slow things down.']]]),
 TF(['Phân loại lực tiếp xúc và lực không tiếp xúc.', 'Contact and non-contact forces.'], [
  [['Lực hút của Trái Đất lên quả táo là lực không tiếp xúc.', 'Gravity on an apple is non-contact.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Lực của vợt đánh vào quả cầu lông là lực tiếp xúc.', 'A racket hitting a shuttlecock is contact.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Lực của nam châm hút kẹp giấy đặt cách 1 cm là lực tiếp xúc.', 'A magnet pulling a clip 1 cm away is contact.'], false, 'H', ['Không tiếp xúc.', 'Non-contact.']],
  [['Lực của gió thổi căng cánh buồm là lực tiếp xúc.', 'Wind on a sail is contact.'], true, 'V', ['Không khí chạm vào buồm.', 'Air touches the sail.']]]),
 TF(['Kéo dãn sợi dây cao su rồi thả tay.', 'Stretch a rubber band and let go.'], [
  [['Khi kéo, dây cao su bị biến dạng.', 'It deforms when stretched.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Lực kéo của tay là lực tiếp xúc.', 'The pull is a contact force.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Khi thả tay, dây cao su co lại gần như hình dạng ban đầu.', 'It returns roughly to shape.'], true, 'H', ['Biến dạng đàn hồi.', 'Elastic.']],
  [['Kéo càng mạnh thì dây cao su dãn càng ít.', 'Pulling harder stretches it less.'], false, 'H', ['Càng mạnh càng dãn nhiều.', 'More force, more stretch.']]]),
 TF(['Một xe ô tô đồ chơi đang chạy thẳng, em dùng tay đẩy nhẹ vào một bên thân xe.', 'A toy car runs straight; you push its side.'], [
  [['Xe có thể bị đổi hướng chuyển động.', 'The car may change direction.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Lực của tay là lực tiếp xúc.', 'Contact force.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Lực của tay không có tác dụng gì vì xe đang chạy.', 'No effect because it is moving.'], false, 'H', ['Có tác dụng.', 'It has an effect.']],
  [['Lực càng lớn thì xe đổi hướng càng rõ.', 'A bigger push changes direction more.'], true, 'V', ['Đúng.', 'Correct.']]])
],
sa: [
 SA('B', 'num', '3', ['Trong hình, trường hợp số mấy là lực không tiếp xúc?', 'Which is a non-contact force?'], ['Nam châm: <b>3</b>.', '<b>3</b>.'], { k: 'icons4', e: ['⚽', '🛒', '🧲', '🏋️'] }),
 SA('B', 'set', '23', ['Lực nào là lực không tiếp xúc: (1) tay đẩy cửa; (2) Trái Đất hút quả táo; (3) nam châm hút đinh sắt đặt gần; (4) chân đá bóng? Ghi các số theo thứ tự tăng dần.', 'Non-contact: (1) push door (2) gravity on apple (3) magnet on nail (4) kick. Increasing order.'], ['<b>23</b>.', '<b>23</b>.']),
 SA('H', 'set', '13', ['Lực làm vật biến dạng: (1) bóp quả bóng cao su; (2) đẩy xe đang đứng yên; (3) kéo dãn lò xo; (4) đánh đầu làm bóng đổi hướng. Ghi các số tăng dần.', 'Deformation: (1) squeeze ball (2) push still cart (3) stretch spring (4) header. Increasing.'], ['<b>13</b>.', '<b>13</b>.']),
 SA('H', 'num', '2', ['Quả bóng đang bay bị bạn đánh đầu đổi hướng. Đây là tác dụng nào: (1) làm biến dạng; (2) làm đổi hướng chuyển động; (3) làm tăng khối lượng?', 'A header: (1) deform (2) change direction (3) add mass?'], ['<b>2</b>.', '<b>2</b>.']),
 SA('V', 'set', '124', ['Trong các việc sau, việc nào cần dùng lực kéo: (1) kéo co; (2) mở ngăn kéo; (3) đẩy xe hàng; (4) kéo nước từ giếng lên? Ghi các số tăng dần.', 'Which need a pull: (1) tug of war (2) open drawer (3) push trolley (4) draw water from a well?'], ['<b>124</b>.', '<b>124</b>.']),
 SA('V', 'num', '1', ['Bạn Hoa nói: "Muốn xe đạp đang chạy dừng lại thì phải tác dụng lực (bóp phanh)". Ghi 1 nếu đúng, 0 nếu sai.', '"To stop a moving bike you must apply a force (brakes)." 1 = true, 0 = false.'], ['Đúng: <b>1</b>.', '<b>1</b>.'])
]};

BANKS.B41 = {
mc: [
 MC('B', ['Lực được biểu diễn bằng', 'A force is shown by'], [['một mũi tên.', 'an arrow.'], ['một đoạn thẳng không có mũi.', 'a plain line segment.'], ['một hình tròn.', 'a circle.'], ['một dấu chấm.', 'a dot.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Gốc của mũi tên biểu diễn lực cho biết', 'The tail of a force arrow shows'], [['điểm đặt của lực.', 'where the force acts.'], ['độ lớn của lực.', 'the size of the force.'], ['khối lượng của vật.', 'the mass.'], ['màu của vật.', 'the colour.']], ['Điểm đặt.', 'Point of application.']),
 MC('B', ['Độ dài của mũi tên biểu diễn lực cho biết', 'The length of a force arrow shows'], [['độ lớn của lực theo tỉ xích.', 'the size of the force, to scale.'], ['điểm đặt của lực.', 'the point of application.'], ['thời gian tác dụng.', 'the time.'], ['tên của lực.', 'its name.']], ['Theo tỉ xích chọn trước.', 'To scale.']),
 MC('B', ['Hướng của mũi tên cho biết', 'The arrow\'s direction shows'], [['phương và chiều của lực.', 'the line and sense of the force.'], ['độ lớn của lực.', 'the size.'], ['khối lượng của vật.', 'the mass.'], ['vật làm bằng chất gì.', 'the material.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Một lực kéo có phương nằm ngang, chiều từ trái sang phải. Mũi tên biểu diễn lực này', 'A horizontal pull to the right is drawn as'], [['nằm ngang, đầu mũi tên hướng sang phải.', 'a horizontal arrow pointing right.'], ['thẳng đứng, hướng lên.', 'a vertical arrow up.'], ['nằm ngang, hướng sang trái.', 'a horizontal arrow left.'], ['thẳng đứng, hướng xuống.', 'a vertical arrow down.']], ['Đúng phương, đúng chiều.', 'Correct line and sense.']),
 MC('H', ['Tỉ xích 1 cm ứng với 10 N. Mũi tên dài 3 cm biểu diễn lực có độ lớn', 'Scale 1 cm : 10 N. A 3 cm arrow shows'], [['30 N.', '30 N.'], ['3 N.', '3 N.'], ['13 N.', '13 N.'], ['300 N.', '300 N.']], ['3 × 10 = 30 N.', '30 N.']),
 MC('H', ['Lực hút của Trái Đất lên quả bóng được biểu diễn bằng mũi tên', 'Earth\'s pull on a ball is drawn'], [['thẳng đứng, hướng xuống dưới.', 'vertically downwards.'], ['nằm ngang, sang phải.', 'horizontally right.'], ['thẳng đứng, hướng lên.', 'vertically upwards.'], ['xiên lên trời.', 'slanting upwards.']], ['Hướng về phía Trái Đất.', 'Towards Earth.']),
 MC('H', ['Hai lực cùng tỉ xích: lực A vẽ dài 2 cm, lực B vẽ dài 4 cm. Kết luận đúng là', 'Same scale: A is 2 cm, B is 4 cm. So'], [['lực B lớn gấp đôi lực A.', 'B is twice A.'], ['lực A lớn hơn lực B.', 'A is bigger.'], ['hai lực bằng nhau.', 'they are equal.'], ['không so sánh được.', 'cannot compare.']], ['Dài gấp đôi → lớn gấp đôi.', 'Twice as long.']),
 MC('V', ['Bạn vẽ lực kéo 20 N với tỉ xích 1 cm ứng với 5 N. Mũi tên phải dài', 'Draw 20 N at 1 cm : 5 N. Arrow length:'], [['4 cm.', '4 cm.'], ['5 cm.', '5 cm.'], ['20 cm.', '20 cm.'], ['2 cm.', '2 cm.']], ['20 : 5 = 4.', '4 cm.']),
 MC('V', ['Khi biểu diễn lực của tay kéo chiếc vali, gốc mũi tên nên đặt ở', 'When drawing a hand pulling a suitcase, put the tail at'], [['chỗ tay nắm vào quai vali (điểm đặt lực).', 'where the hand grips the handle.'], ['một chỗ bất kì ngoài tờ giấy.', 'anywhere off the page.'], ['trên mặt đất xa vali.', 'on the ground far away.'], ['ở đầu người kéo.', 'at the person\'s head.']], ['Điểm đặt ở vật chịu lực.', 'On the object.']),
 MC('V', ['Bạn Minh vẽ mũi tên lực đúng độ dài nhưng quên ghi tỉ xích. Người xem sẽ không biết được', 'Minh forgot the scale. Readers cannot tell'], [['độ lớn của lực.', 'the size of the force.'], ['chiều của lực.', 'its sense.'], ['điểm đặt của lực.', 'its point.'], ['phương của lực.', 'its line.']], ['Tỉ xích để đổi độ dài ra niutơn.', 'Scale converts length to N.']),
 MC('H', ['Trong hình, mũi tên số mấy biểu diễn lực hướng xuống?', 'Which arrow points down?'], [['Số (4).', 'Number (4).'], ['Số (1).', 'Number (1).'], ['Số (2).', 'Number (2).'], ['Số (3).', 'Number (3).']], ['⬇️.', 'Down.'], { k: 'icons4', e: ['➡️', '⬅️', '⬆️', '⬇️'] })
],
tf: [
 TF(['Mũi tên biểu diễn lực kéo 30 N, tỉ xích 1 cm ứng với 10 N, nằm ngang, hướng sang phải.', 'Arrow: 30 N pull, 1 cm : 10 N, horizontal, to the right.'], [
  [['Mũi tên dài 3 cm.', 'The arrow is 3 cm.'], true, 'B', ['30 : 10 = 3.', '3 cm.']],
  [['Phương của lực là phương nằm ngang.', 'The line is horizontal.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Chiều của lực từ phải sang trái.', 'The sense is right to left.'], false, 'H', ['Trái sang phải.', 'Left to right.']],
  [['Nếu lực tăng lên 60 N thì mũi tên dài 6 cm.', 'At 60 N it would be 6 cm.'], true, 'V', ['60 : 10 = 6.', '6 cm.']]]),
 TF(['Các yếu tố của mũi tên biểu diễn lực.', 'Parts of a force arrow.'], [
  [['Gốc mũi tên là điểm đặt.', 'The tail is the point of action.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Hướng mũi tên là phương, chiều của lực.', 'Direction = line and sense.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Độ dài mũi tên là độ lớn theo tỉ xích.', 'Length = size to scale.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Màu mũi tên cho biết độ lớn của lực.', 'Colour shows size.'], false, 'H', ['Không.', 'No.']]]),
 TF(['Quả táo treo trên cành chịu lực hút của Trái Đất khoảng 2 N.', 'An apple on a branch: gravity ≈ 2 N.'], [
  [['Lực hút có phương thẳng đứng.', 'The line is vertical.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Lực hút có chiều từ dưới lên.', 'It points upward.'], false, 'B', ['Từ trên xuống.', 'Downward.']],
  [['Với tỉ xích 1 cm ứng với 1 N, mũi tên dài 2 cm.', 'At 1 cm : 1 N, 2 cm long.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Điểm đặt của lực ở trên quả táo.', 'It acts on the apple.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Hai bạn kéo co: đội A kéo sang trái 200 N, đội B kéo sang phải 200 N.', 'Tug of war: A pulls left 200 N, B pulls right 200 N.'], [
  [['Hai lực cùng phương nằm ngang.', 'Both are horizontal.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Hai lực ngược chiều nhau.', 'They are opposite.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Cùng tỉ xích, hai mũi tên dài bằng nhau.', 'Same scale, same length.'], true, 'H', ['Cùng 200 N.', 'Both 200 N.']],
  [['Mũi tên của đội A hướng sang phải.', 'A\'s arrow points right.'], false, 'B', ['Sang trái.', 'Left.']]]),
 TF(['Bạn Lan vẽ lực đẩy 15 N với tỉ xích 1 cm ứng với 5 N được mũi tên dài 5 cm.', 'Lan drew 15 N at 1 cm : 5 N as 5 cm.'], [
  [['Bạn Lan vẽ đúng độ dài.', 'Lan\'s length is right.'], false, 'H', ['Phải là 3 cm.', 'Should be 3 cm.']],
  [['Mũi tên đúng phải dài 3 cm.', 'It should be 3 cm.'], true, 'H', ['15 : 5 = 3.', '3 cm.']],
  [['Mũi tên 5 cm biểu diễn lực 25 N.', '5 cm means 25 N.'], true, 'V', ['5 × 5 = 25.', '25 N.']],
  [['Tỉ xích không cần ghi trên hình.', 'The scale need not be shown.'], false, 'B', ['Cần ghi.', 'It must be shown.']]])
],
sa: [
 SA('B', 'num', '4', ['Trong hình, mũi tên số mấy biểu diễn lực hướng thẳng đứng xuống dưới?', 'Which arrow points straight down?'], ['<b>4</b>.', '<b>4</b>.'], { k: 'icons4', e: ['➡️', '⬅️', '⬆️', '⬇️'] }),
 SA('H', 'num', '40', ['Tỉ xích 1 cm ứng với 10 N. Mũi tên dài 4 cm biểu diễn lực bao nhiêu niutơn?', 'Scale 1 cm : 10 N. A 4 cm arrow is how many N?'], ['<b>40</b> N.', '<b>40</b> N.']),
 SA('H', 'num', '5', ['Vẽ lực 25 N với tỉ xích 1 cm ứng với 5 N thì mũi tên dài bao nhiêu xentimét?', 'Draw 25 N at 1 cm : 5 N. Length in cm?'], ['<b>5</b> cm.', '<b>5</b> cm.']),
 SA('B', 'set', '124', ['Mũi tên biểu diễn lực cho biết: (1) điểm đặt; (2) phương, chiều; (3) màu sắc vật; (4) độ lớn. Ghi các số tăng dần.', 'An arrow shows: (1) point (2) line & sense (3) colour (4) size.'], ['<b>124</b>.', '<b>124</b>.']),
 SA('V', 'num', '2', ['Cùng tỉ xích, lực A dài 6 cm, lực B dài 3 cm. Lực A lớn gấp mấy lần lực B?', 'Same scale: A 6 cm, B 3 cm. A is how many times B?'], ['<b>2</b> lần.', '<b>2</b>.']),
 SA('V', 'num', '1', ['Lực hút của Trái Đất lên vật: (1) thẳng đứng, hướng xuống; (2) thẳng đứng, hướng lên; (3) nằm ngang. Chọn số đúng.', 'Gravity: (1) down (2) up (3) horizontal.'], ['<b>1</b>.', '<b>1</b>.'])
]};

BANKS.B42 = {
mc: [
 MC('B', ['Treo quả nặng vào đầu dưới lò xo, lò xo', 'Hanging a mass on a spring makes it'], [['dãn ra (dài thêm).', 'stretch (get longer).'], ['ngắn lại.', 'shorter.'], ['không thay đổi.', 'unchanged.'], ['nóng chảy.', 'melt.']], ['Lò xo bị biến dạng.', 'It deforms.']),
 MC('B', ['Độ dãn của lò xo được tính bằng', 'Spring extension equals'], [['chiều dài lúc treo vật trừ chiều dài tự nhiên.', 'stretched length minus natural length.'], ['chiều dài tự nhiên cộng chiều dài lúc treo.', 'natural plus stretched length.'], ['khối lượng vật treo.', 'the hanging mass.'], ['chiều dài lúc treo vật.', 'stretched length.']], ['Δl = l − l₀.', 'Δl = l − l₀.']),
 MC('B', ['Dụng cụ dùng để đo lực là', 'Force is measured with'], [['lực kế.', 'a spring balance (force meter).'], ['nhiệt kế.', 'a thermometer.'], ['thước dây.', 'a tape measure.'], ['đồng hồ bấm giây.', 'a stopwatch.']], ['Lực kế lò xo.', 'Spring balance.']),
 MC('B', ['Lò xo bị biến dạng đàn hồi nghĩa là', 'Elastic deformation means'], [['khi thôi tác dụng lực, lò xo trở lại hình dạng ban đầu.', 'it returns to its shape when released.'], ['lò xo bị gãy.', 'it snaps.'], ['lò xo dài ra mãi.', 'it stays stretched.'], ['lò xo nặng thêm.', 'it gets heavier.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Lò xo dài tự nhiên 10 cm, treo vật thì dài 13 cm. Độ dãn là', 'Natural 10 cm, stretched 13 cm. Extension:'], [['3 cm.', '3 cm.'], ['13 cm.', '13 cm.'], ['23 cm.', '23 cm.'], ['10 cm.', '10 cm.']], ['13 − 10 = 3 cm.', '3 cm.']),
 MC('H', ['Trong giới hạn đàn hồi, khối lượng vật treo tăng gấp đôi thì độ dãn của lò xo', 'Within the elastic limit, doubling the mass makes extension'], [['tăng gấp đôi.', 'double.'], ['giảm một nửa.', 'halve.'], ['không đổi.', 'unchanged.'], ['tăng gấp bốn.', 'four times.']], ['Độ dãn tỉ lệ với khối lượng vật treo.', 'Proportional.']),
 MC('H', ['Treo vật quá nặng làm lò xo dãn quá mức, khi bỏ vật lò xo không co lại như cũ. Lí do là', 'Overloading a spring stops it returning. Because'], [['đã vượt quá giới hạn đàn hồi của lò xo.', 'its elastic limit was exceeded.'], ['lò xo bị lạnh.', 'it got cold.'], ['lực kế bị hỏng.', 'the meter broke.'], ['vật quá nhẹ.', 'the mass was too light.']], ['Giới hạn đàn hồi.', 'Elastic limit.']),
 MC('H', ['Đồ vật nào sau đây có dùng lò xo hoặc vật đàn hồi để hoạt động?', 'Which object uses a spring or elastic part?'], [['Bút bi bấm.', 'A click pen.'], ['Viên gạch.', 'A brick.'], ['Cái thước gỗ.', 'A wooden ruler.'], ['Cái bát sứ.', 'A china bowl.']], ['Bút bi bấm có lò xo.', 'It has a spring.']),
 MC('V', ['Treo 50 g lò xo dãn 2 cm. Trong giới hạn đàn hồi, treo 150 g thì lò xo dãn', '50 g gives 2 cm. 150 g gives'], [['6 cm.', '6 cm.'], ['4 cm.', '4 cm.'], ['3 cm.', '3 cm.'], ['8 cm.', '8 cm.']], ['Gấp 3 lần khối lượng → gấp 3 độ dãn.', '3× → 6 cm.']),
 MC('V', ['Muốn đo lực kéo của tay khoảng 5 N, nên chọn lực kế có', 'To measure about 5 N choose a meter with'], [['giới hạn đo 10 N.', 'a 10 N range.'], ['giới hạn đo 1 N.', 'a 1 N range.'], ['giới hạn đo 0,5 N.', 'a 0.5 N range.'], ['giới hạn đo 2 N.', 'a 2 N range.']], ['GHĐ lớn hơn lực cần đo.', 'Range above the force.']),
 MC('V', ['Trước khi đo lực bằng lực kế, cần', 'Before using a spring balance you should'], [['điều chỉnh kim chỉ thị về vạch số 0.', 'set the pointer to zero.'], ['lắc mạnh lực kế.', 'shake it hard.'], ['kéo lò xo hết cỡ.', 'stretch it fully.'], ['ngâm lực kế vào nước.', 'soak it in water.']], ['Hiệu chỉnh số 0.', 'Zero it.']),
 MC('H', ['Trong hình, vật số mấy có lò xo hoặc dây đàn hồi giúp nó hoạt động?', 'Which has a spring or elastic part?'], [['Số (2).', 'Number (2).'], ['Số (1).', 'Number (1).'], ['Số (3).', 'Number (3).'], ['Số (4).', 'Number (4).']], ['Bút bi bấm.', 'Click pen.'], { k: 'icons4', e: ['🧱', '🖊️', '🥣', '📏'] })
],
tf: [
 TF(['Lò xo dài tự nhiên 10 cm. Treo 50 g: dài 12 cm; treo 100 g: dài 14 cm.', 'Spring 10 cm. 50 g: 12 cm; 100 g: 14 cm.'], [
  [['Treo 50 g, độ dãn là 2 cm.', '50 g: extension 2 cm.'], true, 'B', ['12 − 10 = 2.', '2 cm.']],
  [['Treo 100 g, độ dãn là 14 cm.', '100 g: extension 14 cm.'], false, 'H', ['14 − 10 = 4 cm.', '4 cm.']],
  [['Độ dãn tỉ lệ với khối lượng vật treo.', 'Extension is proportional to mass.'], true, 'H', ['50 g → 2 cm; 100 g → 4 cm.', 'Yes.']],
  [['Treo 150 g, lò xo dài 16 cm.', '150 g: length 16 cm.'], true, 'V', ['Dãn 6 cm → 16 cm.', '16 cm.']]]),
 TF(['Lực kế lò xo.', 'Spring balance.'], [
  [['Lực kế dùng để đo lực.', 'It measures force.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Số chỉ trên lực kế có đơn vị niutơn.', 'Readings are in newtons.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Có thể đo lực lớn hơn giới hạn đo của lực kế.', 'You can exceed the range.'], false, 'H', ['Hỏng lò xo.', 'Damages it.']],
  [['Hoạt động của lực kế dựa vào sự biến dạng của lò xo.', 'It works by spring deformation.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Biến dạng đàn hồi.', 'Elastic deformation.'], [
  [['Quả bóng cao su bị bóp rồi thả ra, trở lại như cũ: biến dạng đàn hồi.', 'A squeezed rubber ball springs back: elastic.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Cục đất nặn bị bóp méo, giữ nguyên hình mới: biến dạng đàn hồi.', 'Squashed clay keeps its shape: elastic.'], false, 'H', ['Không đàn hồi.', 'Not elastic.']],
  [['Lò xo trong giới hạn đàn hồi là vật đàn hồi.', 'A spring within its limit is elastic.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Kéo lò xo quá giới hạn có thể làm lò xo hỏng.', 'Overstretching can ruin it.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Nhóm em đo chiều dài lò xo khi treo 0, 1, 2, 3 quả nặng 50 g: 10 cm, 12 cm, 14 cm, 16 cm.', 'Lengths with 0–3 masses of 50 g: 10, 12, 14, 16 cm.'], [
  [['Mỗi quả nặng thêm làm lò xo dài thêm 2 cm.', 'Each mass adds 2 cm.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Chiều dài tự nhiên của lò xo là 10 cm.', 'Natural length 10 cm.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Đồ thị độ dãn theo khối lượng là đường thẳng đi qua gốc toạ độ.', 'Extension–mass graph is a straight line through origin.'], true, 'V', ['Tỉ lệ thuận.', 'Proportional.']],
  [['Treo 3 quả nặng, độ dãn là 16 cm.', 'With 3 masses extension is 16 cm.'], false, 'H', ['16 − 10 = 6 cm.', '6 cm.']]]),
 TF(['Vật dụng có lò xo hoặc vật đàn hồi.', 'Objects with springs.'], [
  [['Đệm lò xo.', 'A spring mattress.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Giảm xóc xe máy.', 'Motorbike shock absorbers.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Cái kẹp phơi quần áo.', 'A clothes peg.'], true, 'H', ['Có lò xo.', 'Has a spring.']],
  [['Hòn đá.', 'A stone.'], false, 'B', ['Không.', 'No.']]])
],
sa: [
 SA('B', 'num', '2', ['Trong hình, vật số mấy có lò xo bên trong?', 'Which has a spring inside?'], ['Bút bi bấm: <b>2</b>.', '<b>2</b>.'], { k: 'icons4', e: ['🧱', '🖊️', '🥣', '📏'] }),
 SA('H', 'num', '5', ['Lò xo dài tự nhiên 12 cm, treo vật thì dài 17 cm. Độ dãn là bao nhiêu xentimét?', 'Natural 12 cm, stretched 17 cm. Extension in cm?'], ['17 − 12 = <b>5</b> cm.', '<b>5</b>.']),
 SA('H', 'num', '6', ['Treo 100 g lò xo dãn 3 cm. Trong giới hạn đàn hồi, treo 200 g lò xo dãn bao nhiêu xentimét?', '100 g → 3 cm. 200 g → ? cm'], ['<b>6</b> cm.', '<b>6</b>.']),
 SA('B', 'set', '124', ['Vật nào có biến dạng đàn hồi: (1) lò xo; (2) dây cao su; (3) cục đất nặn; (4) quả bóng cao su? Ghi các số tăng dần.', 'Elastic: (1) spring (2) rubber band (3) clay (4) rubber ball.'], ['<b>124</b>.', '<b>124</b>.']),
 SA('V', 'num', '15', ['Lò xo dài tự nhiên 10 cm. Treo 50 g dãn 1 cm. Trong giới hạn đàn hồi, treo 250 g thì lò xo dài bao nhiêu xentimét?', 'Natural 10 cm, 50 g → 1 cm. Length with 250 g?'], ['Dãn 5 cm → <b>15</b> cm.', '<b>15</b>.']),
 SA('V', 'num', '3', ['Cần đo lực kéo khoảng 8 N. Chọn lực kế: (1) GHĐ 1 N; (2) GHĐ 5 N; (3) GHĐ 10 N.', 'Measure ~8 N: (1) 1 N (2) 5 N (3) 10 N range.'], ['<b>3</b>.', '<b>3</b>.'])
]};

BANKS.B43 = {
mc: [
 MC('B', ['Trọng lượng của vật là', 'Weight is'], [['độ lớn lực hút của Trái Đất tác dụng lên vật.', 'the size of Earth\'s pull on the object.'], ['lượng chất chứa trong vật.', 'the amount of matter.'], ['thể tích của vật.', 'the volume.'], ['chiều dài của vật.', 'the length.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Đơn vị của trọng lượng là', 'The unit of weight is'], [['niutơn (N).', 'the newton (N).'], ['kilôgam (kg).', 'the kilogram.'], ['lít (L).', 'the litre.'], ['mét khối (m³).', 'cubic metre.']], ['Trọng lượng là lực.', 'Weight is a force.']),
 MC('B', ['Khối lượng của vật cho biết', 'Mass tells us'], [['lượng chất chứa trong vật.', 'the amount of matter in it.'], ['lực hút của Trái Đất.', 'Earth\'s pull.'], ['tốc độ của vật.', 'its speed.'], ['nhiệt độ của vật.', 'its temperature.']], ['Đơn vị kg.', 'Unit kg.']),
 MC('B', ['Lực hấp dẫn là', 'Gravitational force is'], [['lực hút giữa các vật có khối lượng.', 'the attraction between objects with mass.'], ['lực đẩy giữa hai nam châm.', 'magnetic repulsion.'], ['lực của gió.', 'wind force.'], ['lực ma sát.', 'friction.']], ['Theo SGK.', 'Textbook.']),
 MC('H', ['Vật có khối lượng 1 kg ở trên Trái Đất có trọng lượng khoảng', 'A 1 kg object on Earth weighs about'], [['10 N.', '10 N.'], ['1 N.', '1 N.'], ['100 N.', '100 N.'], ['0,1 N.', '0.1 N.']], ['100 g ≈ 1 N.', '≈ 10 N.']),
 MC('H', ['Trọng lực có phương và chiều', 'Gravity acts'], [['phương thẳng đứng, chiều từ trên xuống (hướng về Trái Đất).', 'vertically downward (towards Earth).'], ['phương nằm ngang, sang phải.', 'horizontally right.'], ['thẳng đứng, từ dưới lên.', 'vertically up.'], ['xiên tuỳ ý.', 'at any slant.']], ['Hướng về tâm Trái Đất.', 'Towards Earth\'s centre.']),
 MC('H', ['Một nhà du hành mang theo chiếc túi lên Mặt Trăng. So với trên Trái Đất, chiếc túi', 'An astronaut takes a bag to the Moon. The bag'], [['có cùng khối lượng nhưng trọng lượng nhỏ hơn.', 'has the same mass but less weight.'], ['có khối lượng nhỏ hơn và trọng lượng lớn hơn.', 'less mass, more weight.'], ['không có khối lượng.', 'has no mass.'], ['có trọng lượng lớn hơn.', 'weighs more.']], ['Mặt Trăng hút yếu hơn (khoảng 1/6).', 'About 1/6.']),
 MC('H', ['Người ta thường dùng dụng cụ nào để đo khối lượng?', 'Mass is measured with'], [['Cân.', 'Scales.'], ['Lực kế.', 'A force meter.'], ['Thước.', 'A ruler.'], ['Nhiệt kế.', 'A thermometer.']], ['Đo khối lượng bằng cân.', 'Scales.']),
 MC('V', ['Bao gạo 5 kg có trọng lượng khoảng', 'A 5 kg bag of rice weighs about'], [['50 N.', '50 N.'], ['5 N.', '5 N.'], ['500 N.', '500 N.'], ['0,5 N.', '0.5 N.']], ['5 × 10 = 50 N.', '50 N.']),
 MC('V', ['Treo vật vào lực kế, lực kế chỉ 3 N. Khối lượng vật khoảng', 'A spring balance reads 3 N. The mass is about'], [['300 g.', '300 g.'], ['30 g.', '30 g.'], ['3 kg.', '3 kg.'], ['3 g.', '3 g.']], ['1 N ≈ 100 g.', '300 g.']),
 MC('V', ['Nước mưa luôn rơi xuống đất mà không bay lên trời vì', 'Rain falls down, not up, because'], [['Trái Đất hút các giọt nước về phía mình.', 'Earth pulls the drops towards it.'], ['gió luôn thổi xuống.', 'the wind always blows down.'], ['mây đẩy giọt nước.', 'clouds push them.'], ['giọt nước quá nhẹ.', 'drops are too light.']], ['Lực hấp dẫn.', 'Gravity.']),
 MC('H', ['Trong hình, vật số mấy có trọng lượng lớn nhất?', 'Which object is heaviest?'], [['Số (4).', 'Number (4).'], ['Số (1).', 'Number (1).'], ['Số (2).', 'Number (2).'], ['Số (3).', 'Number (3).']], ['Con voi.', 'The elephant.'], { k: 'icons4', e: ['🪶', '🍎', '🐱', '🐘'] })
],
tf: [
 TF(['Một hộp sữa có ghi "Khối lượng tịnh 400 g".', 'A milk carton says "Net mass 400 g".'], [
  [['400 g là lượng sữa chứa trong hộp.', '400 g is the amount of milk.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Trọng lượng của lượng sữa đó khoảng 4 N.', 'Its weight is about 4 N.'], true, 'H', ['100 g ≈ 1 N.', '≈ 4 N.']],
  [['Khối lượng có đơn vị niutơn.', 'Mass is in newtons.'], false, 'B', ['Đơn vị kg, g.', 'kg, g.']],
  [['Mang hộp sữa lên Mặt Trăng thì khối lượng sữa giảm đi.', 'On the Moon the mass drops.'], false, 'V', ['Khối lượng không đổi.', 'Mass unchanged.']]]),
 TF(['Lực hấp dẫn.', 'Gravitational force.'], [
  [['Mọi vật có khối lượng đều hút nhau.', 'All objects with mass attract.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Trái Đất hút Mặt Trăng.', 'Earth pulls the Moon.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Lực hấp dẫn là lực tiếp xúc.', 'Gravity is a contact force.'], false, 'B', ['Không tiếp xúc.', 'Non-contact.']],
  [['Trọng lực là lực hấp dẫn của Trái Đất lên vật.', 'Weight is Earth\'s gravity on the object.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Bạn Bình có khối lượng 40 kg.', 'Binh has a mass of 40 kg.'], [
  [['Trọng lượng của Bình trên Trái Đất khoảng 400 N.', 'His weight on Earth is about 400 N.'], true, 'H', ['40 × 10.', '400 N.']],
  [['Nếu lên Mặt Trăng, khối lượng của Bình vẫn là 40 kg.', 'On the Moon his mass is still 40 kg.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Trên Mặt Trăng, Bình nặng hơn trên Trái Đất.', 'He weighs more on the Moon.'], false, 'V', ['Nhẹ hơn (khoảng 1/6).', 'Less.']],
  [['Có thể đo khối lượng của Bình bằng cân sức khoẻ.', 'Bathroom scales measure his mass.'], true, 'B', ['Đúng.', 'Correct.']]]),
 TF(['Thả rơi quả bóng ở nhiều nơi trên Trái Đất (Việt Nam, Brazil, Nam Cực).', 'Dropping a ball in Viet Nam, Brazil, Antarctica.'], [
  [['Ở đâu quả bóng cũng rơi về phía mặt đất.', 'It always falls towards the ground.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Trọng lực hướng về phía tâm Trái Đất.', 'Gravity points to Earth\'s centre.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Ở Nam Cực, quả bóng rơi lên trời.', 'In Antarctica it falls up.'], false, 'H', ['Không.', 'No.']],
  [['Lực gây ra sự rơi là lực không tiếp xúc.', 'The falling force is non-contact.'], true, 'B', ['Đúng.', 'Correct.']]]),
 TF(['So sánh khối lượng và trọng lượng.', 'Mass vs weight.'], [
  [['Khối lượng đo bằng cân, trọng lượng đo bằng lực kế.', 'Mass by scales, weight by force meter.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Khối lượng đơn vị kg, trọng lượng đơn vị N.', 'kg vs N.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Vật có khối lượng càng lớn thì trọng lượng càng lớn.', 'More mass, more weight.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Khối lượng và trọng lượng là một đại lượng.', 'They are the same quantity.'], false, 'H', ['Khác nhau.', 'Different.']]])
],
sa: [
 SA('B', 'num', '4', ['Trong hình, vật số mấy có trọng lượng lớn nhất?', 'Which is heaviest?'], ['Con voi: <b>4</b>.', '<b>4</b>.'], { k: 'icons4', e: ['🪶', '🍎', '🐱', '🐘'] }),
 SA('H', 'num', '20', ['Vật có khối lượng 2 kg có trọng lượng khoảng bao nhiêu niutơn?', 'A 2 kg object weighs about how many N?'], ['<b>20</b> N.', '<b>20</b>.']),
 SA('H', 'num', '500', ['Lực kế chỉ 5 N. Khối lượng vật khoảng bao nhiêu gam?', 'Reading 5 N. Mass in grams?'], ['<b>500</b> g.', '<b>500</b>.']),
 SA('B', 'num', '1', ['Đơn vị của trọng lượng: (1) N; (2) kg; (3) m. Chọn số đúng.', 'Unit of weight: (1) N (2) kg (3) m.'], ['<b>1</b>.', '<b>1</b>.']),
 SA('V', 'set', '13', ['Hiện tượng do lực hấp dẫn của Trái Đất: (1) quả dừa rụng xuống đất; (2) nam châm hút đinh; (3) nước chảy từ trên cao xuống thấp; (4) tay đẩy cửa. Ghi các số tăng dần.', 'Due to Earth\'s gravity: (1) coconut falls (2) magnet pulls nail (3) water flows downhill (4) hand pushes door.'], ['<b>13</b>.', '<b>13</b>.']),
 SA('V', 'num', '2', ['Đưa vật lên Mặt Trăng: (1) khối lượng giảm; (2) khối lượng không đổi, trọng lượng giảm; (3) trọng lượng tăng. Chọn số đúng.', 'On the Moon: (1) mass falls (2) mass same, weight less (3) weight rises.'], ['<b>2</b>.', '<b>2</b>.'])
]};

BANKS.B44 = {
mc: [
 MC('B', ['Lực ma sát trượt xuất hiện khi', 'Sliding friction appears when'], [['một vật trượt trên bề mặt một vật khác.', 'one object slides over another.'], ['vật đứng yên trên không.', 'an object floats in air.'], ['nam châm hút sắt.', 'a magnet attracts iron.'], ['vật rơi tự do.', 'an object falls freely.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Lực ma sát nghỉ giữ cho vật', 'Static friction keeps an object'], [['không trượt khi bị tác dụng lực.', 'from sliding when pushed.'], ['chuyển động nhanh hơn.', 'moving faster.'], ['nóng chảy.', 'melting.'], ['bay lên.', 'floating up.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Lực ma sát có lợi trong trường hợp', 'Friction is useful when'], [['đi bộ trên đường không bị trượt ngã.', 'we walk without slipping.'], ['xích xe đạp bị mòn.', 'a bike chain wears.'], ['đẩy tủ nặng trên sàn khó khăn.', 'pushing a heavy cupboard is hard.'], ['đế giày bị mòn nhanh.', 'shoe soles wear out.']], ['Ma sát giúp bám đường.', 'Grip.']),
 MC('B', ['Lực ma sát có hại trong trường hợp', 'Friction is harmful when'], [['làm mòn lốp xe, mòn xích xe đạp.', 'it wears tyres and chains.'], ['giúp phanh xe dừng lại.', 'it helps brakes stop a bike.'], ['giúp cầm bút viết.', 'it lets us hold a pen.'], ['giúp đi trên đường.', 'it lets us walk.']], ['Gây mòn.', 'Wear.']),
 MC('H', ['Đẩy cùng một khúc gỗ trên các mặt, mặt nào có lực ma sát trượt lớn nhất?', 'Pushing a block: which surface gives most friction?'], [['Mặt sàn trải thảm nhám.', 'A rough carpet.'], ['Mặt kính trơn.', 'Smooth glass.'], ['Mặt gỗ đánh bóng.', 'Polished wood.'], ['Mặt sàn có bôi dầu.', 'An oiled floor.']], ['Mặt càng nhám, ma sát càng lớn.', 'Rougher = more.']),
 MC('H', ['Để giảm ma sát có hại ở ổ trục bánh xe, người ta', 'To reduce harmful friction in an axle we'], [['tra dầu mỡ, dùng ổ bi.', 'oil it and use ball bearings.'], ['đổ cát vào.', 'add sand.'], ['làm nhám trục.', 'roughen the axle.'], ['buộc dây vào bánh.', 'tie string to it.']], ['Bôi trơn, ổ bi.', 'Lubricate.']),
 MC('H', ['Lốp xe ô tô có rãnh khía sâu để', 'Car tyres have deep treads to'], [['tăng ma sát, giúp xe bám đường.', 'increase friction and grip.'], ['giảm ma sát.', 'reduce friction.'], ['làm xe nhẹ hơn.', 'make the car lighter.'], ['trang trí.', 'decorate.']], ['Tăng ma sát có lợi.', 'More grip.']),
 MC('H', ['Khi bóp phanh xe đạp, má phanh ép vào vành xe. Lực ma sát lúc này', 'Squeezing bike brakes: friction'], [['làm xe chuyển động chậm dần rồi dừng lại.', 'slows the bike to a stop.'], ['làm xe nhanh hơn.', 'speeds it up.'], ['không ảnh hưởng.', 'has no effect.'], ['làm xe nhẹ hơn.', 'makes it lighter.']], ['Ma sát có lợi.', 'Useful friction.']),
 MC('V', ['Sân trường lát gạch men bị ướt nước mưa rất trơn. Cách làm phù hợp để tránh trượt ngã là', 'Wet tiled schoolyard is slippery. A good fix:'], [['đi giày dép có đế khía rãnh, đi chậm, lau khô sân.', 'wear treaded shoes, walk slowly, dry the floor.'], ['chạy thật nhanh qua sân.', 'run across fast.'], ['đổ thêm nước cho sạch.', 'pour more water.'], ['bôi xà phòng lên sân.', 'spread soap.']], ['Tăng ma sát.', 'More friction.']),
 MC('V', ['Muốn đẩy chiếc tủ nặng trên sàn nhà dễ hơn, nên', 'To push a heavy cupboard more easily'], [['đặt tủ lên các con lăn hoặc bánh xe.', 'put it on rollers or wheels.'], ['trải thảm nhám dưới tủ.', 'put rough carpet under it.'], ['chất thêm đồ vào tủ.', 'load it more.'], ['rắc cát dưới chân tủ.', 'spread sand under it.']], ['Giảm ma sát.', 'Less friction.']),
 MC('V', ['Vận động viên thể dục xoa bột magie vào tay trước khi đu xà để', 'Gymnasts chalk their hands to'], [['tăng ma sát, bám xà chắc hơn.', 'increase friction and grip.'], ['giảm ma sát.', 'reduce friction.'], ['làm tay trắng hơn.', 'whiten hands.'], ['làm xà nóng lên.', 'warm the bar.']], ['Ma sát có lợi.', 'Useful friction.']),
 MC('H', ['Trong hình, trường hợp số mấy cần giảm ma sát?', 'Which case needs less friction?'], [['Số (3).', 'Number (3).'], ['Số (1).', 'Number (1).'], ['Số (2).', 'Number (2).'], ['Số (4).', 'Number (4).']], ['Bôi trơn xích, trục xe.', 'Lubricate the bike chain.'], { k: 'icons4', e: ['👟', '✍️', '🚲', '🧗'] })
],
tf: [
 TF(['Nhóm em kéo khúc gỗ trên 3 mặt: kính, gỗ, giấy nhám. Lực kế chỉ lần lượt 1 N, 2 N, 4 N khi khúc gỗ trượt đều.', 'Pulling a block on glass, wood, sandpaper: 1 N, 2 N, 4 N.'], [
  [['Lực ma sát trượt trên mặt giấy nhám lớn nhất.', 'Sandpaper friction is largest.'], true, 'B', ['4 N.', '4 N.']],
  [['Mặt càng nhẵn thì ma sát trượt càng nhỏ.', 'Smoother = less friction.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Ma sát trên mặt kính lớn hơn trên mặt gỗ.', 'Glass > wood.'], false, 'H', ['1 N < 2 N.', 'No.']],
  [['Lực ma sát trượt trên mặt giấy nhám gấp 4 lần trên mặt kính.', 'Sandpaper is 4× glass.'], true, 'V', ['4 : 1.', '4×.']]]),
 TF(['Lợi và hại của ma sát.', 'Pros and cons of friction.'], [
  [['Ma sát giúp ta cầm nắm được đồ vật.', 'It lets us hold things.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Ma sát làm mòn đế giày.', 'It wears soles.'], true, 'B', ['Có hại.', 'Harmful.']],
  [['Ma sát luôn luôn có hại.', 'Friction is always harmful.'], false, 'H', ['Có lợi và có hại.', 'Both.']],
  [['Ma sát làm nóng các bộ phận máy móc khi cọ xát.', 'It heats rubbing machine parts.'], true, 'H', ['Đúng.', 'Correct.']]]),
 TF(['Bạn Hùng đẩy cái bàn nặng nhưng bàn chưa nhúc nhích.', 'Hung pushes a heavy desk; it doesn\'t move.'], [
  [['Có lực ma sát nghỉ giữ cho bàn đứng yên.', 'Static friction holds it.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Bàn không chịu lực nào.', 'No forces act on the desk.'], false, 'B', ['Có lực đẩy, ma sát…', 'Several forces.']],
  [['Khi bàn bắt đầu trượt, xuất hiện ma sát trượt.', 'When it slides, sliding friction appears.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Đặt bàn lên con lăn sẽ dễ đẩy hơn.', 'Rollers make it easier.'], true, 'V', ['Giảm ma sát.', 'Less friction.']]]),
 TF(['Cách làm tăng hoặc giảm ma sát.', 'Increasing or reducing friction.'], [
  [['Tra dầu vào xích xe đạp để giảm ma sát.', 'Oil the bike chain to reduce friction.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Rắc cát lên đường trơn để tăng ma sát.', 'Sand an icy road for grip.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Làm nhẵn mặt đường để xe bám đường hơn.', 'Smoothing roads improves grip.'], false, 'H', ['Giảm bám.', 'Less grip.']],
  [['Dùng ổ bi để giảm ma sát ở trục quay.', 'Ball bearings reduce friction.'], true, 'B', ['Đúng.', 'Correct.']]]),
 TF(['Xe đạp đang chạy, bạn ngừng đạp.', 'You stop pedalling a moving bike.'], [
  [['Xe chạy chậm dần rồi dừng.', 'It slows and stops.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Lực ma sát và lực cản của không khí làm xe chậm dần.', 'Friction and air resistance slow it.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Đường càng nhám thì xe dừng càng chậm.', 'Rougher road = stops later.'], false, 'V', ['Dừng nhanh hơn.', 'Stops sooner.']],
  [['Không có ma sát thì xe không thể phanh được.', 'Without friction brakes cannot work.'], true, 'V', ['Phanh dùng ma sát.', 'Brakes use friction.']]])
],
sa: [
 SA('B', 'num', '3', ['Trong hình, trường hợp số mấy cần tra dầu để giảm ma sát?', 'Which needs oil to reduce friction?'], ['Xích xe đạp: <b>3</b>.', '<b>3</b>.'], { k: 'icons4', e: ['👟', '✍️', '🚲', '🧗'] }),
 SA('H', 'set', '124', ['Ma sát có lợi: (1) đi bộ không trượt; (2) phanh xe; (3) mòn lốp xe; (4) cầm phấn viết bảng. Ghi các số tăng dần.', 'Useful friction: (1) walking (2) brakes (3) tyre wear (4) holding chalk.'], ['<b>124</b>.', '<b>124</b>.']),
 SA('H', 'set', '23', ['Cách làm giảm ma sát: (1) rắc cát lên đường trơn; (2) tra dầu vào trục quay; (3) dùng bánh xe, con lăn; (4) làm rãnh khía trên lốp. Ghi các số tăng dần.', 'Reduce friction: (1) sand road (2) oil axle (3) wheels/rollers (4) tyre treads.'], ['<b>23</b>.', '<b>23</b>.']),
 SA('B', 'num', '2', ['Đẩy tủ nhưng tủ đứng yên. Lực ma sát lúc này là: (1) ma sát trượt; (2) ma sát nghỉ.', 'Push but no movement: (1) sliding (2) static.'], ['<b>2</b>.', '<b>2</b>.']),
 SA('V', 'num', '3', ['Kéo khúc gỗ trượt đều trên mặt kính, mặt gỗ, mặt giấy nhám đánh số (1), (2), (3). Mặt số mấy cho lực kế chỉ số lớn nhất?', 'Block on (1) glass (2) wood (3) sandpaper. Largest reading?'], ['<b>3</b>.', '<b>3</b>.']),
 SA('V', 'set', '13', ['Trời mưa, đường trơn. Việc làm giúp đi xe đạp an toàn: (1) đi chậm, giữ khoảng cách; (2) phanh gấp liên tục; (3) kiểm tra lốp xe còn rãnh; (4) buông hai tay. Ghi các số tăng dần.', 'Rainy road safety: (1) slow down (2) brake hard repeatedly (3) check tyre treads (4) ride hands-free.'], ['<b>13</b>.', '<b>13</b>.'])
]};

BANKS.B45 = {
mc: [
 MC('B', ['Khi một vật chuyển động trong nước, nước tác dụng lên vật', 'A body moving through water feels'], [['lực cản của nước.', 'water resistance.'], ['lực đẩy về phía trước.', 'a forward push.'], ['lực từ.', 'a magnetic force.'], ['không có lực nào.', 'no force.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Lực cản của nước có chiều', 'Water resistance acts'], [['ngược với chiều chuyển động của vật.', 'against the direction of motion.'], ['cùng chiều chuyển động.', 'in the direction of motion.'], ['luôn thẳng đứng lên.', 'always upward.'], ['luôn thẳng đứng xuống.', 'always downward.']], ['Cản trở chuyển động.', 'Opposes motion.']),
 MC('B', ['Ngoài nước, vật chuyển động trong không khí cũng chịu', 'Objects moving through air also feel'], [['lực cản của không khí.', 'air resistance.'], ['lực từ.', 'magnetic force.'], ['lực đàn hồi của lò xo.', 'spring force.'], ['không có lực cản.', 'no resistance.']], ['Theo SGK.', 'Textbook.']),
 MC('B', ['Đi bộ dưới nước (ở bể bơi) khó hơn đi trên cạn vì', 'Walking in a pool is harder because'], [['lực cản của nước lớn hơn lực cản của không khí.', 'water resists more than air.'], ['nước làm chân nặng hơn.', 'water adds mass.'], ['có nam châm dưới nước.', 'there are magnets.'], ['nước nóng.', 'water is hot.']], ['Nước cản mạnh hơn không khí.', 'Water resists more.']),
 MC('H', ['Thân tàu, thuyền thường có mũi nhọn, thon dài để', 'Boats have pointed, slim hulls to'], [['giảm lực cản của nước.', 'reduce water resistance.'], ['tăng lực cản.', 'increase resistance.'], ['trang trí.', 'decorate.'], ['làm tàu nặng hơn.', 'make it heavier.']], ['Mặt cản nhỏ.', 'Small frontal area.']),
 MC('H', ['Cá có thân hình thoi giúp cá', 'A streamlined fish body helps it'], [['bơi nhanh, giảm lực cản của nước.', 'swim fast with less resistance.'], ['nổi lên mặt nước.', 'float up.'], ['thở bằng mang.', 'breathe with gills.'], ['đổi màu.', 'change colour.']], ['Hình dạng thuôn.', 'Streamlined.']),
 MC('H', ['Hai tấm bìa giống nhau, một tấm đặt thẳng đứng, một tấm đặt nằm ngang, cùng được kéo trong nước. Tấm chịu lực cản lớn hơn là', 'Two identical cards pulled through water, one upright, one flat. More resistance on'], [['tấm đặt thẳng đứng (diện tích mặt cản lớn).', 'the upright one (bigger frontal area).'], ['tấm nằm ngang.', 'the flat one.'], ['hai tấm như nhau.', 'equal.'], ['không tấm nào chịu lực cản.', 'neither.']], ['Mặt cản lớn → lực cản lớn.', 'Bigger area.']),
 MC('H', ['Người bơi lặn mang chân vịt (chân nhái) để', 'Divers wear fins to'], [['đẩy được nhiều nước hơn, bơi nhanh hơn.', 'push more water and swim faster.'], ['giảm khối lượng.', 'reduce mass.'], ['thở dưới nước.', 'breathe underwater.'], ['giữ ấm chân.', 'keep warm.']], ['Diện tích lớn đẩy nước mạnh.', 'Large area pushes water.']),
 MC('V', ['Muốn thuyền đồ chơi chạy nhanh hơn trong bể nước, em nên làm thân thuyền', 'To make a toy boat faster, make its hull'], [['có mũi nhọn, thon gọn.', 'pointed and slim.'], ['vuông, mặt trước rộng.', 'square with a wide front.'], ['thật nặng.', 'very heavy.'], ['có nhiều lỗ thủng.', 'full of holes.']], ['Giảm lực cản.', 'Less resistance.']),
 MC('V', ['Khi nhảy dù, người ta bung dù để', 'Skydivers open a parachute to'], [['tăng lực cản của không khí, rơi chậm lại.', 'increase air resistance and fall slower.'], ['rơi nhanh hơn.', 'fall faster.'], ['giảm khối lượng.', 'reduce mass.'], ['bay ngang.', 'fly sideways.']], ['Dù có diện tích lớn.', 'Large area.']),
 MC('V', ['Vận động viên bơi lội đội mũ bơi, mặc đồ bơi ôm sát người nhằm', 'Swimmers wear caps and tight suits to'], [['giảm lực cản của nước.', 'reduce water resistance.'], ['tăng lực cản.', 'increase resistance.'], ['giữ khô tóc hoàn toàn.', 'keep hair fully dry.'], ['nặng hơn.', 'be heavier.']], ['Bề mặt trơn, gọn.', 'Smooth surface.']),
 MC('H', ['Trong hình, vật số mấy có hình dạng giúp giảm lực cản của nước?', 'Which shape reduces water resistance?'], [['Số (1).', 'Number (1).'], ['Số (2).', 'Number (2).'], ['Số (3).', 'Number (3).'], ['Số (4).', 'Number (4).']], ['Con cá thân hình thoi.', 'The fish.'], { k: 'icons4', e: ['🐟', '📦', '🪑', '🧱'] })
],
tf: [
 TF(['Thí nghiệm: kéo 3 thuyền giấy cùng khối lượng, cùng lực kéo trong máng nước: thuyền A mũi nhọn, thuyền B mũi tròn, thuyền C mũi vuông.', 'Three paper boats, same mass and pull: A pointed, B round, C square.'], [
  [['Thuyền A về đích sớm nhất.', 'A finishes first.'], true, 'H', ['Lực cản nhỏ nhất.', 'Least resistance.']],
  [['Thuyền C chịu lực cản lớn nhất.', 'C has most resistance.'], true, 'H', ['Mặt trước phẳng, rộng.', 'Flat front.']],
  [['Hình dạng thuyền không ảnh hưởng đến lực cản.', 'Shape doesn\'t matter.'], false, 'B', ['Có ảnh hưởng.', 'It matters.']],
  [['Thí nghiệm giữ nguyên khối lượng và lực kéo để so sánh công bằng.', 'Mass and pull kept equal for a fair test.'], true, 'V', ['Đúng.', 'Correct.']]]),
 TF(['Lực cản của nước.', 'Water resistance.'], [
  [['Lực cản của nước ngược chiều chuyển động.', 'It opposes motion.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Diện tích mặt cản càng lớn thì lực cản càng lớn.', 'Bigger area, more resistance.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Lực cản của nước giúp người bơi đẩy nước để tiến lên.', 'It helps swimmers push off the water.'], true, 'V', ['Tay đẩy nước về sau.', 'Pushing water back.']],
  [['Vật đứng yên trong nước tĩnh vẫn chịu lực cản.', 'A still object in still water feels resistance.'], false, 'H', ['Chỉ khi chuyển động.', 'Only when moving.']]]),
 TF(['Ứng dụng của lực cản.', 'Uses of resistance.'], [
  [['Mái chèo có bản rộng để đẩy được nhiều nước.', 'Oars are wide to push more water.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Dù nhảy dù có diện tích lớn để rơi chậm.', 'Parachutes are large to slow descent.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Tàu ngầm có dạng thuôn để giảm lực cản.', 'Submarines are streamlined.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Ô tô đua có thân vuông vức để chạy nhanh.', 'Race cars are boxy to be fast.'], false, 'H', ['Thân thuôn.', 'Streamlined.']]]),
 TF(['Bạn Mai chạy trong bể bơi nước ngập ngang ngực và chạy trên sân.', 'Mai runs in chest-deep water and on land.'], [
  [['Chạy trong nước khó hơn.', 'Running in water is harder.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Lực cản của nước lớn hơn lực cản của không khí.', 'Water resists more than air.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Trên sân không có lực cản nào.', 'On land there is no resistance.'], false, 'H', ['Có lực cản của không khí.', 'Air resistance.']],
  [['Nghiêng người, rẽ nước bằng cạnh bàn tay giúp đi dễ hơn.', 'Cutting the water edge-on helps.'], true, 'V', ['Giảm mặt cản.', 'Smaller area.']]]),
 TF(['Hình dạng của sinh vật sống dưới nước.', 'Shapes of water animals.'], [
  [['Cá heo có thân thuôn.', 'Dolphins are streamlined.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Thân thuôn giúp giảm lực cản.', 'This reduces resistance.'], true, 'B', ['Đúng.', 'Correct.']],
  [['Chân vịt của vịt có màng giúp đẩy nước tốt hơn.', 'Webbed feet push water well.'], true, 'H', ['Đúng.', 'Correct.']],
  [['Thân cá hình hộp vuông giúp bơi nhanh.', 'Box-shaped fish swim faster.'], false, 'H', ['Thân thoi.', 'Streamlined.']]])
],
sa: [
 SA('B', 'num', '1', ['Trong hình, vật số mấy có hình dạng giảm lực cản của nước?', 'Which shape reduces water resistance?'], ['<b>1</b>.', '<b>1</b>.'], { k: 'icons4', e: ['🐟', '📦', '🪑', '🧱'] }),
 SA('H', 'num', '1', ['Ba thuyền cùng khối lượng: (1) mũi nhọn; (2) mũi tròn; (3) mũi vuông. Thuyền số mấy chịu lực cản nhỏ nhất?', 'Boats: (1) pointed (2) round (3) square. Least resistance?'], ['<b>1</b>.', '<b>1</b>.']),
 SA('H', 'set', '134', ['Ứng dụng làm giảm lực cản: (1) thân tàu thon nhọn; (2) mái chèo bản rộng; (3) đồ bơi ôm sát; (4) tàu ngầm thuôn dài. Ghi các số tăng dần.', 'Reduce resistance: (1) slim hull (2) wide oar (3) tight swimsuit (4) streamlined submarine.'], ['<b>134</b>.', '<b>134</b>.']),
 SA('B', 'num', '2', ['Lực cản của nước có chiều: (1) cùng chiều chuyển động; (2) ngược chiều chuyển động.', 'Direction: (1) with motion (2) against motion.'], ['<b>2</b>.', '<b>2</b>.']),
 SA('V', 'set', '12', ['Muốn thuyền đồ chơi đi nhanh, em nên: (1) làm mũi thuyền nhọn; (2) làm thân thuyền thon gọn; (3) gắn tấm bìa rộng chắn trước mũi; (4) đổ đầy nước vào thuyền. Ghi các số tăng dần.', 'Faster toy boat: (1) pointed bow (2) slim hull (3) wide card at front (4) fill with water.'], ['<b>12</b>.', '<b>12</b>.']),
 SA('V', 'num', '2', ['Kéo tấm bìa trong nước: (1) đặt nằm ngang theo hướng kéo; (2) đặt vuông góc với hướng kéo. Cách số mấy chịu lực cản lớn hơn?', 'Card pulled (1) edge-on (2) face-on. More resistance?'], ['<b>2</b>.', '<b>2</b>.'])
]};

Object.assign(BANKS.B40, { cl: [CL(['Lực tiếp xúc hay không tiếp xúc?', 'Contact or non-contact?'], [['Tiếp xúc', 'Contact'], ['Không tiếp xúc', 'Non-contact']], [[['Tay đẩy cửa', 'Hand pushes door'], 0], [['Chân đá bóng', 'Kicking a ball'], 0], [['Trái Đất hút quả táo', 'Earth pulls an apple'], 1], [['Nam châm hút đinh sắt', 'Magnet pulls a nail'], 1], [['Gió thổi buồm', 'Wind on a sail'], 0]])], mt: [MT(['Ghép hiện tượng với tác dụng của lực.', 'Match event to effect.'], [[['Bóp quả bóng cao su', 'Squeeze rubber ball'], ['Biến dạng', 'Deformation']], [['Thủ môn bắt bóng', 'Goalkeeper catch'], ['Thay đổi tốc độ', 'Change speed']], [['Đánh đầu', 'Header'], ['Đổi hướng chuyển động', 'Change direction']]])], fl: [FL(['Đơn vị đo lực là ___.', 'The unit of force is the ___.'], ['niutơn', 'newton'])] });
Object.assign(BANKS.B41, { mt: [MT(['Ghép yếu tố của mũi tên với ý nghĩa.', 'Match arrow part to meaning.'], [[['Gốc mũi tên', 'Tail'], ['Điểm đặt', 'Point of action']], [['Hướng mũi tên', 'Direction'], ['Phương, chiều', 'Line and sense']], [['Độ dài mũi tên', 'Length'], ['Độ lớn (theo tỉ xích)', 'Size (to scale)']]])], fl: [FL(['Lực được biểu diễn bằng một mũi ___.', 'A force is shown by an ___.'], ['tên', 'arrow'])] });
Object.assign(BANKS.B42, { od: [OD(['Các bước đo độ dãn lò xo.', 'Steps to measure extension.'], [['Đo chiều dài tự nhiên l₀', 'Measure natural length l₀'], ['Treo quả nặng vào lò xo', 'Hang a mass'], ['Đo chiều dài l khi lò xo đứng yên', 'Measure length l'], ['Tính độ dãn l − l₀', 'Compute l − l₀'], ['Ghi vào bảng, vẽ đồ thị', 'Record and plot']])], ms: [MS(['Vật nào có tính đàn hồi?', 'Which are elastic?'], [['Lò xo', 'Spring'], ['Dây cao su', 'Rubber band'], ['Đất nặn', 'Modelling clay'], ['Bóng cao su', 'Rubber ball']], [0, 1, 3])] });
Object.assign(BANKS.B43, { mt: [MT(['Ghép đại lượng với đơn vị và dụng cụ.', 'Match quantity.'], [[['Khối lượng', 'Mass'], ['kg – cân', 'kg – scales']], [['Trọng lượng', 'Weight'], ['N – lực kế', 'N – force meter']], [['Chiều dài', 'Length'], ['m – thước', 'm – ruler']]])], fl: [FL(['Vật 100 g có trọng lượng khoảng ___ N.', 'A 100 g object weighs about ___ N.'], ['1', '1'])] });
Object.assign(BANKS.B44, { cl: [CL(['Ma sát có lợi hay có hại?', 'Useful or harmful friction?'], [['Có lợi', 'Useful'], ['Có hại', 'Harmful']], [[['Phanh xe đạp', 'Bike brakes'], 0], [['Đi bộ không trượt', 'Walking without slipping'], 0], [['Mòn đế giày', 'Worn soles'], 1], [['Mòn xích xe', 'Worn chain'], 1], [['Cầm bút viết', 'Holding a pen'], 0]])], ms: [MS(['Cách giảm ma sát?', 'Ways to reduce friction?'], [['Tra dầu mỡ', 'Oil and grease'], ['Dùng ổ bi', 'Ball bearings'], ['Rắc cát', 'Spread sand'], ['Dùng con lăn', 'Rollers']], [0, 1, 3])] });
Object.assign(BANKS.B45, { cl: [CL(['Giảm hay tăng lực cản?', 'Less or more resistance?'], [['Giảm lực cản', 'Reduce'], ['Tăng lực cản', 'Increase']], [[['Mũi tàu nhọn', 'Pointed bow'], 0], [['Đồ bơi ôm sát', 'Tight swimsuit'], 0], [['Bung dù', 'Open parachute'], 1], [['Mái chèo bản rộng', 'Wide oar'], 1]])], fl: [FL(['Lực cản của nước có chiều ___ với chiều chuyển động.', 'Water resistance is ___ to motion.'], ['ngược', 'opposite'])] });

OCHU[8] = {
  tuKhoa: 'TRỌNGLỰC', goiY: 'Lực hút của Trái Đất tác dụng lên mọi vật (2 từ).',
  hang: [
    ['NIUTƠN', 'Đơn vị đo lực.'],
    ['TRÁIĐẤT', 'Hành tinh hút mọi vật trên bề mặt về phía tâm của nó (2 từ).'],
    ['LÒXO', 'Vật đàn hồi dãn ra khi treo quả nặng (2 từ).'],
    ['MŨITÊN', 'Lực được biểu diễn bằng hình này (2 từ).'],
    ['BIẾNDẠNG', 'Bóp quả bóng cao su làm quả bóng bị … (2 từ).'],
    ['LỰCKẾ', 'Dụng cụ dùng để đo lực (2 từ).'],
    ['LỰCCẢN', 'Nước tác dụng lực này lên thuyền đang chạy, ngược chiều chuyển động (2 từ).'],
    ['TIẾPXÚC', 'Lực của tay đẩy cánh cửa là lực … (2 từ).']
  ]
};
