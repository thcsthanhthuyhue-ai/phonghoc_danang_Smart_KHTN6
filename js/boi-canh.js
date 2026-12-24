/* =====================================================================
   BỐI CẢNH THỰC TIỄN cho câu hỏi ĐÚNG SAI (Phần II) và TRẢ LỜI NGẮN (Phần III)
   – Mỗi bối cảnh gắn với yêu cầu cần đạt của bài, với đời sống quen thuộc của học sinh lớp 6
     và dài tối thiểu 2 dòng trang A4 (phần mềm ghép bối cảnh lên TRƯỚC câu dẫn có sẵn).
   – Khoá: 'B5:tf:0' = Bài 5, câu đúng sai thứ nhất (đếm từ 0); 'B5:sa:2' = Bài 5, câu trả lời ngắn thứ ba.
   – Giá trị: [tiếng Việt, English] hoặc [tiếng Việt, English, Français].
   Sửa trực tiếp trên GitHub: chỉ sửa chữ trong dấu nháy, giữ nguyên khoá.
   ===================================================================== */
const BOI_CANH = {};
const BC_THEM = {}; // câu bổ sung (ghép ngay sau bối cảnh) để đủ tối thiểu 2 dòng A4
const BC_DA = new WeakSet();
function apDungBoiCanh() {
  Object.keys(BOI_CANH).forEach(k => {
    const [t, p, i] = k.split(':'), q = BANKS[t] && BANKS[t][p] && BANKS[t][p][+i]; if (!q) return;
    const f = p === 'tf' ? 'ctx' : 'q', o = q[f]; if (!o || typeof o !== 'object' || BC_DA.has(q)) return; BC_DA.add(q);
    let [vi, en, fr] = BOI_CANH[k]; const t2 = BC_THEM[k], coFr = o.fr && o.fr !== o.en;
    if (t2) { vi += ' ' + t2[0]; en += ' ' + t2[1]; if (fr) fr += ' ' + (t2[2] || t2[1]); }
    q[f] = { vi: vi + ' ' + o.vi, en: en + ' ' + (o.en || o.vi), fr: (coFr ? (fr || en) : en) + ' ' + (o.fr || o.en || o.vi) };
  });
}

/* ---------- Mở đầu: Bài 1 – 4 ---------- */
Object.assign(BOI_CANH, {
  'B1:tf:0': ['Tiết sinh hoạt câu lạc bộ “Nhà khoa học nhí”, cô giáo giao cho mỗi bạn ghi lại những hiện tượng tự nhiên đã gặp trong tuần và xếp chúng vào đúng lĩnh vực của khoa học tự nhiên.', 'In the “Young Scientists” club, the teacher asks each pupil to note natural phenomena seen during the week and sort them into the right branches of natural science.'],
  'B1:tf:1': ['Trong giờ học ngoài trời ở sân trường, cả lớp được yêu cầu quan sát xung quanh, ghi tên các vật nhìn thấy vào phiếu học tập rồi cùng thảo luận xem vật nào là vật sống, vật nào là vật không sống.', 'During an outdoor lesson in the schoolyard, the class observes the surroundings, lists the things they see and discusses which are living and which are non-living.'],
  'B1:tf:2': ['Chuẩn bị cho buổi triển lãm “Khoa học quanh em”, nhóm của Hoa sưu tầm các ứng dụng của khoa học tự nhiên trong gia đình, nông nghiệp và đời sống ở địa phương để giới thiệu với các bạn.', 'Preparing a “Science around us” exhibition, Hoa’s group collects applications of natural science at home, in farming and in local life to present to classmates.'],
  'B1:tf:3': ['Khi giúp mẹ nấu chè, Bình để đường trên bếp quá lâu. Bạn tò mò ghi lại những gì đã nhìn thấy vào sổ tay và cùng các bạn trong nhóm thảo luận.', 'While helping his mother make sweet soup, Binh leaves sugar on the stove too long. Curious, he notes what he sees and discusses it with his group.'],
  'B1:tf:4': ['Ở góc học tập của lớp, các bạn lập một bảng ghi lại đặc điểm của ba “vật bí ẩn” A, B, C và đố nhau xác định đâu là vật sống, đâu là vật không sống.', 'At the class study corner, pupils make a table describing three “mystery objects” A, B and C and challenge each other to decide which are living things.'],
  
  'B1:sa:1': ['Cuối tuần, Lan theo bà ra vườn và đi chợ quê. Về nhà, Lan liệt kê những thứ đã nhìn thấy để làm bài tập phân biệt vật sống và vật không sống mà cô giáo giao.', 'At the weekend Lan goes to the garden and the village market with her grandmother. At home she lists what she saw to do her homework on living and non-living things.'],
  'B1:sa:2': ['Trong một ngày ở nhà, Nam ghi lại nhiều hiện tượng xảy ra quanh mình. Cô giáo yêu cầu Nam tìm xem hiện tượng nào có sự tạo thành chất mới – đối tượng nghiên cứu của Hoá học.', 'During a day at home Nam records several phenomena. His teacher asks him to find those in which new substances form – the subject of Chemistry.'],
  'B1:sa:3': ['Lớp em chơi trò “Ai tinh mắt hơn”: trên màn hình lần lượt hiện hình các đối tượng quen thuộc quanh trường, mỗi hình có đánh số ở góc.', 'The class plays “Sharp eyes”: pictures of familiar things around the school appear on the screen, each with a number.'],
  'B1:sa:4': ['Nhân ngày Khoa học Việt Nam, lớp 6A làm bảng tin giới thiệu những thành tựu khoa học giúp cuộc sống tốt hơn. Các bạn cần xếp mỗi thành tựu vào đúng lĩnh vực khoa học.', 'For Viet Nam Science Day, class 6A makes a board of scientific achievements that improve life. Pupils must place each achievement in the correct branch of science.'],
  
  
  'B2:tf:1': ['Trước khi vào phòng thực hành, lớp 6B được hướng dẫn nhận biết các biển báo an toàn. Mỗi biển có hình dạng và màu sắc riêng để mọi người hiểu nhanh mà không cần đọc chữ.', 'Before entering the lab, class 6B learns to recognise safety signs. Each sign has its own shape and colour so everyone understands it quickly without reading words.'],
  'B2:tf:2': ['Trong tiết thực hành đo nhiệt độ của nước, nhóm của Hà được phát một bếp điện nhỏ. Trước khi cắm điện, cả nhóm kiểm tra lại các dụng cụ trên bàn thí nghiệm.', 'In a practical on measuring water temperature, Ha\'s group gets a small electric stove. Before plugging in, the group checks the equipment on the table.'],
  'B2:tf:3': ['Tiết thực hành kết thúc sớm nên các nhóm vội vàng dọn dẹp để ra chơi. Cô giáo kiểm tra lại bàn thí nghiệm và ghi nhận cách làm của từng nhóm.', 'The practical lesson ends early and groups rush to tidy up before break. The teacher checks the benches and notes how each group finished.'],
  'B2:tf:4': ['Trong giờ thực hành nhận biết một số chất, mỗi nhóm được phát vài ống nghiệm chứa dung dịch không màu có dán nhãn. Bạn Minh rất tò mò về các dung dịch này.', 'In a lesson on identifying substances, each group gets several test tubes of labelled colourless solutions. Minh is very curious about them.'],
  'B2:sa:0': ['Để chuẩn bị cho tiết thực hành đầu tiên, lớp trưởng ghi lên bảng một số việc làm mà các bạn hay làm. Cả lớp cùng thảo luận xem việc nào bảo đảm an toàn trong phòng thực hành.', 'To prepare for the first practical lesson, the class monitor writes several common actions on the board. The class discusses which of them keep everyone safe in the lab.'],
  'B2:sa:1': ['Ở cửa phòng thực hành Khoa học tự nhiên có dán nhiều biển báo với màu sắc và hình dạng khác nhau. Cô giáo yêu cầu học sinh xếp chúng thành các loại theo ý nghĩa.', 'Many signs of different colours and shapes are posted at the lab door. The teacher asks pupils to group them by meaning.'],
  'B2:sa:2': ['Khi sắp xếp tủ hoá chất cùng cô giáo, nhóm trực nhật cần dán đúng biển cảnh báo lên từng ngăn tủ để các bạn khác dễ nhận biết mối nguy hiểm.', 'While arranging the chemical cupboard with the teacher, the duty group must stick the right warning sign on each shelf so others can see the hazard.'],
  'B2:sa:3': ['Sau mỗi buổi thực hành, cô giáo cho cả lớp xem lại những tình huống thường gặp để rút kinh nghiệm. Các bạn cần chỉ ra những việc làm có thể gây tai nạn.', 'After each practical session the teacher reviews common situations with the class. Pupils must point out the actions that could cause accidents.'],
  'B2:sa:4': ['Trong lúc làm thí nghiệm, bạn cùng nhóm vô ý làm đổ một lọ hoá chất ra mặt bàn. Cả nhóm cần biết cách xử lí đúng để bảo đảm an toàn cho mọi người.', 'During an experiment a group member accidentally spills a bottle of chemical on the bench. The group must know how to react safely.'],
  'B2:sa:5': ['Trước khi làm thí nghiệm đun nóng dung dịch, cô giáo đi quanh lớp kiểm tra và ghi lại việc làm của từng bạn trong nhóm 1.', 'Before heating a solution, the teacher walks round and notes what each pupil in group 1 is doing.'],
  'B3:tf:0': ['Trong tiết học ngoài vườn trường, mỗi nhóm được phát một chiếc kính lúp để quan sát gân lá, côn trùng nhỏ và vân tay của mình rồi vẽ lại vào vở.', 'During a lesson in the school garden, each group gets a magnifying glass to observe leaf veins, small insects and their own fingerprints and draw them in their notebooks.'],
  'B3:tf:1': ['Ông của Lan đã lớn tuổi, mắt kém nên thường dùng kính lúp để đọc báo. Lan mượn chiếc kính lúp của ông để tìm hiểu cấu tạo của nó.', 'Lan’s grandfather has weak eyesight and uses a magnifying glass to read the newspaper. Lan borrows it to study how it is made.'],
  'B3:tf:2': ['Câu lạc bộ khoa học của trường tổ chức buổi “Khám phá thế giới nhỏ bé”. Các bạn mang đến nhiều mẫu vật và thử xem mẫu nào có thể quan sát rõ bằng kính lúp.', 'The school science club holds a “Discover the tiny world” session. Pupils bring many samples and test which ones can be seen clearly with a magnifying glass.'],
  'B3:tf:3': ['Cuối buổi thực hành quan sát bằng kính lúp, cô giáo nhắc các nhóm vệ sinh và cất giữ dụng cụ cẩn thận. Bạn Tú nhận nhiệm vụ cất kính lúp của nhóm.', 'At the end of the magnifying-glass lesson, the teacher reminds groups to clean and store the equipment carefully. Tu is in charge of his group’s magnifier.'],
  'B3:tf:4': ['Phòng thực hành có hai loại kính lúp. Trên khung mỗi kính có ghi một con số cho biết kính phóng to ảnh của vật bao nhiêu lần so với khi nhìn bằng mắt thường.', 'The lab has two kinds of magnifying glasses. A number printed on each frame tells how many times the image is enlarged compared with the naked eye.'],
  'B3:sa:0': ['Khi làm sổ tay dụng cụ khoa học, Nam ghi lại đặc điểm của kính lúp cầm tay – dụng cụ quen thuộc giúp quan sát rõ những vật nhỏ như kiến, gân lá, chữ in nhỏ.', 'Writing a handbook of science tools, Nam notes the features of the hand lens – a familiar tool for seeing small things such as ants, leaf veins and tiny print.'],
  
  
  'B3:sa:3': ['Câu lạc bộ khoa học chuẩn bị nhiều mẫu vật để các bạn lớp 6 thực hành. Trưởng nhóm cần chọn những mẫu vật phù hợp để quan sát bằng kính lúp.', 'The science club prepares many samples for grade 6 practice. The leader must choose those suitable for observing with a magnifying glass.'],
  
  'B3:sa:5': ['Cô giáo chiếu lên màn hình một số hình ảnh về cách sử dụng kính lúp của các bạn trong lớp và hỏi bạn nào đang quan sát đúng cách.', 'The teacher projects pictures of classmates using magnifying glasses and asks which one is observing correctly.'],
  'B4:tf:0': ['Phòng thực hành của trường vừa được trang bị kính hiển vi quang học mới. Trước khi quan sát tế bào vảy hành, nhóm của Lan đọc các thông số ghi trên thị kính và vật kính.', 'The school lab has new light microscopes. Before observing onion cells, Lan’s group reads the numbers printed on the eyepiece and objectives.'],
  'B4:tf:1': ['Trong giờ thực hành quan sát tế bào lá, nhóm của Mai được giao kính hiển vi và tiêu bản đã làm sẵn. Mai rất háo hức muốn nhìn thấy tế bào thật nhanh.', 'In a lesson on observing leaf cells, Mai’s group gets a microscope and a ready-made slide. Mai is eager to see the cells as quickly as possible.'],
  'B4:tf:2': ['Trước khi sử dụng, cô giáo cho các nhóm tìm hiểu cấu tạo của kính hiển vi quang học bằng cách đối chiếu chiếc kính thật trên bàn với hình vẽ trong sách.', 'Before using it, groups study the structure of the light microscope by comparing the real instrument with the textbook drawing.'],
  'B4:tf:3': ['Câu lạc bộ khoa học muốn quan sát hai loại mẫu vật: con kiến bắt được ở vườn trường và tế bào vảy hành. Các bạn cần chọn dụng cụ quan sát phù hợp.', 'The science club wants to observe an ant from the garden and onion skin cells. Members must choose the right observation tool for each.'],
  'B4:tf:4': ['Kính hiển vi là dụng cụ đắt tiền và dễ hỏng nên cuối mỗi buổi thực hành, cô giáo đều kiểm tra cách các nhóm vệ sinh và cất giữ kính.', 'Microscopes are expensive and fragile, so after every lesson the teacher checks how groups clean and store them.'],
  'B4:sa:0': ['Để tránh làm hỏng kính và tiêu bản, cô giáo yêu cầu cả lớp ghi nhớ trình tự các bước sử dụng kính hiển vi quang học trước khi bắt đầu quan sát.', 'To avoid damaging the microscope and slides, the class must learn the order of steps for using a light microscope before observing.'],
  
  
  
  
  
});

/* ---------- Chương I. Các phép đo: Bài 5 – 8 ---------- */
Object.assign(BOI_CANH, {
  
  'B5:tf:1': ['Trong tiết thực hành “Đo chiều dài”, cô giáo cho mỗi nhóm hái một chiếc lá ở vườn trường để đo. Cô đi quanh các nhóm và quan sát cách các bạn đặt thước, đặt mắt.', 'In the “Measuring length” lesson, each group picks a leaf in the school garden to measure. The teacher walks around and watches how pupils place the ruler and their eyes.', 'Pendant la séance « Mesurer une longueur », chaque groupe cueille une feuille dans le jardin de l’école. La maîtresse observe comment les élèves placent la règle et leurs yeux.'],
  'B5:tf:2': ['Gần Tết, tiệm may của gia đình Lan rất đông khách. Lan thường ngồi xem mẹ làm việc và nhận ra mỗi công việc mẹ lại dùng một loại thước khác nhau.', 'Before Tet, the family tailor shop of Lan is very busy. Lan watches her mother work and notices she uses a different ruler for each task.', 'Avant le Têt, l’atelier de couture de la famille de Lan est très fréquenté. Lan observe sa mère et remarque qu’elle utilise une règle différente pour chaque tâche.'],
  'B5:tf:3': ['Lớp 6A trang trí lại phòng học để đón kiểm tra “Lớp học xanh – sạch – đẹp”. Bạn Minh được giao nhiệm vụ đo cửa sổ để cả lớp góp tiền mua rèm mới.', 'Class 6A redecorates its room for the “Green – clean – beautiful classroom” contest. Minh is asked to measure the window so the class can buy new curtains.', 'La classe 6A redécore sa salle pour le concours « Classe verte – propre – belle ». Minh doit mesurer la fenêtre afin d’acheter de nouveaux rideaux.'],
  'B5:tf:4': ['Để kê lại chỗ ngồi cho vừa với lớp, cô chủ nhiệm nhờ nhóm của Hà đo chiều dài bàn học. Mỗi bạn đo một lần rồi cả nhóm cùng thống nhất cách ghi kết quả.', 'To rearrange the seats, the form teacher asks Ha’s group to measure the length of a desk. Each pupil measures once, then the group agrees on how to report the result.', 'Pour réorganiser les places, la professeure principale demande au groupe de Ha de mesurer la longueur d’une table. Chaque élève mesure une fois, puis le groupe se met d’accord sur le résultat.'],
  'B5:sa:2': ['Trong cuộc thi “Bộ sưu tập lá cây” của lớp, mỗi bạn cần ghi chiều dài của chiếc lá mình mang đến lên nhãn dán. Bạn Nam cẩn thận đặt thước đúng cách để đo.', 'In the class “Leaf collection” contest, everyone must write the length of their leaf on a label. Nam carefully places the ruler correctly to measure.', 'Au concours de classe « Collection de feuilles », chacun doit écrire la longueur de sa feuille sur une étiquette. Nam place soigneusement la règle pour mesurer.'],
  
  'B5:sa:4': ['Bạn Hoa mua một chiếc thước kẻ mới ở hiệu sách. Trước khi dùng để vẽ hình trong giờ Toán và đo chiều dài trong giờ Khoa học, Hoa quan sát kĩ các vạch chia trên thước.', 'Hoa buys a new ruler at the bookshop. Before using it for drawing in Maths and measuring in Science, she looks carefully at its scale marks.', 'Hoa achète une nouvelle règle à la librairie. Avant de l’utiliser en maths et en sciences, elle observe attentivement ses graduations.'],
  
  'B6:tf:1': ['Cuối tuần, cả nhà cùng làm bánh bông lan mừng sinh nhật bà. Công thức ghi rõ khối lượng của từng nguyên liệu nên chị Hà phải cân thật chính xác.', 'At the weekend the family bakes a sponge cake for grandmother’s birthday. The recipe gives the exact mass of each ingredient, so Ha must weigh accurately.', 'Le week-end, la famille prépare un gâteau pour l’anniversaire de la grand-mère. La recette indique la masse de chaque ingrédient, Ha doit donc peser avec précision.'],
  'B6:tf:2': ['Trong giờ ra chơi, các bạn tranh luận xem cốc sữa hay cốc nước “nặng” hơn. Mỗi bạn đưa ra một cách khác nhau để kiểm tra ý kiến của mình.', 'At break time, pupils argue whether a cup of milk or a cup of water is “heavier”. Each pupil suggests a different way to check.', 'Pendant la récréation, des élèves se disputent pour savoir si le verre de lait ou le verre d’eau est « plus lourd ». Chacun propose une manière différente de vérifier.'],
  'B6:tf:3': ['Cùng mẹ đi chợ phiên cuối tuần, Lan để ý một người bán gạo cân hàng rất nhanh. Về nhà, Lan kể lại cho cả lớp để cùng nhận xét cách cân có đúng hay không.', 'At the weekend market, Lan notices a rice seller weighing very quickly. Back at school she tells the class so they can judge whether he weighs correctly.', 'Au marché du week-end, Lan remarque un vendeur de riz qui pèse très vite. À l’école, elle raconte la scène pour que la classe juge si la pesée est correcte.'],
  'B6:tf:4': ['Các bác sĩ khuyên học sinh không nên mang cặp sách quá nặng để tránh cong vẹo cột sống. Bạn Nam muốn kiểm tra cặp sách của mình có vượt mức khuyến cáo không.', 'Doctors advise pupils not to carry schoolbags that are too heavy to protect their spine. Nam wants to check whether his bag exceeds the recommended limit.', 'Les médecins conseillent aux élèves de ne pas porter de cartables trop lourds pour protéger leur colonne. Nam veut vérifier si son cartable dépasse la limite conseillée.'],
  'B6:sa:0': ['Mùa hè, cả lớp tổ chức liên hoan cuối năm. Bạn lớp trưởng mua một quả dưa hấu và cần ghi khối lượng của nó theo đơn vị gam vào bảng chi tiêu của lớp.', 'In summer the class holds an end-of-year party. The monitor buys a watermelon and must record its mass in grams in the class expense table.', 'En été, la classe organise une fête de fin d’année. Le délégué achète une pastèque et doit noter sa masse en grammes dans le tableau des dépenses.'],
  'B6:sa:1': ['Trong phòng thực hành có một chiếc cân Rô-béc-van cũ. Cô giáo cho nhóm của Minh dùng cân này để xác định khối lượng một quả táo mang từ nhà đến.', 'The lab has an old Roberval balance. The teacher lets Minh’s group use it to find the mass of an apple brought from home.', 'Le laboratoire possède une vieille balance de Roberval. La maîtresse laisse le groupe de Minh l’utiliser pour trouver la masse d’une pomme apportée de la maison.'],
  'B6:sa:2': ['Khi pha nước chanh cho cả nhóm, Hoa muốn biết mình đã rót bao nhiêu gam nước nhưng quên nhấn nút đưa cân về số 0 trước khi rót.', 'Making lemonade for the group, Hoa wants to know how many grams of water she poured, but she forgot to reset the scale to zero first.', 'En préparant de la citronnade, Hoa veut savoir combien de grammes d’eau elle a versés, mais elle a oublié de remettre la balance à zéro.'],
  'B7:tf:0': ['Trường chuẩn bị chọn đội tuyển tham gia Hội khoẻ Phù Đổng. Ở nội dung chạy ngắn, mỗi bạn được đo thời gian thật chính xác để so sánh thành tích.', 'The school is choosing its team for the Phu Dong sports festival. In the sprint, each runner’s time is measured precisely to compare results.', 'L’école sélectionne son équipe pour la fête sportive Phù Đổng. Au sprint, le temps de chaque coureur est mesuré avec précision pour comparer les résultats.'],
  'B7:tf:1': ['Trong tiết học “Đo thời gian”, cô giáo tổ chức trò chơi “Ai ước lượng giỏi nhất”: mỗi bạn đoán thời gian làm một việc quen thuộc rồi kiểm tra lại bằng đồng hồ.', 'In the “Measuring time” lesson, the teacher runs a game “Who estimates best?”: each pupil guesses how long a familiar task takes and then checks with a watch.', 'Pendant la leçon « Mesurer le temps », la maîtresse organise le jeu « Qui estime le mieux ? » : chacun devine la durée d’une activité puis vérifie avec une montre.'],
  'B7:tf:2': ['Trong góc trưng bày của lớp 6A có ảnh nhiều loại đồng hồ qua các thời kì. Các bạn cùng tìm hiểu cách hoạt động và cách dùng của từng loại.', 'Class 6A has a display of pictures of clocks through the ages. Pupils study how each works and is used.', 'La classe 6A expose des images d\'horloges de toutes les époques. Les élèves étudient leur fonctionnement.'],
  'B7:tf:3': ['Buổi sáng trước giờ đi học, Lan phụ mẹ chuẩn bị bữa sáng. Để trứng chín vừa tới, Lan cần đo đúng khoảng thời gian luộc.', 'Before school Lan helps her mother make breakfast. To cook the eggs just right, she must measure the boiling time accurately.', 'Avant l’école, Lan aide sa mère à préparer le petit-déjeuner. Pour que les œufs soient bien cuits, elle doit mesurer exactement le temps de cuisson.'],
  'B7:tf:4': ['Các bác sĩ khuyên học sinh lớp 6 nên ngủ đủ 9 – 11 giờ mỗi đêm để phát triển khoẻ mạnh. Mai ghi lại giờ đi ngủ và giờ thức dậy để tự kiểm tra thói quen của mình.', 'Doctors advise grade 6 pupils to sleep 9–11 hours a night. Mai writes down when she goes to bed and wakes up to check her habits.', 'Les médecins conseillent aux élèves de 6e de dormir 9 à 11 heures par nuit. Mai note ses heures de coucher et de lever pour vérifier ses habitudes.'],
  'B7:sa:0': ['Cuối tuần, cả nhà Minh xem phim hoạt hình mới ở rạp. Minh muốn tính xem bộ phim dài bao nhiêu phút để hẹn giờ cho bố đến đón.', 'At the weekend Minh’s family watches a new cartoon at the cinema. Minh wants to work out how many minutes it lasts so his father knows when to pick them up.', 'Le week-end, la famille de Minh va voir un nouveau dessin animé au cinéma. Minh veut calculer sa durée en minutes pour que son père vienne les chercher à l’heure.'],
  'B7:sa:3': ['Khi lập thời gian biểu học tập ở nhà, Hoa muốn đổi thời gian của các tiết học trên lớp sang đơn vị giờ để cộng với thời gian tự học buổi tối.', 'Making a study timetable, Hoa wants to convert lesson times into hours to add them to her evening self-study time.', 'En préparant son emploi du temps, Hoa veut convertir la durée des cours en heures pour l’ajouter à son temps d’étude du soir.'],
  'B7:sa:4': ['Lớp 6B đi tham quan khu di tích bằng xe buýt. Bạn lớp phó học tập chụp ảnh đồng hồ lúc xe khởi hành và lúc xe đến nơi để ghi vào nhật kí chuyến đi.', 'Class 6B goes on a bus trip to a heritage site. The deputy monitor photographs the clock when the bus leaves and when it arrives to record in the trip diary.', 'La classe 6B part en bus visiter un site historique. L’élève responsable photographie l’horloge au départ et à l’arrivée pour le journal de voyage.'],
  
  'B8:tf:1': ['Tiết thực hành “Đo nhiệt độ”, mỗi nhóm được phát một cốc nước nóng, một cốc nước lạnh và một chiếc nhiệt kế. Cô giáo quan sát thao tác của từng nhóm.', 'In the “Measuring temperature” lesson, each group gets a cup of hot water, a cup of cold water and a thermometer. The teacher watches how each group works.', 'Lors de la séance « Mesurer la température », chaque groupe reçoit un verre d’eau chaude, un verre d’eau froide et un thermomètre. La maîtresse observe les gestes de chaque groupe.'],
  'B8:tf:2': ['Câu lạc bộ khoa học tìm hiểu lịch sử ra đời của các thang đo nhiệt độ. Các bạn đọc tài liệu về nhà khoa học Celsius và cách ông xây dựng thang nhiệt độ mang tên mình.', 'The science club explores the history of temperature scales. Members read about the scientist Celsius and how he built the scale named after him.', 'Le club de sciences étudie l’histoire des échelles de température. Les membres lisent un texte sur Celsius et la construction de l’échelle qui porte son nom.'],
  'B8:tf:3': ['Huế có mùa hè nắng nóng và mùa đông mưa lạnh. Trong bài tập “Nhà dự báo nhỏ tuổi”, Minh tập ước lượng nhiệt độ của những thứ quen thuộc quanh mình.', 'Hue has hot summers and cold, rainy winters. In the “Young forecaster” task, Minh practises estimating the temperature of familiar things around him.', 'Huế a des étés chauds et des hivers froids et pluvieux. Dans l’exercice « Jeune prévisionniste », Minh s’entraîne à estimer la température d’objets familiers.'],
  
  
  
  'B8:sa:4': ['Sau buổi tập thể dục dưới trời nắng, Nam thấy hơi mệt nên cô y tế của trường đo thân nhiệt cho Nam để biết bạn có bị sốt hay không.', 'After exercising in the sun, Nam feels tired, so the school nurse measures his body temperature to see whether he has a fever.', 'Après le sport en plein soleil, Nam se sent fatigué ; l’infirmière scolaire mesure sa température pour savoir s’il a de la fièvre.']
});

/* ---------- Chương II – III: Bài 9 – 15 ---------- */
Object.assign(BOI_CANH, {
  'B9:tf:0': ['Trong chuyến dã ngoại về vùng quê ven sông Hương, lớp 6A được giao nhiệm vụ ghi lại các vật thể nhìn thấy và phân loại chúng theo nguồn gốc tự nhiên hay nhân tạo, hữu sinh hay vô sinh.', 'On a field trip to the countryside along the Perfume River, class 6A records the objects they see and classifies them as natural or man-made, living or non-living.', 'Lors d’une sortie à la campagne le long de la rivière des Parfums, la classe 6A note les objets observés et les classe : naturels ou artificiels, vivants ou non vivants.'],
  'B9:tf:1': ['Muối ăn là gia vị không thể thiếu trong bữa cơm của mỗi gia đình Việt Nam. Trong giờ Khoa học tự nhiên, cô giáo cho cả lớp đọc thông tin về muối ăn và nhận xét tính chất của nó.', 'Table salt is essential in every Vietnamese meal. In science class, pupils read information about salt and comment on its properties.', 'Le sel est indispensable dans chaque repas vietnamien. En cours de sciences, les élèves lisent des informations sur le sel et commentent ses propriétés.'],
  'B9:tf:2': ['Chuẩn bị cho tiết học về sự biến đổi của chất, bạn Nam làm một số thí nghiệm đơn giản ở nhà với đường, nước và giấy, rồi ghi lại hiện tượng quan sát được vào sổ tay khoa học.', 'Preparing a lesson on changes of substances, Nam carries out simple experiments at home with sugar, water and paper and writes his observations in a science notebook.', 'Pour préparer la leçon sur les transformations de la matière, Nam réalise chez lui des expériences simples avec du sucre, de l’eau et du papier, puis note ses observations.'],
  'B9:tf:3': ['Nhóm của Hà làm bảng tóm tắt tính chất của ba chất quen thuộc trong đời sống để trình bày trước lớp, nhằm giúp các bạn phân biệt tính chất vật lí và tính chất hoá học.', 'Ha’s group makes a summary table of three familiar substances to present to the class, to help everyone tell physical properties from chemical ones.', 'Le groupe de Ha prépare un tableau des propriétés de trois substances familières pour aider la classe à distinguer propriétés physiques et chimiques.'],
  'B9:tf:4': ['Chiếc xe đạp là phương tiện quen thuộc của nhiều bạn học sinh khi đến trường. Trong giờ học, cô giáo cho các nhóm quan sát một chiếc xe đạp để tìm hiểu các chất tạo nên vật thể.', 'Bicycles are a familiar way for many pupils to get to school. In class, groups examine a bicycle to find out which substances make up an object.', 'Le vélo est un moyen familier pour aller à l’école. En classe, les groupes examinent un vélo pour découvrir de quelles substances un objet est fait.'],
  'B9:sa:0': ['Trong chuyến tham quan bãi biển Thuận An, các bạn lớp 6B quan sát rất nhiều vật thể khác nhau. Về lớp, cô giáo yêu cầu cả lớp phân loại vật thể tự nhiên và vật thể nhân tạo.', 'On a trip to Thuan An beach, class 6B sees many different objects. Back at school, the teacher asks them to sort natural objects from man-made ones.', 'Lors d’une sortie à la plage de Thuận An, la classe 6B observe de nombreux objets. De retour en classe, ils doivent trier objets naturels et objets fabriqués.'],
  
  
  'B10:tf:0': ['Trưa hè nắng nóng, Lan lấy đá từ tủ lạnh ra pha nước mát. Lan tò mò muốn biết nhiệt độ của nước đá thay đổi thế nào trong khi đá tan nên làm một thí nghiệm nhỏ.', 'On a hot summer noon, Lan takes ice from the fridge to make a cold drink. Curious about how the temperature changes while ice melts, she does a small experiment.', 'Par un midi d’été très chaud, Lan sort des glaçons du réfrigérateur. Curieuse de savoir comment la température évolue pendant la fusion, elle fait une petite expérience.'],
  'B10:tf:1': ['Trong tiết học về các thể của chất, cô giáo đặt lên bàn ba vật quen thuộc và yêu cầu các nhóm so sánh hình dạng, thể tích và khả năng chịu nén của chúng.', 'In the lesson on states of matter, the teacher puts three familiar objects on the desk and asks groups to compare their shape, volume and compressibility.', 'Pendant la leçon sur les états de la matière, la maîtresse pose trois objets familiers sur le bureau et demande de comparer leur forme, leur volume et leur compressibilité.'],
  'B10:tf:2': ['Buổi sáng mùa đông, Nam phụ mẹ đun nước để pha sữa cho em bé. Khi mở vung ấm, Nam để ý thấy những giọt nước đọng ở mặt trong của vung.', 'On a winter morning, Nam helps his mother boil water for the baby’s milk. Lifting the lid, he notices water drops on its inner side.', 'Un matin d’hiver, Nam aide sa mère à faire bouillir de l’eau pour le lait du bébé. En soulevant le couvercle, il remarque des gouttes d’eau à l’intérieur.'],
  
  'B10:tf:4': ['Các nhà khoa học cảnh báo biến đổi khí hậu đang ảnh hưởng mạnh tới Việt Nam, đặc biệt là các vùng ven biển. Lớp 6B thảo luận về hiện tượng băng tan và hậu quả của nó.', 'Scientists warn that climate change strongly affects Viet Nam, especially coastal areas. Class 6B discusses melting ice and its consequences.', 'Les scientifiques avertissent que le changement climatique touche fortement le Viêt Nam, surtout les zones côtières. La classe 6B discute de la fonte des glaces et de ses conséquences.'],
  'B10:sa:0': ['Để chuẩn bị cho bài thuyết trình về sự nóng chảy, nhóm của Minh tìm hiểu nhiệt độ của nước đá trong suốt quá trình tan bằng một thí nghiệm mô phỏng.', 'Preparing a presentation on melting, Minh’s group studies the temperature of ice throughout melting using a simulation.', 'Pour préparer un exposé sur la fusion, le groupe de Minh étudie la température de la glace pendant toute la fusion grâce à une simulation.'],
  
  
  
  
  'B11:tf:0': ['Không khí bao quanh Trái Đất, ta không nhìn thấy nhưng luôn cần đến nó. Trong giờ học, nhóm của Lan đọc thông tin về thành phần của không khí để làm sơ đồ tư duy.', 'Air surrounds the Earth; we cannot see it but always need it. In class, Lan’s group reads about the composition of air to make a mind map.', 'L’air entoure la Terre ; on ne le voit pas mais on en a toujours besoin. En classe, le groupe de Lan lit des informations sur la composition de l’air pour faire une carte mentale.'],
  'B11:tf:2': ['Sáng nay trên đường đến trường, Minh thấy nhiều người đeo khẩu trang và trời có màn bụi mờ. Về nhà, Minh đọc bản tin môi trường trên điện thoại của bố.', 'On the way to school this morning, Minh saw many people wearing masks and a haze in the sky. At home he reads an environmental news report on his father’s phone.', 'Ce matin, sur le chemin de l’école, Minh a vu beaucoup de gens masqués et un voile de poussière. À la maison, il lit un bulletin sur l’environnement sur le téléphone de son père.'],
  'B11:tf:3': ['Trong giờ thực hành tìm hiểu vai trò của oxygen đối với sự cháy, cô giáo chuẩn bị hai cây nến giống nhau, một chiếc cốc thuỷ tinh khô và cho các nhóm quan sát, ghi lại hiện tượng.', 'To study oxygen\'s role in burning, the teacher prepares two identical candles and a dry glass; the groups watch and take notes.', 'Pour étudier le rôle de l\'oxygène, l\'enseignante prépare deux bougies identiques et un verre sec ; les groupes observent.'],
  'B11:tf:4': ['Hưởng ứng Ngày Môi trường thế giới, lớp 6A làm bảng tin “Bầu không khí quanh em”. Các nhóm sưu tầm thông tin về vai trò của không khí để giới thiệu với toàn trường.', 'For World Environment Day, class 6A makes a board called “The air around us”. Groups collect information about the role of air to share with the school.', 'Pour la Journée mondiale de l’environnement, la classe 6A réalise un panneau « L’air autour de nous ». Les groupes rassemblent des informations sur le rôle de l’air.'],
  
  'B11:sa:2': ['Lớp học đông học sinh thường bí và nóng nếu đóng kín cửa. Cô giáo nhắc cả lớp mở cửa sổ cho thoáng khí, rồi đố các bạn tính lượng oxygen có trong phòng học.', 'A crowded classroom becomes stuffy with closed windows. The teacher asks pupils to open them and challenges them to work out how much oxygen the room contains.', 'Une classe nombreuse devient étouffante fenêtres fermées. La maîtresse demande d’aérer, puis propose de calculer la quantité de dioxygène dans la salle.'],
  
  
  'B12:tf:1': ['Trong tiết học “Vật liệu quanh em”, cô giáo cho các nhóm quan sát chiếc xe đạp của một bạn trong lớp để chỉ ra mỗi bộ phận được làm từ vật liệu gì và vì sao.', 'In the “Materials around us” lesson, groups examine a classmate’s bicycle to identify the material of each part and explain why it was chosen.', 'Pendant la leçon « Les matériaux autour de nous », les groupes examinent le vélo d’un camarade pour identifier le matériau de chaque pièce et justifier ce choix.'],
  'B12:tf:2': ['Bố của Nam là thợ điện. Khi sửa ổ cắm trong nhà, bố cho Nam xem đoạn dây điện bị đứt và giải thích vì sao dây điện được làm từ hai loại vật liệu khác nhau.', 'Nam’s father is an electrician. Repairing a socket, he shows Nam a broken cable and explains why it is made of two different materials.', 'Le père de Nam est électricien. En réparant une prise, il montre à Nam un câble coupé et explique pourquoi il est fait de deux matériaux différents.'],
  'B12:tf:3': ['Hưởng ứng phong trào “Chống rác thải nhựa” của thành phố Huế, các lớp đều tham gia thu gom vật liệu đã qua sử dụng để tái chế và trang trí sân trường.', 'Joining Hue city’s “Fight plastic waste” campaign, all classes collect used materials for recycling and decorating the schoolyard.', 'Dans le cadre de la campagne « Contre les déchets plastiques » de Huế, toutes les classes collectent des matériaux usagés pour les recycler et décorer la cour.'],
  'B12:tf:4': ['Gia đình Minh chuẩn bị sửa lại gian bếp. Minh cùng bố mẹ tìm hiểu tính chất của một số vật liệu để chọn loại phù hợp làm tủ bếp, mặt bếp và giá treo nồi.', 'Minh’s family is renovating the kitchen. Minh and his parents study the properties of several materials to choose the right ones for cupboards, worktop and pot rack.', 'La famille de Minh rénove la cuisine. Minh et ses parents étudient les propriétés de plusieurs matériaux pour choisir ceux des placards, du plan de travail et de l’étagère.'],
  'B12:sa:0': ['Trong giờ thực hành lắp mạch điện đơn giản, nhóm của Lan cần chọn vật liệu để làm dây nối giữa pin và bóng đèn sao cho đèn sáng.', 'Building a simple circuit, Lan’s group must choose materials for the wires between the battery and the bulb so that the bulb lights.', 'En construisant un circuit simple, le groupe de Lan doit choisir le matériau des fils entre la pile et l’ampoule pour que celle-ci s’allume.'],
  'B12:sa:1': ['Khi chuyển nhà, gia đình Hoa phải đóng gói đồ đạc cẩn thận. Mẹ dặn Hoa bọc kĩ những đồ vật được làm từ vật liệu dễ vỡ bằng giấy báo và xốp.', 'When moving house, Hoa’s family packs carefully. Her mother asks her to wrap objects made of fragile materials in newspaper and foam.', 'Lors d’un déménagement, la famille de Hoa emballe soigneusement ses affaires. Sa mère lui demande d’envelopper les objets fragiles dans du papier journal et de la mousse.'],
  
  'B12:sa:4': ['Nhà trường cần làm hộp đựng dụng cụ cho phòng thực hành vừa an toàn về điện vừa không dễ vỡ khi va chạm. Các nhóm được giao tìm vật liệu đáp ứng cả hai yêu cầu.', 'The school needs equipment boxes for the lab that are electrically safe and not easily broken. Groups must find materials meeting both requirements.', 'L’école a besoin de boîtes pour le laboratoire, sûres électriquement et peu fragiles. Les groupes cherchent des matériaux répondant aux deux exigences.'],
  'B13:tf:0': ['Đá vôi có nhiều ở vùng núi phía Bắc và được dùng để sản xuất vôi, xi măng. Mang một mẩu đá vôi từ chuyến tham quan về, Minh làm thí nghiệm để tìm hiểu tính chất của nó.', 'Limestone is abundant in northern mountains and is used to make lime and cement. Bringing back a piece from a trip, Minh experiments to learn its properties.', 'Le calcaire abonde dans les montagnes du Nord et sert à fabriquer chaux et ciment. Avec un morceau rapporté d’une sortie, Minh fait des expériences pour étudier ses propriétés.'],
  'B13:tf:1': ['Lớp 6A xem phim tư liệu về một nhà máy gang thép lớn ở nước ta. Sau khi xem, các nhóm tóm tắt quy trình biến quặng sắt thành những sản phẩm thép dùng trong xây dựng.', 'Class 6A watches a documentary about a large steel plant in Viet Nam. Afterwards, groups summarise how iron ore becomes steel products for building.', 'La classe 6A regarde un documentaire sur une grande aciérie du pays. Ensuite, les groupes résument la transformation du minerai de fer en produits en acier.'],
  'B13:tf:2': ['Trong giờ học Địa lí kết hợp Khoa học tự nhiên, các bạn quan sát bản đồ khoáng sản Việt Nam và tìm hiểu nguồn nguyên liệu quan trọng của đất nước.', 'In a lesson combining Geography and Science, pupils study a map of Viet Nam’s minerals and learn about the country’s important raw materials.', 'Dans une leçon associant géographie et sciences, les élèves étudient la carte des minerais du Viêt Nam et ses matières premières importantes.'],
  
  'B13:tf:4': ['Nhà máy lọc dầu Dung Quất ở Quảng Ngãi là nhà máy lọc dầu đầu tiên của Việt Nam. Nhóm của Nam tìm hiểu hành trình của dầu mỏ từ mỏ dầu đến cây xăng.', 'Dung Quat in Quang Ngai is Viet Nam’s first oil refinery. Nam’s group traces the journey of crude oil from the oil field to the petrol station.', 'Dung Quất, à Quảng Ngãi, est la première raffinerie du Viêt Nam. Le groupe de Nam retrace le parcours du pétrole du gisement à la station-service.'],
  'B13:sa:1': ['Ở công trường xây dựng gần trường, có rất nhiều vật được tập kết. Cô giáo dẫn lớp đến quan sát từ xa và đố các bạn nhận ra đâu là nguyên liệu lấy từ tự nhiên.', 'At a building site near the school, many items are stored. The teacher takes the class to watch from a distance and asks which are raw materials taken from nature.', 'Sur un chantier près de l’école, de nombreux produits sont stockés. La maîtresse emmène la classe observer de loin et demande lesquels sont des matières premières naturelles.'],
  
  
  'B14:tf:0': ['Tết đến, nhà Hoa quây quần gói và nấu bánh chưng. Trong những ngày này, Hoa để ý cả nhà sử dụng nhiều loại nhiên liệu khác nhau cho các công việc hằng ngày.', 'At Tet, Hoa’s family gathers to wrap and cook banh chung. During these days Hoa notices the family uses several kinds of fuel for daily tasks.', 'Pour le Têt, la famille de Hoa se réunit pour préparer les bánh chưng. Hoa remarque que la famille utilise plusieurs combustibles pour les tâches quotidiennes.'],
  
  'B14:tf:2': ['Trong chuyến trải nghiệm ở một trang trại chăn nuôi tại Hương Trà, lớp 6B được chủ trang trại giới thiệu cách tận dụng chất thải của lợn, bò để có nhiên liệu đun nấu.', 'On a visit to a livestock farm in Huong Tra, class 6B learns from the farmer how pig and cow waste is used to produce cooking fuel.', 'Lors d’une visite d’une ferme d’élevage à Hương Trà, la classe 6B apprend comment les déjections de porcs et de vaches servent à produire un combustible de cuisson.'],
  'B14:tf:3': ['Trong buổi thảo luận về “An ninh năng lượng”, lớp 6A tìm hiểu tình hình sử dụng các nguồn nhiên liệu hoá thạch ở Việt Nam và trên thế giới.', 'In a discussion on “Energy security”, class 6A studies how fossil fuels are used in Viet Nam and around the world.', 'Lors d’un débat sur la « sécurité énergétique », la classe 6A étudie l’utilisation des combustibles fossiles au Viêt Nam et dans le monde.'],
  'B14:sa:1': ['Chuẩn bị cho cuộc thi “Hiểu biết về năng lượng”, nhóm của Lan làm bộ thẻ giới thiệu các loại nhiên liệu và cần chia chúng thành nhóm theo nguồn gốc hình thành.', 'Preparing for the “Energy knowledge” contest, Lan’s group makes cards about fuels and must group them by origin.', 'Pour le concours « Connaissances sur l’énergie », le groupe de Lan prépare des fiches sur les combustibles et doit les classer selon leur origine.'],
  
  
  
  'B15:tf:1': ['Ở trường bán trú, bữa trưa của học sinh được nhà bếp chuẩn bị theo thực đơn cân đối. Bạn Bình chụp ảnh khay cơm của mình để cùng cả lớp nhận xét về các nhóm chất dinh dưỡng.', 'At the boarding school, lunch is prepared from a balanced menu. Binh photographs his lunch tray so the class can discuss its nutrient groups.', 'À la cantine, le déjeuner suit un menu équilibré. Bình photographie son plateau pour que la classe discute des groupes de nutriments.'],
  'B15:tf:2': ['Sau chuyến đi chợ đầu tuần, mẹ của Mai cùng Mai sắp xếp thực phẩm vào tủ lạnh và tủ bếp để dùng dần trong cả tuần mà vẫn giữ được thực phẩm tươi ngon, an toàn.', 'After the weekly market trip, Mai and her mother store food in the fridge and cupboard so it stays fresh and safe all week.', 'Après le marché du début de semaine, Mai et sa mère rangent les aliments au réfrigérateur et dans le placard pour qu’ils restent frais et sûrs toute la semaine.'],
  'B15:tf:3': ['Nhân Tuần lễ dinh dưỡng, nhân viên y tế trường nói chuyện với học sinh lớp 6 về vai trò của các nhóm chất dinh dưỡng đối với cơ thể đang lớn của các em.', 'During Nutrition Week, the school nurse talks to grade 6 about the role of nutrient groups for their growing bodies.', 'Pendant la Semaine de la nutrition, l’infirmière scolaire parle aux élèves de 6e du rôle des groupes de nutriments pour leur corps en croissance.'],
  
  
  
  'B15:sa:2': ['Lớp 6B tổ chức gian hàng “Nông sản quê em” trong ngày hội của trường. Các bạn cần xếp riêng những loại lương thực – nguồn cung cấp tinh bột chính cho bữa ăn.', 'Class 6B runs a “Local farm produce” stall at the school fair. Pupils must set apart the staple foods – the main sources of starch in meals.', 'La classe 6B tient un stand « Produits agricoles de chez nous » à la fête de l’école. Les élèves doivent mettre à part les aliments de base, sources principales d’amidon.']
});

/* ---------- Chương IV – V: Bài 16 – 21 ---------- */
Object.assign(BOI_CANH, {
  'B16:tf:0': ['Trong tiết học “Hỗn hợp – dung dịch”, mỗi nhóm được phát ba cốc nước giống nhau và ba chất quen thuộc lấy từ bếp. Các bạn dự đoán, rồi làm thí nghiệm để kiểm tra.', 'In the “Mixtures and solutions” lesson, each group gets three identical cups of water and three familiar kitchen substances. They predict, then test.'],
  'B16:tf:1': ['Bà nội của Hoa thường làm mứt gừng dịp Tết. Bà nói phải đun nước nóng thì mới hoà tan được nhiều đường. Hoa tra cứu bảng độ tan của đường để tìm hiểu lời bà nói.', 'Hoa’s grandmother makes ginger jam for Tet and says the water must be hot to dissolve a lot of sugar. Hoa looks up a sugar solubility table to understand why.'],
  'B16:tf:2': ['Trong góc học tập, các nhóm được phát một số mẫu chất đựng trong lọ có dán nhãn. Nhiệm vụ là phân loại các mẫu thành chất tinh khiết và hỗn hợp, rồi giải thích.', 'At the study corner, groups receive labelled jars of samples and must sort them into pure substances and mixtures, then explain.'],
  'B16:tf:3': ['Trưa hè oi bức, mẹ pha một bình nước chanh mát lạnh cho cả nhà. Lan đứng xem và nghĩ về các chất có trong cốc nước chanh vừa học ở bài “Hỗn hợp”.', 'On a hot summer noon, Mum makes a jug of cold lemonade. Lan watches and thinks about the substances in it, which she just studied in the “Mixtures” lesson.'],
  'B16:tf:4': ['Khi làm nước sốt trộn salad cùng mẹ, Minh cho dầu ăn và nước vào một chiếc chai nhựa. Minh tò mò quan sát xem hai chất lỏng này có hoà vào nhau hay không.', 'Making salad dressing with his mother, Minh puts cooking oil and water in a plastic bottle and watches whether the two liquids mix.'],
  'B16:sa:0': ['Cô giáo đặt trên bàn một số lọ chất quen thuộc trong đời sống và yêu cầu các nhóm chọn ra những mẫu chỉ gồm một chất duy nhất.', 'The teacher puts several jars of everyday substances on the desk and asks groups to pick the samples made of a single substance.'],
  
  
  'B16:sa:3': ['Để làm siro chanh đặc cho buổi liên hoan, nhóm của Hoa muốn biết đun nóng nước sẽ giúp hoà tan thêm bao nhiêu đường so với khi dùng nước ở nhiệt độ phòng.', 'To make thick lemon syrup for a party, Hoa’s group wants to know how much more sugar dissolves in hot water than at room temperature.'],
  
  'B16:sa:5': ['Trong giờ thực hành, nhóm của Hà khuấy một số chất vào các cốc nước rồi để yên một lúc và chụp ảnh lại để so sánh các loại hỗn hợp.', 'In the practical lesson, Ha’s group stirs substances into cups of water, lets them stand and photographs them to compare the mixtures.'],
  'B17:tf:0': ['Sau giờ học về hỗn hợp, cô giáo giao cho mỗi nhóm một thử thách: tìm cách tách các chất ra khỏi nhau bằng những dụng cụ đơn giản có trong phòng thực hành.', 'After the lesson on mixtures, each group gets a challenge: separate the substances using simple lab equipment.'],
  'B17:tf:1': ['Lớp 6A tham quan một cánh đồng muối ven biển miền Trung. Các bác diêm dân giới thiệu công việc làm muối vất vả nhưng rất thú vị của mình.', 'Class 6A visits a salt field on the central coast. The salt workers explain their hard but interesting job.'],
  'B17:tf:2': ['Ở vùng quê, nhiều gia đình vẫn dùng nước giếng khoan. Gia đình bạn Hà tự làm một bể lọc nước để có nước sạch dùng cho sinh hoạt hằng ngày.', 'In the countryside many families still use well water. Ha’s family builds its own filter tank to get clean water for daily use.'],
  'B17:tf:3': ['Trong cuộc thi “Nhà khoa học nhí” của trường, mỗi đội nhận một túi hỗn hợp nhiều chất rắn trộn lẫn và phải đề xuất cách tách riêng từng chất.', 'In the school “Young scientist” contest, each team receives a bag of mixed solids and must propose how to separate each one.'],
  'B17:tf:4': ['Trong phòng thực hành có một dụng cụ thuỷ tinh hình quả lê có khoá ở phía dưới. Cô giáo dùng dụng cụ này để biểu diễn cách tách hai chất lỏng không hoà tan vào nhau.', 'The lab has a pear-shaped glass funnel with a tap at the bottom. The teacher uses it to show how to separate two liquids that do not mix.'],
  
  'B17:sa:1': ['Bể lọc nước của trường dùng các lớp vật liệu xốp để giữ lại chất rắn không tan. Cô giáo yêu cầu các bạn chỉ ra hỗn hợp nào có thể tách bằng cách tương tự.', 'The school water filter uses porous layers to hold back insoluble solids. Pupils must say which mixtures can be separated in the same way.'],
  
  'B17:sa:3': ['Câu lạc bộ khoa học làm thí nghiệm lấy muối từ nước biển mang về sau chuyến đi biển Thuận An, rồi ước tính lượng muối thu được.', 'The science club extracts salt from sea water brought back from Thuan An beach and estimates how much salt they get.'],
  
  
  'B18:tf:0': ['Mọi sinh vật đều được cấu tạo từ tế bào. Trong giờ học, cô giáo chiếu bảng số liệu so sánh kích thước của một số tế bào để học sinh nhận xét.', 'All living things are made of cells. The teacher shows a table comparing the sizes of some cells for pupils to comment on.'],
  'B18:tf:1': ['Sau tiết học đầu tiên về tế bào, bốn bạn trong nhóm học tập tranh luận về khái niệm, hình dạng và vai trò của tế bào đối với cơ thể sống.', 'After the first lesson on cells, four pupils debate what cells are, their shapes and their role in living bodies.'],
  'B18:tf:2': ['Xem chương trình “Khám phá cơ thể người” trên truyền hình, Minh rất ngạc nhiên khi biết cơ thể mình được tạo nên từ những đơn vị vô cùng nhỏ bé.', 'Watching the TV show “Discovering the human body”, Minh is amazed that his body is made of extremely tiny units.'],
  
  'B18:tf:4': ['Mỗi loại tế bào trong cơ thể sinh vật có cấu tạo phù hợp với chức năng của nó. Lớp 6B tìm hiểu đặc điểm của một số tế bào đặc biệt ở thực vật và ở người.', 'Each type of cell has a structure suited to its function. Class 6B studies some special cells in plants and in humans.'],
  'B18:sa:0': ['Trong giờ thực hành, cô giáo phát cho các nhóm một số mẫu vật và hỏi: tế bào nào đủ lớn để các em có thể nhìn thấy mà không cần kính lúp hay kính hiển vi?', 'In the practical lesson, the teacher hands out samples and asks which cells are big enough to see without a magnifier or microscope.'],
  
  
  
  'B18:sa:4': ['Ăn món trứng cá, Hoa nhớ lại bài học: mỗi hạt trứng cá là một tế bào rất lớn. Hoa tưởng tượng xếp những tế bào nhỏ hơn thành hàng để so sánh với một hạt trứng cá.', 'Eating fish roe, Hoa remembers that each egg is one big cell. She imagines lining up smaller cells to compare with one egg.'],
  
  'B19:tf:0': ['Sau khi quan sát tế bào dưới kính hiển vi, nhóm của Minh lập bảng so sánh cấu tạo của tế bào vi khuẩn và tế bào lá cây để trình bày trước lớp.', 'After observing cells under the microscope, Minh’s group makes a table comparing bacterial and leaf cells to present.'],
  'B19:tf:1': ['Cô giáo phát cho các nhóm sơ đồ cấu tạo tế bào và các tấm thẻ ghi tên thành phần. Các bạn cần gắn thẻ đúng vị trí và cho biết thành phần nào có ở loại tế bào nào.', 'Groups receive a cell diagram and name cards. They must place each card correctly and say which cells have each component.'],
  'B19:tf:2': ['Để dễ nhớ chức năng các thành phần của tế bào, nhóm của Lan sáng tạo một phép so sánh: tế bào giống như ngôi trường nơi các bạn đang học.', 'To remember the functions of cell parts, Lan’s group compares a cell with their own school.'],
  'B19:tf:3': ['Bản tin y tế nhắc người dân “ăn chín, uống sôi” để tránh bệnh tiêu chảy do vi khuẩn E. coli gây ra. Lớp 6A tìm hiểu đặc điểm tế bào của loài vi khuẩn này.', 'A health bulletin reminds people to eat cooked food and drink boiled water to avoid diarrhoea caused by E. coli. Class 6A studies this bacterium’s cell.'],
  
  
  'B19:sa:1': ['Nhóm của Hoa làm mô hình tế bào lá cây bằng hộp nhựa, túi ni lông và hạt đậu xanh. Các bạn cần biết thành phần nào chỉ có ở tế bào thực vật để làm cho đúng.', 'Hoa’s group builds a leaf-cell model with a plastic box, a bag and green beans. They must know which parts exist only in plant cells.'],
  'B19:sa:2': ['Trong tiết học, cô giáo giới thiệu một số sinh vật có lợi và có hại quen thuộc với con người, rồi yêu cầu cả lớp chọn ra những sinh vật có tế bào nhân sơ.', 'The teacher presents some helpful and harmful organisms and asks the class to pick those with prokaryotic cells.'],
  
  'B19:sa:4': ['Khi quan sát một mẫu vật lạ dưới kính hiển vi, nhóm của Minh ghi lại các thành phần nhìn thấy được và cần kết luận đó là loại tế bào nào.', 'Observing an unknown sample under the microscope, Minh’s group lists the visible parts and must decide what type of cell it is.'],
  
  'B20:tf:0': ['Cơ thể chúng ta lớn lên mỗi ngày nhờ các tế bào không ngừng lớn lên và phân chia. Trong giờ học, cô giáo dùng mô hình để mô tả quá trình phân chia của tế bào.', 'Our bodies grow every day because cells keep growing and dividing. The teacher uses a model to show cell division.'],
  'B20:tf:1': ['Trong buổi sinh hoạt lớp, cô giáo cho các bạn xem ảnh lúc mới sinh và đo chiều cao hiện tại để thấy cơ thể đã lớn lên như thế nào.', 'In class meeting, pupils look at their baby photos and measure their height to see how much they have grown.'],
  
  'B20:tf:3': ['Ra vườn chơi, Nam thấy một con thằn lằn bỏ lại khúc đuôi khi bị mèo vồ. Vài tuần sau, Nam ngạc nhiên khi thấy con thằn lằn có chiếc đuôi mới.', 'In the garden, Nam sees a lizard drop its tail when a cat attacks. A few weeks later he is surprised to see it has a new tail.'],
  'B20:tf:4': ['Để tóm tắt bài học, nhóm của Hà vẽ sơ đồ mô tả sự lớn lên và phân chia của tế bào trên giấy khổ lớn để dán lên bảng tin của lớp.', 'To summarise the lesson, Ha’s group draws a diagram of cell growth and division on a large sheet for the class board.'],
  
  'B20:sa:1': ['Trong trò chơi “Tế bào nhân đôi”, mỗi lượt chơi số bạn đóng vai tế bào lại tăng lên theo quy luật phân chia. Cả lớp tính số “tế bào” sau một số lượt.', 'In the game “Doubling cells”, the number of pupils playing cells grows at each turn following division. The class counts the “cells” after several turns.'],
  'B20:sa:2': ['Các nhà khoa học nuôi cấy tế bào trong phòng thí nghiệm để nghiên cứu. Nhóm của Hoa giải bài toán tính số tế bào thu được từ một số tế bào ban đầu.', 'Scientists grow cells in labs for research. Hoa’s group calculates how many cells come from a few starting cells.'],
  
  
  
  'B21:tf:0': ['Giờ thực hành “Quan sát tế bào”, mỗi nhóm tự làm tiêu bản tế bào biểu bì vảy hành. Cô giáo theo dõi và ghi lại trình tự thao tác của nhóm 1.', 'In the “Observing cells” lesson, each group makes an onion skin slide. The teacher records the steps group 1 follows.'],
  'B21:tf:1': ['Sau buổi thực hành, nhóm của Minh đặt cạnh nhau hình vẽ tế bào vảy hành quan sát dưới kính hiển vi và tế bào trứng cá quan sát bằng kính lúp để so sánh.', 'After the lesson, Minh’s group compares drawings of onion cells seen under the microscope and fish egg cells seen with a magnifier.'],
  'B21:tf:2': ['Trong giờ thực hành quan sát tế bào vảy hành, nhóm của Lan đã chuẩn bị xong tiêu bản và bắt đầu điều chỉnh kính hiển vi để tìm tế bào.', 'Observing onion cells, Lan’s group has prepared the slide and starts adjusting the microscope to find the cells.'],
  'B21:tf:3': ['Cuối buổi thực hành, mỗi nhóm hoàn thành bảng thu hoạch ghi lại những gì đã quan sát được. Cô giáo cho cả lớp nhận xét bảng thu hoạch của nhóm 3.', 'At the end of the lesson, each group completes a report on what it observed. The class reviews group 3’s report.'],
  'B21:tf:4': ['Trước giờ thực hành làm tiêu bản, cô giáo phát dụng cụ cho các nhóm và nhắc nhở những điều cần chú ý để bảo đảm an toàn cho bản thân và các bạn.', 'Before making slides, the teacher hands out tools and reminds groups what to watch out for to stay safe.'],
  
  'B21:sa:2': ['Sau khi quan sát tiêu bản vảy hành, nhóm của Nam vẽ hình tế bào vào vở. Cô giáo hỏi nhóm đã nhìn thấy những thành phần nào của tế bào.', 'After observing the onion slide, Nam’s group draws the cells. The teacher asks which cell parts they saw.'],
  
  
});

/* ---------- Chương VI – VII: Bài 22 – 29 ---------- */
Object.assign(BOI_CANH, {
  'B22:tf:0': ['Nhà Hoa nuôi một chú mèo mướp rất quấn người. Trong bài tập “Quan sát vật nuôi”, Hoa theo dõi chú mèo suốt một tuần và lập bảng ghi lại các hoạt động sống của nó.', 'Hoa’s family has a friendly tabby cat. For the “Observe a pet” task, Hoa watches it for a week and makes a table of its life activities.'],
  'B22:tf:1': ['Câu lạc bộ khoa học lấy một ít nước ở ao sau trường để quan sát dưới kính hiển vi. Các bạn rất bất ngờ khi thấy trong giọt nước có nhiều sinh vật nhỏ bé đang bơi.', 'The science club takes water from the pond behind the school and looks at it under a microscope. They are surprised to see many tiny organisms swimming.'],
  'B22:tf:2': ['Sau buổi quan sát giọt nước ao và một số cây, con vật quanh trường, nhóm của Nam lập bảng so sánh đặc điểm của cơ thể đơn bào và cơ thể đa bào.', 'After observing pond water and some plants and animals around school, Nam’s group makes a table comparing unicellular and multicellular organisms.'],
  'B22:tf:3': ['Lớp 6A tham gia dự án “Trồng cây xanh”. Mỗi bạn gieo vài hạt đậu vào chậu đặt cạnh cửa sổ, chăm sóc và ghi nhật kí quan sát cây trong suốt hai tháng.', 'Class 6A joins a “Grow green plants” project. Each pupil sows bean seeds in a pot by the window, cares for them and keeps an observation diary for two months.'],
  'B22:tf:4': ['Ôn tập cuối chương, cô giáo đưa ra danh sách một số sinh vật quen thuộc và yêu cầu mỗi bạn tự phân loại chúng thành nhóm cơ thể đơn bào và cơ thể đa bào.', 'In the chapter review, the teacher lists familiar organisms and asks each pupil to sort them into unicellular and multicellular groups.'],
  'B22:sa:0': ['Trong trò chơi “Vật sống hay không sống?”, cô giáo đưa ra nhiều đặc điểm khác nhau. Học sinh cần chọn những đặc điểm giúp nhận biết một cơ thể sống.', 'In the game “Living or not?”, the teacher lists various features. Pupils must choose those that identify a living organism.'],
  'B22:sa:1': ['Sau khi xem các hình ảnh chụp qua kính hiển vi và ảnh chụp ngoài thiên nhiên, Hoa cần chọn ra những sinh vật mà cơ thể chỉ gồm một tế bào.', 'After viewing microscope and nature photos, Hoa must pick the organisms whose body is a single cell.'],
  'B22:sa:2': ['Trong chuyến tham quan vườn cây ăn quả ở Hương Thuỷ, lớp 6B gặp nhiều sinh vật. Cô giáo đố các bạn chọn ra những sinh vật có cơ thể gồm nhiều tế bào.', 'Visiting an orchard in Huong Thuy, class 6B meets many organisms. The teacher asks them to pick those made of many cells.'],
  
  
  'B22:sa:5': ['Cơ thể sống luôn phản ứng với những thay đổi của môi trường. Cô giáo nêu một số hiện tượng quen thuộc và yêu cầu các bạn chỉ ra hiện tượng thể hiện sự cảm ứng.', 'Living organisms respond to changes in their environment. The teacher lists familiar events and asks which one shows a response (sensitivity).'],
  'B23:tf:0': ['Để hiểu cơ thể sống được tổ chức như thế nào, nhóm của Minh xếp các tấm thẻ tên các cấp độ tổ chức theo thứ tự từ nhỏ đến lớn trên bảng.', 'To understand how organisms are organised, Minh’s group arranges cards naming levels of organisation from smallest to largest.'],
  
  'B23:tf:2': ['Trong tiết học có sử dụng mô hình cơ thể người, các bạn lần lượt tháo lắp từng bộ phận và tìm hiểu xem chúng thuộc hệ cơ quan nào.', 'Using a human body model, pupils take parts out one by one and find out which organ system each belongs to.'],
  'B23:tf:3': ['Cô giáo chiếu hình ảnh tế bào cơ tim chụp qua kính hiển vi và sơ đồ cấu tạo quả tim để cả lớp tìm hiểu mối quan hệ giữa tế bào, mô và cơ quan.', 'The teacher shows a microscope photo of heart muscle cells and a diagram of the heart to explain how cells, tissues and organs are related.'],
  'B23:tf:4': ['Gần đây Nam hay ăn quà vặt, bỏ bữa nên bị đau bụng, người mệt mỏi, học kém tập trung. Bác sĩ giải thích cho Nam về mối liên hệ giữa các hệ cơ quan trong cơ thể.', 'Nam often snacks and skips meals, so he has stomach aches and feels tired. The doctor explains how the organ systems are connected.'],
  'B23:sa:0': ['Khi làm sơ đồ “Từ tế bào đến cơ thể”, nhóm của Lan nhận được nhiều tấm thẻ, trong đó có cả những thẻ ghi sai. Nhóm cần chọn đúng các cấp độ tổ chức của cơ thể đa bào.', 'Making a “From cell to body” diagram, Lan’s group gets cards, some of them wrong. They must choose the true levels of organisation.'],
  
  'B23:sa:2': ['Hoa trồng một chậu hoa cúc nhỏ trên bàn học. Khi vẽ cây vào vở, Hoa ghi chú các bộ phận nằm phía trên mặt đất và nằm dưới mặt đất.', 'Hoa grows a small pot of daisies on her desk. Drawing it, she labels the parts above and below the ground.'],
  
  'B23:sa:5': ['Sau giờ thể dục, Minh đặt tay lên ngực và cảm nhận tim đập rất nhanh. Minh tìm hiểu các cơ quan cùng tham gia đưa máu đi nuôi cơ thể.', 'After PE, Minh puts his hand on his chest and feels his heart beating fast. He learns which organs carry blood around the body.'],
  'B24:tf:0': ['Giờ thực hành “Quan sát sinh vật”, cô giáo mang đến lớp một bình nước ao và hướng dẫn các nhóm tự làm tiêu bản để tìm các sinh vật nhỏ bé trong giọt nước.', 'In the “Observing organisms” lesson, the teacher brings a jar of pond water and guides groups to make slides to find tiny organisms.'],
  'B24:tf:1': ['Sau khi quan sát tiêu bản giọt nước ao, nhóm của Hà mô tả lại hình dạng của những sinh vật đã nhìn thấy để so sánh với hình trong sách.', 'After observing pond water slides, Ha’s group describes the shapes of the organisms seen and compares them with the textbook.'],
  
  
  'B24:tf:4': ['Cuối giờ thực hành, mỗi nhóm hoàn thành bảng thu hoạch. Cô giáo yêu cầu các bạn tự kiểm tra xem bảng thu hoạch của nhóm đã đầy đủ và đúng hay chưa.', 'At the end of the lesson, each group completes a report and checks whether it is complete and correct.'],
  
  'B24:sa:2': ['Trong báo cáo thực hành, nhóm của Lan liệt kê các sinh vật đã quan sát được và cần đánh dấu những sinh vật có cơ thể chỉ gồm một tế bào.', 'In the lab report, Lan’s group lists the organisms observed and marks those made of a single cell.'],
  'B24:sa:3': ['Chuẩn bị cho giờ thực hành, nhóm trực nhật lấy dụng cụ từ tủ thiết bị. Trùng giày là sinh vật rất nhỏ, chỉ dài khoảng 0,2 mm, nên cần chọn đúng dụng cụ quan sát.', 'Preparing the lesson, the duty group takes equipment from the cupboard. A paramecium is only about 0.2 mm long, so the right tool is needed.'],
  
  
  'B25:tf:0': ['Trong chuyến tham quan vườn thú, lớp 6A đọc tấm biển giới thiệu về con hổ, trên đó ghi đầy đủ vị trí của loài hổ trong hệ thống phân loại sinh vật.', 'At the zoo, class 6A reads the tiger’s information board, which shows the tiger’s full place in the classification system.'],
  'B25:tf:1': ['Thế giới sinh vật vô cùng đa dạng. Để dễ nghiên cứu, các nhà khoa học xếp sinh vật vào các giới. Lớp 6B làm sơ đồ giới thiệu các giới sinh vật.', 'The living world is very diverse. To study it, scientists group organisms into kingdoms. Class 6B makes a diagram of the kingdoms.'],
  'B25:tf:2': ['Để nhận biết nhanh một số con vật quen thuộc, nhóm của Hoa xây dựng một khoá lưỡng phân đơn giản dựa trên các đặc điểm dễ quan sát.', 'To identify familiar animals quickly, Hoa’s group builds a simple dichotomous key based on easy-to-see features.'],
  'B25:tf:3': ['Trong thư viện của trường có cuốn sách “Thế giới sinh vật” sắp xếp các loài theo từng nhóm. Lan thảo luận với bạn về lợi ích của việc phân loại sinh vật.', 'The school library has a book that groups species. Lan discusses with a friend why classifying organisms is useful.'],
  'B25:tf:4': ['Ôn tập bài “Phân loại thế giới sống”, mỗi bạn tự xếp một số sinh vật vào các giới, rồi đổi bài cho bạn bên cạnh để kiểm tra chéo.', 'Revising “Classifying the living world”, each pupil places some organisms in kingdoms, then swaps with a partner to check.'],
  
  
  
  
  
  
  'B27:tf:0': ['Sữa chua là món ăn vặt yêu thích của nhiều bạn nhỏ và rất tốt cho tiêu hoá. Trong tiết học trải nghiệm, nhóm của Lan tự làm sữa chua theo hướng dẫn của cô giáo.', 'Yoghurt is a favourite snack and good for digestion. In a hands-on lesson, Lan’s group makes yoghurt following the teacher’s instructions.'],
  'B27:tf:1': ['Vi khuẩn có mặt ở khắp nơi: trong đất, nước, không khí và trong cơ thể chúng ta. Lớp 6A thảo luận về lợi ích và tác hại của vi khuẩn trong đời sống.', 'Bacteria are everywhere: in soil, water, air and our bodies. Class 6A discusses their benefits and harms.'],
  'B27:tf:2': ['Mùa mưa bão ở miền Trung thường kéo theo các dịch bệnh do vi khuẩn. Trạm y tế phường phát tờ rơi hướng dẫn người dân cách phòng bệnh.', 'The rainy season in central Viet Nam often brings bacterial diseases. The local health station hands out leaflets on prevention.'],
  'B27:tf:3': ['Sau khi tự làm sữa chua, câu lạc bộ khoa học lấy một giọt sữa chua đã pha loãng để quan sát dưới kính hiển vi và tìm hiểu về vi khuẩn có lợi.', 'After making yoghurt, the science club looks at a drop of diluted yoghurt under the microscope to learn about helpful bacteria.'],
  
  
  
  'B27:sa:2': ['Trong buổi tuyên truyền phòng bệnh, cán bộ y tế giới thiệu một số bệnh truyền nhiễm thường gặp. Các bạn cần chọn ra những bệnh do vi khuẩn gây nên.', 'During a health talk, a health worker presents common infectious diseases. Pupils must pick those caused by bacteria.'],
  
  
  'B27:sa:5': ['Sau khi làm xong sữa chua, nhóm của Hà muốn giữ sữa chua ngon được lâu để mang đến lớp vào hôm sau và cần chọn cách bảo quản phù hợp.', 'After making yoghurt, Ha’s group wants it to stay good until the next day and must choose how to store it.'],
  'B29:tf:0': ['Trong bài thuyết trình “Những kẻ thù vô hình”, nhóm của Nam so sánh virus và vi khuẩn về kích thước, cấu tạo và cách sống.', 'In the presentation “Invisible enemies”, Nam’s group compares viruses and bacteria in size, structure and way of life.'],
  'B29:tf:1': ['Bảng tin y tế của trường giới thiệu một số bệnh truyền nhiễm thường gặp ở trẻ em. Các bạn lớp 6 tìm hiểu nguyên nhân gây bệnh để biết cách phòng tránh.', 'The school health board presents common infectious diseases in children. Grade 6 pupils study their causes to learn how to prevent them.'],
  'B29:tf:2': ['Dịch COVID-19 đã ảnh hưởng lớn đến việc học tập và sinh hoạt của học sinh cả nước. Lớp 6A ôn lại các biện pháp phòng bệnh đã thực hiện trong thời gian đó.', 'The COVID-19 pandemic greatly affected pupils’ study and life. Class 6A reviews the prevention measures they followed.'],
  'B29:tf:3': ['Nhiều người chỉ nghĩ virus là tác nhân gây bệnh. Đọc báo khoa học, Hoa biết thêm con người đã biết lợi dụng virus vào một số mục đích có lợi.', 'Many people think viruses only cause disease. Reading a science magazine, Hoa learns that people also use viruses for useful purposes.'],
  'B29:tf:4': ['Virus nhỏ đến mức chỉ có thể quan sát bằng kính hiển vi điện tử. Cô giáo chiếu hình ảnh và mô hình của một số loại virus để cả lớp nhận xét về hình dạng.', 'Viruses are so small they can only be seen with an electron microscope. The teacher shows images and models of some viruses.'],
  'B29:sa:1': ['Khi tìm hiểu về các bệnh truyền nhiễm, Minh lập bảng phân loại bệnh theo tác nhân gây bệnh và cần chọn ra những bệnh do virus gây nên.', 'Studying infectious diseases, Minh classifies them by cause and must pick those caused by viruses.'],
  
  'B29:sa:3': ['Vào mùa dịch, nhiều người tự mua thuốc về uống mà không hỏi ý kiến bác sĩ. Lớp 6B thảo luận về cách phòng bệnh do virus đúng và hiệu quả.', 'During epidemics, some people take medicine without asking a doctor. Class 6B discusses correct and effective ways to prevent viral diseases.'],
  
  'B29:sa:5': ['Khi trường thông báo có nhiều bạn bị cúm, cô chủ nhiệm nhắc cả lớp những việc nên làm để bảo vệ bản thân và các bạn khác.', 'When the school reports many flu cases, the form teacher reminds the class what to do to protect themselves and others.']
});

/* ---------- Chương VII: Bài 30 – 39 ---------- */
Object.assign(BOI_CANH, {
  'B30:tf:0': ['Trong giờ thực hành, nhóm của Hà quan sát một giọt nước lấy từ ao rau muống sau trường dưới kính hiển vi và ghi lại hình dạng, cách di chuyển của các sinh vật nhỏ bé.', 'In the practical lesson, Ha’s group observes a drop of water from the pond behind school under a microscope and notes the shapes and movements of tiny organisms.'],
  'B30:tf:1': ['Mùa mưa ở miền núi, nhiều người dân bị sốt rét do sống gần rừng, suối có nhiều muỗi. Lớp 6A tìm hiểu về căn bệnh này để tuyên truyền với người thân.', 'In the mountain rainy season, many people living near forests and streams with mosquitoes get malaria. Class 6A studies the disease to inform their families.'],
  'B30:tf:2': ['Ăn rau sống chưa rửa sạch hoặc uống nước lã có thể gây bệnh đường ruột. Nhân viên y tế trường giới thiệu với học sinh về bệnh kiết lị và cách phòng tránh.', 'Eating unwashed raw vegetables or drinking unboiled water can cause intestinal disease. The school nurse talks about dysentery and its prevention.'],
  'B30:tf:3': ['Nguyên sinh vật tuy rất nhỏ bé nhưng có vai trò quan trọng trong tự nhiên và đời sống con người. Nhóm của Lan sưu tầm thông tin để làm bảng tin của lớp.', 'Although tiny, protists play important roles in nature and human life. Lan’s group collects information for the class board.'],
  'B30:tf:4': ['Để giúp các bạn hiểu vì sao cần ngủ màn và diệt muỗi, nhóm của Minh vẽ sơ đồ mô tả con đường lây truyền bệnh sốt rét từ người bệnh sang người lành.', 'To explain why we sleep under nets and kill mosquitoes, Minh’s group draws how malaria passes from a sick person to a healthy one.'],
  'B30:sa:0': ['Sau buổi quan sát nước ao và đọc tài liệu, nhóm của Hoa liệt kê một số sinh vật nhỏ bé và cần chọn ra những sinh vật thuộc nhóm nguyên sinh vật.', 'After observing pond water and reading, Hoa’s group lists tiny organisms and must pick those that are protists.'],
  
  
  
  'B30:sa:5': ['Đội tình nguyện của trường đến một xã miền núi tuyên truyền phòng chống sốt rét. Các bạn cần chọn những việc làm đúng để giới thiệu với người dân.', 'The school volunteer team visits a mountain commune to promote malaria prevention and must choose the right actions to present.'],
  'B32:tf:0': ['Mẹ mua nấm rơm về nấu canh. Trước khi nấu, Lan xin mẹ một cây nấm để quan sát cấu tạo theo bài học “Nấm” trong sách Khoa học tự nhiên.', 'Mum buys straw mushrooms for soup. Before cooking, Lan asks for one to observe its structure for the “Fungi” lesson.'],
  'B32:tf:1': ['Nấm có mặt ở nhiều nơi trong đời sống: trên mâm cơm, trong vườn, trong rừng. Nhóm của Minh tìm hiểu lợi ích và tác hại của nấm để thuyết trình.', 'Fungi are found in many places: on our tables, in gardens and forests. Minh’s group studies their benefits and harms for a presentation.'],
  'B32:tf:2': ['Một ổ bánh mì bị bỏ quên trong ngăn tủ ẩm suốt mấy ngày mưa. Khi lấy ra, Hoa thấy trên bánh xuất hiện những đám màu xanh, trắng và quyết định quan sát kĩ.', 'A loaf of bread is forgotten in a damp cupboard during rainy days. Hoa finds green and white patches on it and decides to look closely.'],
  'B32:tf:3': ['Báo chí thường đưa tin về những vụ ngộ độc do ăn nấm hái trong rừng. Lớp 6B thảo luận về những loại nấm có thể gây hại cho con người, cây trồng và đồ vật.', 'Newspapers often report poisoning from wild mushrooms. Class 6B discusses fungi that harm people, crops and objects.'],
  'B32:tf:4': ['Mẹ làm bánh bao dùng men nở, còn bố mua nấm rơm về nấu canh. Nam thắc mắc hai thứ này đều được gọi là nấm nhưng sao lại khác nhau đến vậy.', 'Mum uses yeast to make steamed buns, and Dad buys straw mushrooms for soup. Nam wonders why both are called fungi but look so different.'],
  
  'B32:sa:1': ['Khi nhổ nhẹ một cây nấm mọc ở gốc cây trong vườn trường, Hà thấy phía dưới có nhiều sợi nhỏ màu trắng. Hà đối chiếu với hình vẽ có đánh số trong sách.', 'Gently pulling up a mushroom in the school garden, Ha sees fine white threads underneath and compares them with a numbered drawing.'],
  'B32:sa:2': ['Ở chợ Đông Ba có bán nhiều loại nấm. Mẹ dặn Lan chỉ được mua những loại nấm ăn được quen thuộc, tuyệt đối không ăn nấm lạ.', 'Dong Ba market sells many kinds of mushrooms. Mum tells Lan to buy only familiar edible ones and never eat unknown mushrooms.'],
  
  'B32:sa:4': ['Mùa hè nóng ẩm, một số bạn bị ngứa và nổi mẩn trên da. Cô y tế giới thiệu một số bệnh thường gặp và hỏi bệnh nào do nấm gây ra.', 'In hot, humid summers some pupils get itchy rashes. The nurse lists common diseases and asks which is caused by fungi.'],
  
  'B34:tf:0': ['Việt Nam có hệ thực vật rất phong phú. Trong giờ học, cô giáo chiếu bảng số liệu về số loài của các nhóm thực vật ở nước ta để học sinh nhận xét.', 'Viet Nam has very rich flora. The teacher shows a table of the number of species in each plant group for pupils to comment on.'],
  'B34:tf:1': ['Trong chuyến tham quan Vườn quốc gia Bạch Mã, lớp 6A được hướng dẫn viên giới thiệu nhiều loài thực vật và đặc điểm nhận biết từng nhóm.', 'At Bach Ma National Park, class 6A’s guide introduces many plant species and how to recognise each group.'],
  'B34:tf:2': ['Hưởng ứng “Tết trồng cây”, trường tổ chức trồng thêm cây xanh trong sân. Lớp 6B thảo luận về vai trò của thực vật đối với môi trường và con người.', 'For the Tree Planting Festival, the school plants more trees. Class 6B discusses the role of plants for the environment and people.'],
  'B34:tf:3': ['Sau buổi tham quan vườn trường, mỗi bạn được giao phân loại một số cây đã quan sát vào các nhóm thực vật. Cô giáo kiểm tra bài làm của bạn Minh.', 'After a tour of the school garden, each pupil classifies some plants into groups. The teacher checks Minh’s work.'],
  'B34:tf:4': ['Nhóm của Hoa xây dựng khoá lưỡng phân để nhận biết nhanh các nhóm thực vật dựa vào những đặc điểm cấu tạo dễ quan sát.', 'Hoa’s group builds a dichotomous key to identify plant groups quickly using easy-to-see features.'],
  
  
  
  
  
  'B34:sa:5': ['Câu lạc bộ khoa học sưu tầm một số mẫu thực vật trong vườn và cần xếp riêng những cây sinh sản bằng hạt để làm bộ sưu tập.', 'The science club collects plant samples and must set apart those reproducing by seeds for its collection.'],
  'B36:tf:0': ['Trong chuyến tham quan vườn thú, các bạn lớp 6A được hướng dẫn viên giới thiệu nhiều loài động vật có xương sống và đặc điểm của từng lớp.', 'At the zoo, class 6A’s guide presents many vertebrates and the features of each class.'],
  'B36:tf:1': ['Ra vườn sau cơn mưa, Hoa thấy rất nhiều con vật nhỏ như giun đất, ốc sên, kiến, nhện. Về nhà, Hoa tìm hiểu về nhóm động vật không xương sống.', 'In the garden after rain, Hoa sees earthworms, snails, ants and spiders. At home she reads about invertebrates.'],
  'B36:tf:2': ['Động vật gắn bó mật thiết với đời sống con người. Lớp 6B làm dự án tìm hiểu lợi ích và tác hại của động vật ở địa phương.', 'Animals are closely linked with human life. Class 6B does a project on the benefits and harms of local animals.'],
  'B36:tf:3': ['Để phân biệt nhanh các nhóm động vật có xương sống, nhóm của Minh xây dựng khoá lưỡng phân dựa vào đặc điểm lớp phủ cơ thể và môi trường sống.', 'To tell vertebrate groups apart, Minh’s group builds a dichotomous key based on body covering and habitat.'],
  
  'B36:sa:0': ['Trong trò chơi “Ghép đúng nhà”, các bạn nhận được tên một số nhóm động vật và cần chọn ra những nhóm thuộc động vật có xương sống.', 'In the “Right house” game, pupils get names of animal groups and must pick the vertebrate ones.'],
  'B36:sa:1': ['Ở chợ quê, Lan thấy người ta bán nhiều loại con vật làm thức ăn. Lan liệt kê một số con vật và cần chọn ra những con thuộc nhóm không xương sống.', 'At the village market, Lan sees animals sold as food. She lists some and must pick the invertebrates.'],
  
  
  
  
  
  'B38:tf:1': ['Thành phố Huế có Vườn quốc gia Bạch Mã và phá Tam Giang với nhiều loài sinh vật quý. Lớp 6A tìm hiểu các biện pháp bảo vệ đa dạng sinh học ở quê hương mình.', 'Hue has Bach Ma National Park and Tam Giang lagoon with many precious species. Class 6A studies how to protect local biodiversity.'],
  'B38:tf:2': ['Lớp 6A chuẩn bị chuyến tham quan tìm hiểu sinh vật ở khu rừng gần trường. Cô giáo hướng dẫn các nhóm lập kế hoạch và chuẩn bị dụng cụ cần thiết.', 'Class 6A prepares a trip to study organisms in a nearby forest. The teacher helps groups plan and prepare equipment.'],
  'B38:tf:3': ['Sau buổi tìm hiểu sinh vật trong vườn trường, mỗi nhóm báo cáo kết quả quan sát được. Cô giáo cùng cả lớp nhận xét kết quả của một nhóm.', 'After studying organisms in the school garden, groups report their findings. The class reviews one group’s results.'],
  'B38:tf:4': ['Nhiều loài sinh vật ở Việt Nam đang bị đe doạ. Lớp 6B tìm hiểu nguyên nhân làm suy giảm đa dạng sinh học để đề xuất cách bảo vệ.', 'Many species in Viet Nam are threatened. Class 6B studies the causes of biodiversity loss to suggest protection measures.'],
  
  
  'B38:sa:2': ['Hưởng ứng Ngày Đa dạng sinh học, các lớp viết khẩu hiệu tuyên truyền. Lớp 6A cần chọn những việc làm đúng để đưa vào khẩu hiệu của lớp.', 'For Biodiversity Day, classes write slogans. Class 6A must choose the right actions for its slogan.'],
  
  'B38:sa:4': ['Sau buổi điều tra sinh vật trong vườn trường, nhóm của Lan cần tổng hợp số liệu để viết báo cáo về sự đa dạng sinh vật ở trường mình.', 'After surveying organisms in the school garden, Lan’s group must total the data for a report on biodiversity at school.']
});

/* ---------- Chương VIII. Lực trong đời sống: Bài 40 – 45 ---------- */
Object.assign(BOI_CANH, {
  'B40:tf:0': ['Gia đình An vừa chuyển nhà mới, có rất nhiều thùng đồ đạc cần sắp xếp. An giúp bố đẩy các thùng hàng vào đúng góc phòng và quan sát chuyển động của thùng.', 'An’s family has just moved house with many boxes to arrange. An helps his father push boxes into the corners and watches how they move.'],
  'B40:tf:1': ['Trong giờ thể dục, các bạn chơi đá bóng, kéo co, nhảy dây. Về lớp, cô giáo yêu cầu học sinh nhớ lại những hoạt động đó để tìm hiểu các tác dụng của lực.', 'In PE, pupils play football, tug of war and skipping. Back in class, they recall these activities to study the effects of forces.'],
  'B40:tf:2': ['Nhóm của Hà sưu tầm nhiều hình ảnh về lực trong đời sống: đẩy cửa, nam châm hút kẹp giấy, quả táo rơi… và cần phân loại chúng thành hai nhóm.', 'Ha’s group collects pictures of forces in daily life: pushing a door, a magnet attracting clips, a falling apple… and must sort them into two groups.'],
  'B40:tf:3': ['Trong tiết học về lực, cô giáo phát cho mỗi nhóm một sợi dây cao su. Các bạn làm thí nghiệm để quan sát tác dụng của lực lên hình dạng của sợi dây.', 'In the forces lesson, each group gets a rubber band and experiments to see how forces change its shape.'],
  'B40:tf:4': ['Giờ ra chơi, Minh mang ô tô đồ chơi chạy bằng pin đến lớp. Các bạn thử tác dụng lực theo nhiều cách khác nhau để xem chuyển động của xe thay đổi thế nào.', 'At break, Minh brings a battery toy car. Friends push it in different ways to see how its motion changes.'],
  
  'B40:sa:1': ['Trong trò chơi “Ai tinh mắt”, mỗi bạn được phát phiếu liệt kê nhiều tình huống có lực tác dụng. Nhiệm vụ là chọn ra những lực không tiếp xúc.', 'In the game “Sharp eyes”, each pupil gets a list of situations with forces and must pick the non-contact forces.'],
  'B40:sa:2': ['Trong một buổi chơi ở sân trường, nhóm của Lan ghi lại nhiều hoạt động có tác dụng lực và cần chọn ra những trường hợp làm vật bị biến dạng.', 'Playing in the schoolyard, Lan’s group records activities involving forces and must choose those that change an object’s shape.'],
  
  'B40:sa:4': ['Trong các công việc hằng ngày ở nhà và ở trường, ta thường xuyên dùng lực đẩy hoặc lực kéo. Cô giáo yêu cầu cả lớp chọn ra những việc cần dùng lực kéo.', 'In daily chores at home and school we often push or pull. The class must pick the tasks that need a pulling force.'],
  'B40:sa:5': ['Trên đường đi học về, nhóm bạn đạp xe xuống một con dốc. Thấy đèn đỏ ở ngã tư phía trước, các bạn bàn với nhau về cách làm cho xe dừng lại an toàn.', 'Cycling home down a slope, friends see a red light ahead and discuss how to stop their bikes safely.'],
  'B41:tf:0': ['Trong giờ học, cô giáo hướng dẫn cách biểu diễn lực bằng mũi tên. Cô vẽ lên bảng một mũi tên biểu diễn lực kéo chiếc xe đồ chơi và yêu cầu cả lớp nhận xét.', 'The teacher shows how to represent a force with an arrow, draws one for the pull on a toy car and asks the class to comment.'],
  'B41:tf:1': ['Để biểu diễn đầy đủ một lực trên giấy, ta cần dùng mũi tên. Nhóm của Minh thảo luận xem mỗi yếu tố của mũi tên cho biết điều gì về lực.', 'To show a force fully on paper we use an arrow. Minh’s group discusses what each feature of the arrow tells us about the force.'],
  'B41:tf:2': ['Mùa này, vườn nhà Hoa có nhiều quả táo chín treo trĩu cành. Hoa vẽ hình quả táo trên cành và tập biểu diễn lực hút của Trái Đất tác dụng lên quả táo.', 'Hoa’s garden has ripe apples hanging on the branches. She draws one and practises representing Earth’s pull on it.'],
  
  'B41:tf:4': ['Khi làm bài tập về nhà, Lan biểu diễn lực đẩy của tay lên chiếc xe đẩy hàng trong siêu thị. Cô giáo kiểm tra hình vẽ của Lan.', 'For homework, Lan draws the push of a hand on a supermarket trolley. The teacher checks her drawing.'],
  
  
  
  'B41:sa:3': ['Ôn tập bài “Biểu diễn lực”, cô giáo đưa ra các yếu tố khác nhau và hỏi mũi tên biểu diễn lực cho biết những thông tin nào về lực.', 'Revising “Representing forces”, the teacher lists features and asks what information a force arrow gives.'],
  
  'B41:sa:5': ['Khi quan sát quả bóng rơi từ trên cao xuống, Nam muốn vẽ mũi tên biểu diễn lực hút của Trái Đất lên quả bóng cho đúng phương và chiều.', 'Watching a ball fall, Nam wants to draw Earth’s pull on it with the right direction.'],
  'B42:tf:0': ['Trong giờ thực hành “Biến dạng của lò xo”, nhóm của Minh treo lần lượt các quả nặng vào đầu dưới lò xo và đo chiều dài của lò xo mỗi lần.', 'In the “Spring deformation” lesson, Minh’s group hangs weights on a spring one by one and measures its length each time.'],
  'B42:tf:1': ['Phòng thực hành có nhiều chiếc lực kế lò xo với giới hạn đo khác nhau. Trước khi đo, cô giáo cho các nhóm tìm hiểu cấu tạo và cách sử dụng lực kế.', 'The lab has spring balances with different ranges. Before measuring, groups study how they are made and used.'],
  'B42:tf:2': ['Nhiều đồ vật trong gia đình có thể biến dạng. Nhóm của Hoa làm thí nghiệm với lò xo, bóng cao su và đất nặn để so sánh sự biến dạng của chúng.', 'Many household objects can change shape. Hoa’s group experiments with a spring, a rubber ball and modelling clay to compare deformation.'],
  
  'B42:tf:4': ['Trong bài tập “Lò xo quanh em”, mỗi bạn tìm trong nhà những đồ vật có chứa lò xo và giải thích tác dụng của chúng.', 'In the task “Springs around us”, each pupil finds objects at home with springs or elastic parts and explains their use.'],
  
  
  'B42:sa:2': ['Sau khi đo độ dãn của lò xo với một quả nặng, nhóm của Nam dự đoán độ dãn khi treo thêm quả nặng giống hệt trước khi kiểm tra bằng thí nghiệm.', 'After measuring the extension with one weight, Nam’s group predicts the extension with an identical extra weight before testing.'],
  'B42:sa:3': ['Câu lạc bộ khoa học làm thí nghiệm kéo, bóp một số vật rồi thả tay ra và quan sát xem vật nào trở lại được hình dạng ban đầu.', 'The science club stretches or squeezes objects, lets go and watches which return to their original shape.'],
  'B42:sa:4': ['Nhóm của Lan dùng lò xo làm chiếc cân đơn giản. Biết độ dãn của lò xo khi treo một quả nặng nhỏ, nhóm cần tính chiều dài lò xo khi treo vật nặng hơn.', 'Lan’s group makes a simple scale with a spring. Knowing the extension for a small mass, they calculate the length for a heavier one.'],
  
  'B43:tf:0': ['Đi siêu thị cùng mẹ, Lan đọc thông tin in trên vỏ hộp sữa bột và thắc mắc con số ghi trên hộp cho biết điều gì về hộp sữa.', 'At the supermarket, Lan reads the label on a tin of powdered milk and wonders what the printed number tells her.'],
  'B43:tf:1': ['Xem phim tài liệu về hệ Mặt Trời, lớp 6A tìm hiểu vì sao các hành tinh quay quanh Mặt Trời và vì sao mọi vật trên Trái Đất đều rơi xuống đất.', 'Watching a documentary on the solar system, class 6A learns why planets orbit the Sun and why things fall to the ground.'],
  'B43:tf:2': ['Trong đợt khám sức khoẻ đầu năm, cô y tế ghi khối lượng của từng bạn vào sổ. Bình muốn tìm hiểu thêm về trọng lượng của cơ thể mình.', 'At the start-of-year health check, the nurse records each pupil’s mass. Binh wants to learn about his weight.'],
  'B43:tf:3': ['Trong cuộc thi “Nhà khoa học nhí”, một bạn đặt câu hỏi: nếu thả rơi quả bóng ở những nơi khác nhau trên Trái Đất thì quả bóng có rơi giống nhau không?', 'In the “Young scientist” contest, a pupil asks: if a ball is dropped in different places on Earth, does it fall the same way?'],
  'B43:tf:4': ['Nhiều người thường nói “Tôi nặng 45 cân” mà không phân biệt khối lượng với trọng lượng. Lớp 6B thảo luận để hiểu rõ hai đại lượng này.', 'People often say “I weigh 45 kilos” without distinguishing mass from weight. Class 6B discusses the two quantities.'],
  
  
  'B43:sa:2': ['Trong giờ thực hành, nhóm của Hà treo một túi đựng sỏi vào lực kế và đọc số chỉ. Hà muốn suy ra khối lượng của túi sỏi.', 'In the lab, Ha’s group hangs a bag of pebbles on a spring balance, reads it and wants to find the bag’s mass.'],
  
  'B43:sa:4': ['Trong buổi dã ngoại ở vườn dừa, các bạn quan sát nhiều hiện tượng xung quanh và cần chọn những hiện tượng xảy ra do lực hút của Trái Đất.', 'On a trip to a coconut garden, pupils observe many events and must choose those caused by Earth’s gravity.'],
  
  'B44:tf:0': ['Trong giờ thực hành “Lực ma sát”, mỗi nhóm dùng lực kế kéo một khúc gỗ chuyển động đều trên các mặt có độ nhám khác nhau và ghi lại số chỉ của lực kế.', 'In the “Friction” lesson, each group uses a spring balance to pull a wooden block steadily on surfaces of different roughness and records the readings.'],
  'B44:tf:1': ['Ma sát xuất hiện ở khắp nơi trong cuộc sống. Lớp 6B chia thành hai đội tranh luận: một đội nêu lợi ích, một đội nêu tác hại của lực ma sát.', 'Friction is everywhere. Class 6B splits into two teams to debate its benefits and harms.'],
  'B44:tf:2': ['Trực nhật cuối buổi, Hùng muốn kê lại bàn giáo viên cho thẳng hàng. Hùng dùng sức đẩy nhưng chiếc bàn nặng vẫn đứng yên tại chỗ.', 'Tidying up after class, Hung tries to straighten the teacher’s desk. He pushes but the heavy desk does not move.'],
  'B44:tf:3': ['Nhóm của Lan sưu tầm các cách người ta làm tăng hoặc giảm lực ma sát trong đời sống, như trên lốp xe, trục quay, đường trơn, để trình bày trước lớp.', 'Lan’s group collects ways people increase or reduce friction – on tyres, axles, slippery roads – to present to the class.'],
  
  
  'B44:sa:1': ['Lớp 6A làm bảng tin “Ma sát – bạn hay thù?”. Các nhóm cần chọn ra những trường hợp lực ma sát lớn giúp ích cho ta trong đời sống hằng ngày.', 'Class 6A makes a board “Friction – friend or foe?”. Groups must pick cases where friction is useful.'],
  'B44:sa:2': ['Bố của Minh là thợ sửa xe. Bố kể cho Minh nhiều cách làm giảm ma sát ở máy móc và xe cộ để chúng chạy êm, bền hơn.', 'Minh’s father is a mechanic. He tells Minh ways to reduce friction in machines and vehicles so they run smoothly and last longer.'],
  
  
  'B44:sa:5': ['Mùa mưa ở Huế kéo dài, đường đến trường thường trơn trượt. Ban an toàn giao thông của trường nhắc nhở học sinh những việc cần làm khi đi xe đạp.', 'Hue’s rainy season is long and roads to school are slippery. The school traffic-safety team reminds pupils what to do when cycling.'],
  'B45:tf:0': ['Câu lạc bộ khoa học tổ chức cuộc thi thiết kế thuyền đồ chơi chạy nhanh. Trước khi làm thuyền thật, nhóm của Minh làm thí nghiệm với thuyền giấy trong máng nước.', 'The science club holds a fast toy-boat design contest. Before building, Minh’s group tests paper boats in a water channel.'],
  'B45:tf:1': ['Trong giờ học bơi ở hồ bơi của thành phố, các bạn nhận thấy đi lại trong nước khó khăn hơn trên cạn rất nhiều và muốn tìm hiểu nguyên nhân.', 'During swimming lessons at the city pool, pupils notice that moving in water is much harder than on land and want to know why.'],
  'B45:tf:2': ['Nhóm của Lan sưu tầm hình ảnh tàu thuyền, đồ bơi, mái chèo, dù nhảy để tìm hiểu con người đã ứng dụng lực cản như thế nào trong đời sống.', 'Lan’s group collects pictures of boats, swimsuits, oars and parachutes to learn how people use drag in daily life.'],
  'B45:tf:3': ['Trong buổi học bơi, cô giáo cho các bạn khởi động bằng cách chạy bộ trên sân rồi chạy trong bể bơi và yêu cầu các bạn so sánh cảm giác.', 'At swimming class, pupils warm up by running on land and then in the pool, and compare how it feels.'],
  'B45:tf:4': ['Tham quan thuỷ cung, lớp 6B được ngắm nhiều loài cá và sinh vật biển. Các bạn chú ý đến hình dạng cơ thể giúp chúng bơi nhanh trong nước.', 'At the aquarium, class 6B admires many fish and sea creatures and notices the body shapes that help them swim fast.'],
  
  
  'B45:sa:2': ['Kĩ sư thiết kế tàu thuyền luôn tìm cách giảm lực cản để tiết kiệm nhiên liệu. Các bạn cần chọn những ứng dụng nhằm làm giảm lực cản của nước.', 'Boat engineers try to reduce drag to save fuel. Pupils must choose applications that reduce water drag.'],
  
  'B45:sa:4': ['Chuẩn bị cho cuộc thi thuyền đồ chơi của câu lạc bộ khoa học, nhóm của Hoa thảo luận các cách giúp thuyền chạy nhanh hơn trong nước.', 'For the science club toy-boat contest, Hoa’s group discusses ways to make the boat faster in water.'],
  
});

/* ---------- Chương IX. Năng lượng: Bài 46 – 51 ---------- */
Object.assign(BOI_CANH, {
  'B46:tf:0': ['Buổi sáng, Hà dậy sớm phụ mẹ nấu bữa sáng cho cả nhà. Trong lúc chờ nước sôi để luộc rau, Hà quan sát và suy nghĩ về năng lượng trong quá trình đun nấu.', 'In the morning Ha helps her mother cook breakfast. Waiting for the water to boil, she observes and thinks about energy in cooking.'],
  'B46:tf:1': ['Mỗi ngày, chúng ta sử dụng năng lượng cho học tập, đi lại, nấu ăn và vui chơi. Trong tiết học mở đầu chương “Năng lượng”, lớp 6A thảo luận về khái niệm năng lượng.', 'Every day we use energy to study, travel, cook and play. In the first lesson of the “Energy” chapter, class 6A discusses what energy is.'],
  
  'B46:tf:3': ['Để tìm hiểu mối liên hệ giữa lực và năng lượng, nhóm của Minh làm thí nghiệm với quả bóng và một khay cát ẩm đặt trên sàn lớp học.', 'To study the link between force and energy, Minh’s group experiments with a ball and a tray of damp sand on the classroom floor.'],
  'B46:tf:4': ['Nhóm của Lan sưu tầm hình ảnh về các hoạt động sử dụng năng lượng trong gia đình, trường học và thành phố Huế để làm bảng tin “Năng lượng quanh em”.', 'Lan’s group collects pictures of energy use at home, at school and in Hue for an “Energy around us” board.'],
  
  
  
  
  
  'B47:tf:0': ['Nhân dịp sinh nhật, Nam được tặng một chiếc xe đồ chơi chạy bằng pin. Khi bật công tắc, Nam thấy chiếc xe có nhiều hoạt động thú vị.', 'For his birthday, Nam gets a battery toy car. When he switches it on, it does several interesting things.'],
  'B47:tf:2': ['Trong trận đấu bóng đá của trường, Minh để ý quả bóng được sút mạnh sẽ bay xa và có thể làm rung lưới. Minh tìm hiểu về năng lượng của vật chuyển động.', 'In a school football match, Minh notices a hard-kicked ball flies far and shakes the net. He studies the energy of moving objects.'],
  'B47:tf:3': ['Buổi sáng của gia đình Lan bắt đầu với nhiều thiết bị điện. Lan quan sát và ghi lại các dạng năng lượng xuất hiện trong căn bếp nhà mình.', 'Lan’s family morning starts with many electrical appliances. Lan records the forms of energy in her kitchen.'],
  'B47:tf:4': ['Trong chuyến du lịch đến một thác nước đẹp, cả lớp được nghe giới thiệu về năng lượng của dòng nước chảy mạnh từ trên cao xuống.', 'On a trip to a beautiful waterfall, the class learns about the energy of water rushing down from a height.'],
  
  
  'B47:sa:2': ['Khi lập sơ đồ tư duy về hoá năng – năng lượng dự trữ trong chất, nhóm của Nam cần chọn ra những vật có chứa dạng năng lượng này.', 'Making a mind map of chemical energy stored in substances, Nam’s group must choose the objects that contain it.'],
  
  
  
  
  
  'B48:tf:2': ['Gia đình Lan có nhiều thiết bị điện như quạt, bóng đèn, bàn là, loa. Lan tìm hiểu điện năng được chuyển hoá thành những dạng năng lượng nào khi các thiết bị hoạt động.', 'Lan’s family has a fan, lamps, an iron and a speaker. She studies what forms of energy electricity becomes in each.'],
  'B48:tf:3': ['Tham quan nhà máy thuỷ điện A Lưới, lớp 6B được các kĩ sư giới thiệu quá trình tạo ra điện năng từ dòng nước trên hồ chứa.', 'Visiting the A Luoi hydropower plant, class 6B learns from engineers how electricity is made from reservoir water.'],
  'B48:tf:4': ['Trong giờ ra chơi, Minh thả một quả bóng cao su từ trên cao xuống sàn và theo dõi độ cao quả bóng nảy lên sau mỗi lần chạm sàn.', 'At break, Minh drops a rubber ball onto the floor and watches how high it bounces each time.'],
  
  
  
  'B48:sa:3': ['Mùa đông ở Huế lạnh và mưa nhiều, gia đình Hoa dùng nhiều thiết bị điện. Hoa cần chọn ra những thiết bị chủ yếu biến điện năng thành nhiệt năng.', 'Hue winters are cold and rainy, and Hoa’s family uses many appliances. Hoa must choose those that mainly turn electricity into heat.'],
  
  
  'B49:tf:0': ['Gia đình Minh muốn thay bóng đèn trong nhà để tiết kiệm điện. Minh tìm hiểu thông tin so sánh hiệu quả chiếu sáng của ba loại bóng đèn phổ biến.', 'Minh’s family wants to change light bulbs to save electricity. Minh compares the lighting efficiency of three common bulbs.'],
  
  
  
  'B49:tf:4': ['Trong giờ thể dục, sau vài vòng chạy quanh sân trường, Lan thấy người nóng lên, mặt đỏ và mồ hôi chảy nhiều. Lan tìm hiểu năng lượng của cơ thể đã đi đâu.', 'In PE, after a few laps, Lan feels hot, red-faced and sweaty. She wonders where her body’s energy went.'],
  
  
  
  
  'B49:sa:4': ['Câu lạc bộ “Học sinh tiết kiệm năng lượng” của trường đưa ra một số đề xuất. Các bạn cần chọn những việc làm giúp giảm năng lượng hao phí.', 'The school “Energy-saving pupils” club makes suggestions. Members must choose actions that reduce wasted energy.'],
  
  'B50:tf:0': ['Trường vừa lắp tấm pin mặt trời trên mái nhà thư viện. Nhóm của em được giao theo dõi lượng điện tạo ra ở các thời điểm khác nhau trong ngày.', 'The school has installed solar panels on the library roof. Our group monitors how much electricity they produce at different times of day.'],
  
  'B50:tf:2': ['Trong buổi thảo luận về sản xuất điện, nhóm của Hà so sánh một nhà máy nhiệt điện chạy bằng than với một cánh đồng điện gió ven biển.', 'Discussing electricity production, Ha’s group compares a coal power plant with a coastal wind farm.'],
  'B50:tf:3': ['Gia đình Minh đang dùng bình nóng lạnh chạy điện và tiền điện mỗi tháng khá cao. Minh tìm hiểu một giải pháp sử dụng năng lượng sạch để đề xuất với bố mẹ.', 'Minh’s family uses an electric water heater and pays a high bill. He researches a clean-energy solution to suggest to his parents.'],
  'B50:tf:4': ['Than đá, dầu mỏ và khí tự nhiên đã giúp phát triển nền công nghiệp. Lớp 6B tìm hiểu những hạn chế của các nguồn năng lượng này.', 'Coal, oil and natural gas have powered industry. Class 6B studies the drawbacks of these sources.'],
  
  'B50:sa:1': ['Trong dự án “Thành phố xanh”, nhóm của Lan liệt kê các nguồn năng lượng có thể dùng cho thành phố Huế và cần chọn ra các nguồn tái tạo.', 'In a “Green city” project, Lan’s group lists energy sources for Hue and must pick the renewable ones.'],
  
  'B50:sa:3': ['Khi viết bài thuyết trình vận động sử dụng năng lượng tái tạo, nhóm của Hoa cần chọn đúng những ưu điểm của nguồn năng lượng này.', 'Writing a talk promoting renewable energy, Hoa’s group must choose its true advantages.'],
  
  
  'B51:tf:0': ['Hưởng ứng phong trào “Gia đình tiết kiệm điện”, Hà kiểm tra ngôi nhà của mình vào buổi trưa và ghi lại tình trạng sử dụng các thiết bị điện.', 'Joining the “Energy-saving family” campaign, Ha checks her house at noon and records how appliances are being used.'],
  'B51:tf:1': ['Tiết kiệm năng lượng bắt đầu từ những thói quen nhỏ hằng ngày. Lớp 6A thảo luận và đánh giá một số thói quen của các bạn trong lớp.', 'Saving energy starts with small daily habits. Class 6A discusses and evaluates some classmates’ habits.'],
  'B51:tf:2': ['Giá xăng tăng cao và khói xe làm ô nhiễm không khí. Nhóm của Minh đề xuất các cách tiết kiệm nhiên liệu khi đi lại trong thành phố.', 'Fuel prices are high and exhaust pollutes the air. Minh’s group suggests ways to save fuel when travelling in the city.'],
  'B51:tf:3': ['Trong buổi chào cờ đầu tuần, đại diện Liên đội phát động phong trào tiết kiệm năng lượng và nêu lợi ích của việc làm này.', 'At the Monday assembly, the Pioneer team launches an energy-saving campaign and explains its benefits.'],
  'B51:tf:4': ['Ở nhà, Lan thường phụ mẹ nấu cơm, nấu canh. Mẹ chỉ cho Lan một số mẹo đun nấu giúp tiết kiệm gas và điện mỗi ngày.', 'At home Lan helps cook rice and soup. Mum shows her tips to save gas and electricity every day.'],
  
  'B51:sa:1': ['Hoá đơn tiền điện tháng này của nhà Nam tăng cao. Cả nhà họp bàn và liệt kê một số việc làm, Nam cần chọn ra những việc giúp tiết kiệm điện.', 'Nam’s electricity bill is high this month. The family lists some actions and Nam must choose those that save electricity.'],
  
  'B51:sa:3': ['Bếp ăn bán trú của trường nấu cơm cho hàng trăm học sinh mỗi ngày. Cô cấp dưỡng cần chọn những cách đun nấu giúp tiết kiệm nhiên liệu.', 'The school kitchen cooks for hundreds of pupils daily. The cook must choose cooking methods that save fuel.'],
  
});

/* ---------- Chương X. Trái Đất và bầu trời: Bài 52 – 55 ---------- */
Object.assign(BOI_CANH, {
  
  'B52:tf:1': ['Câu lạc bộ thiên văn nhỏ của trường tổ chức buổi ngắm sao trên sân thượng. Các bạn được giới thiệu về những vật thể tồn tại trong không gian vũ trụ.', 'The school astronomy club holds a stargazing evening on the roof and introduces the objects found in space.'],
  'B52:tf:2': ['Hằng ngày, chúng ta thấy ngày và đêm luân phiên nhau, Mặt Trời mọc rồi lặn. Lớp 6B dùng quả địa cầu và đèn bàn để tìm hiểu nguyên nhân của hiện tượng này.', 'Every day we see day and night alternate and the Sun rise and set. Class 6B uses a globe and a lamp to find out why.'],
  
  'B52:tf:4': ['Đứng trên Trái Đất, ta thấy Mặt Trời như đang di chuyển trên bầu trời từ sáng đến chiều. Nhóm của Minh thảo luận xem đó có phải là chuyển động thật của Mặt Trời không.', 'From Earth, the Sun seems to move across the sky. Minh’s group discusses whether this is the Sun’s real motion.'],
  
  'B52:sa:1': ['Ngày và đêm luân phiên nhau đều đặn mỗi ngày. Khi làm mô hình Trái Đất tự quay, nhóm của Hà cần biết thời gian Trái Đất quay hết một vòng quanh trục.', 'Day and night alternate regularly. Making a model of Earth’s rotation, Ha’s group needs the time of one full turn.'],
  
  'B52:sa:3': ['Trong buổi ngắm sao, các bạn thấy nhiều thiên thể sáng trên bầu trời. Hướng dẫn viên giải thích không phải thiên thể nào cũng tự phát ra ánh sáng.', 'At the stargazing evening, pupils see many bright objects. The guide explains that not all of them give out their own light.'],
  
  
  'B53:tf:0': ['Trong một tháng âm lịch, nhóm của em được giao quan sát Mặt Trăng vào buổi tối ở những ngày khác nhau, vẽ lại hình dạng và ghi vào nhật kí thiên văn.', 'Over a lunar month, our group observes the Moon on different evenings, draws its shape and records it in an astronomy diary.'],
  'B53:tf:1': ['Đêm Trung thu, các bạn rước đèn và ngắm trăng sáng trên bầu trời. Lớp 6A tìm hiểu những điều thú vị về Mặt Trăng – vệ tinh tự nhiên của Trái Đất.', 'On Mid-Autumn night, children parade lanterns and admire the bright Moon. Class 6A learns interesting facts about Earth’s natural satellite.'],
  'B53:tf:2': ['Ông bà ta thường dựa vào hình dạng Mặt Trăng để tính ngày âm lịch. Nhóm của Hoa tìm hiểu về chu kì thay đổi hình dạng nhìn thấy của Mặt Trăng.', 'Our grandparents used the Moon’s shape to count lunar days. Hoa’s group studies the cycle of the Moon’s visible shapes.'],
  'B53:tf:3': ['Để giải thích vì sao hình dạng Mặt Trăng thay đổi, nhóm của Minh làm mô hình trong phòng tối với đèn pin, quả bóng và một bạn đứng ở giữa.', 'To explain the Moon’s changing shape, Minh’s group builds a model in a dark room with a torch, a ball and a pupil in the middle.'],
  'B53:tf:4': ['Cô giáo chiếu ảnh chụp Mặt Trăng ở nhiều ngày khác nhau trong tháng và yêu cầu cả lớp nhận xét về các pha của Mặt Trăng.', 'The teacher shows photos of the Moon on different days of the month and asks the class to comment on its phases.'],
  
  
  
  
  
  
  
  'B54:tf:1': ['Xem phim tài liệu “Hành trình khám phá hệ Mặt Trời”, lớp 6B tìm hiểu về các thành viên trong gia đình của Mặt Trời.', 'Watching “Exploring the solar system”, class 6B learns about the members of the Sun’s family.'],
  
  'B54:tf:3': ['Khoảng cách giữa các hành tinh rất lớn nên các nhà thiên văn dùng một đơn vị đo riêng. Nhóm của Nam tìm hiểu về đơn vị thiên văn.', 'Distances between planets are huge, so astronomers use a special unit. Nam’s group studies the astronomical unit.'],
  'B54:tf:4': ['Một buổi tối trời quang, Hoa cùng bố lên sân thượng ngắm sao. Bố chỉ cho Hoa một vài hành tinh có thể nhìn thấy bằng mắt thường.', 'On a clear evening, Hoa and her father stargaze from the roof. He shows her some planets visible to the naked eye.'],
  
  
  
  
  'B54:sa:4': ['Tàu thăm dò vũ trụ phải bay rất lâu mới đến được Mộc tinh. Nhóm của Nam muốn đổi khoảng cách từ Mặt Trời đến Mộc tinh sang đơn vị quen thuộc hơn.', 'Space probes take a long time to reach Jupiter. Nam’s group converts the Sun–Jupiter distance into a more familiar unit.'],
  'B54:sa:5': ['Trong trò chơi “Xếp hàng quanh Mặt Trời”, mỗi bạn đóng vai một hành tinh. Cô giáo hỏi những bạn nào phải đứng gần Mặt Trời hơn bạn đóng vai Hoả tinh.', 'In the game “Line up around the Sun”, each pupil plays a planet. Which planets must stand closer to the Sun than Mars?'],
  'B55:tf:0': ['Những đêm hè trời quang, ở vùng quê ta có thể thấy một dải sáng mờ vắt ngang bầu trời mà ông bà gọi là “sông Ngân”. Lớp 6A tìm hiểu về dải sáng này.', 'On clear summer nights in the countryside, a faint band of light crosses the sky, called the “Silver River” by our grandparents. Class 6A studies it.'],
  
  'B55:tf:2': ['Dịp hè, Minh về quê ngoại ở vùng núi A Lưới. Buổi tối không có đèn đường, Minh rất ngạc nhiên khi thấy bầu trời đầy sao.', 'In summer, Minh visits his grandparents in mountainous A Luoi. With no street lights, he is amazed by the star-filled sky.'],
  'B55:tf:3': ['Trong buổi sinh hoạt câu lạc bộ thiên văn, các bạn thảo luận về “địa chỉ” của Trái Đất trong vũ trụ: Trái Đất nằm ở đâu trong hệ Mặt Trời, trong Ngân Hà.', 'At the astronomy club, members discuss Earth’s “address” in the Universe: where it is in the solar system and in the Milky Way.'],
  
  
  
  
  
  
  
});

/* ---------- Câu bổ sung để đủ độ dài tối thiểu (2 dòng A4) ---------- */
Object.assign(BC_THEM, {
  'B3:tf:1': ["Ông dặn Lan phải giữ kính cẩn thận vì mặt kính rất dễ trầy xước.", "Grandfather tells her to handle it carefully because the lens scratches easily."],
  'B16:sa:5': ["Ảnh được chụp sau khi các cốc đã để yên khoảng 10 phút.", "The photos are taken after the cups stand for about 10 minutes."],
  'B17:tf:3': ["Đội nào tách được nhanh và sạch nhất sẽ giành chiến thắng.", "The team that separates fastest and most cleanly wins."],
  'B18:tf:1': ["Mỗi bạn đưa ra một ý kiến và cả nhóm cùng kiểm tra lại trong sách.", "Each gives an opinion and the group checks it in the textbook."],
  
  'B19:tf:0': ["Bảng so sánh được treo ở góc học tập để cả lớp cùng góp ý.", "The table is put up at the study corner for the class to comment on."],
  'B19:tf:2': ["Mỗi thành phần của tế bào được ví với một bộ phận của nhà trường.", "Each cell part is compared with a part of the school."],
  
  
  
  'B22:tf:2': ["Bảng được trình bày trước lớp để các nhóm khác nhận xét.", "The table is presented so other groups can comment."],
  
  'B23:tf:2': ["Cô giáo yêu cầu mỗi nhóm ghi kết quả vào phiếu học tập. Sau đó, các nhóm đổi phiếu để kiểm tra chéo.", "Each group records results on a worksheet, then swaps to cross-check."],
  
  
  
  
  
  
  'B25:tf:1': ["Mỗi giới được trang trí bằng hình ảnh các sinh vật đại diện.", "Each kingdom is decorated with pictures of typical organisms."],
  'B25:tf:3': ["Hai bạn ghi lại các ý kiến vào sổ để trao đổi với cô giáo.", "They write their ideas down to discuss with the teacher."],
  
  
  
  'B27:tf:1': ["Mỗi nhóm cần đưa ra ví dụ cụ thể trong đời sống hằng ngày.", "Each group must give concrete everyday examples."],
  'B27:tf:2': ["Lớp 6B đọc tờ rơi và thảo luận để tuyên truyền với gia đình. Các bạn ghi lại những việc nên làm và không nên làm.", "Class 6B reads the leaflet, discusses it and notes the do’s and don’ts to share with their families."],
  
  'B29:tf:0': ["Các bạn dùng hình ảnh và mô hình để minh hoạ cho bài thuyết trình. Cả lớp lắng nghe và đặt câu hỏi cho nhóm.", "They use pictures and models, and the class listens and asks questions."],
  'B29:tf:2': ["Các bạn ghi lại những biện pháp vẫn còn hữu ích hôm nay.", "They note the measures still useful today."],
  'B29:tf:3': ["Hoa chia sẻ điều này với cả lớp trong giờ học.", "Hoa shares this with the class."],
  'B29:tf:4': ["Các bạn so sánh hình dạng của chúng với tế bào đã học.", "Pupils compare their shapes with the cells they have studied."],
  
  
  'B30:tf:1': ["Các bạn đọc tài liệu của trạm y tế và ghi lại thông tin quan trọng.", "They read health-station materials and note the key facts."],
  'B30:tf:2': ["Cô nhấn mạnh thói quen ăn chín, uống sôi và rửa tay sạch sẽ.", "She stresses eating cooked food, drinking boiled water and washing hands."],
  'B30:tf:3': ["Bảng tin sẽ được giới thiệu trong giờ sinh hoạt lớp.", "The board will be presented in class meeting."],
  
  'B32:tf:0': ["Lan dùng kính lúp để nhìn rõ hơn những phần nhỏ của cây nấm.", "Lan uses a magnifying glass to see the small parts better."],
  'B32:tf:1': ["Mỗi bạn trong nhóm phụ trách tìm hiểu một nội dung. Sau đó cả nhóm tổng hợp lại để trình bày.", "Each member studies one topic, then the group puts it all together."],
  'B32:tf:3': ["Các bạn đưa ra ví dụ về nấm gây hại mà mình đã gặp. Cô giáo bổ sung thêm một số thông tin.", "Pupils give examples they have seen and the teacher adds information."],
  'B32:tf:4': ["Nam hỏi cô giáo và tìm câu trả lời trong sách. Nam ghi lại điểm giống và khác nhau của chúng.", "He asks the teacher, checks the textbook and notes similarities and differences."],
  
  'B32:sa:1': ["Hà ghi số thứ tự của phần đó vào phiếu học tập.", "Ha writes the number of that part on her worksheet."],
  'B32:sa:4': ["Cô dặn các bạn giữ da luôn khô thoáng, sạch sẽ.", "She advises keeping skin clean and dry."],
  'B34:tf:1': ["Các bạn chụp ảnh và ghi chú lại để làm bài thu hoạch. Về lớp, các nhóm chia sẻ những điều đã học được.", "They take photos and notes for a report and share what they learned back in class."],
  'B34:tf:2': ["Mỗi bạn nêu một lợi ích của cây xanh mà mình biết. Cô giáo tổng hợp các ý kiến lên bảng.", "Each pupil names one benefit of plants and the teacher lists them on the board."],
  'B34:tf:4': ["Khoá lưỡng phân được thử với các cây có trong vườn trường.", "The key is tested on plants in the school garden."],
  
  'B36:tf:1': ["Hoa ghi chép và vẽ hình các con vật vào sổ tay khoa học.", "She records and draws the animals in her science notebook."],
  'B36:tf:2': ["Mỗi nhóm phỏng vấn người thân về vật nuôi, cây trồng và các loài vật gây hại ở địa phương. Kết quả được trình bày trước lớp.", "Each group interviews relatives about local livestock, pests and wild animals and reports to the class."],
  
  
  
  
  
  'B38:tf:4': ["Mỗi nhóm trình bày ý kiến trước lớp và cùng nhau thảo luận.", "Each group presents its ideas and the class discusses them."],
  
  
  'B40:tf:1': ["Mỗi nhóm ghi lại các ví dụ vào bảng phụ.", "Each group writes examples on a board."],
  'B40:tf:2': ["Các hình ảnh được dán vào bảng phân loại.", "The pictures are stuck on a sorting chart."],
  'B40:tf:3': ["Các nhóm ghi lại nhận xét vào phiếu học tập.", "Groups write their observations on a worksheet."],
  'B41:tf:1': ["Mỗi bạn vẽ thử một mũi tên rồi trao đổi với bạn bên cạnh.", "Each pupil draws an arrow and discusses it with a partner."],
  
  'B42:tf:1': ["Các nhóm được hướng dẫn chọn lực kế phù hợp với lực cần đo.", "Groups learn to choose a spring balance suited to the force."],
  'B42:tf:2': ["Các bạn quan sát hình dạng của vật sau khi thôi tác dụng lực.", "They observe the object’s shape after the force is removed."],
  'B42:tf:4': ["Các bạn chụp ảnh và mang đến lớp để giới thiệu.", "Pupils photograph them to show the class."],
  
  'B43:tf:0': ["Mẹ giải thích một chút và gợi ý Lan tìm hiểu thêm trong bài học. Lan ghi lại thông tin để hỏi cô giáo.", "Mum explains briefly and suggests she checks the lesson; Lan notes it to ask her teacher."],
  'B43:tf:1': ["Các bạn ghi lại những điều thú vị để trao đổi trong giờ học. Cô giáo giải đáp các thắc mắc của cả lớp.", "Pupils note interesting facts to discuss, and the teacher answers their questions."],
  'B43:tf:4': ["Các bạn đưa ra nhiều ví dụ trong đời sống.", "Pupils give many everyday examples."],
  
  'B43:sa:2': ["Cô giáo yêu cầu Hà giải thích cách tính.", "The teacher asks Ha to explain her method."],
  'B44:tf:1': ["Cả lớp lắng nghe và nhận xét ý kiến của mỗi đội. Cô giáo đóng vai trọng tài.", "The class listens and comments, with the teacher as referee."],
  'B44:tf:2': ["Hùng thắc mắc vì sao lại như vậy.", "Hung wonders why."],
  'B44:tf:3': ["Mỗi ví dụ đều có hình minh hoạ.", "Each example has a picture."],
  
  'B45:tf:1': ["Thầy dạy bơi giải thích cho các bạn hiện tượng này. Các bạn ghi nhớ để vận dụng khi tập bơi.", "The swimming coach explains this, and pupils remember it for their training."],
  'B45:tf:2': ["Mỗi ví dụ được ghi chú về tác dụng của lực cản. Các hình ảnh được dán lên bảng tin của lớp.", "Each example is noted with the effect of drag and posted on the class board."],
  'B45:tf:4': ["Các bạn chụp ảnh để so sánh hình dạng cơ thể.", "Pupils take photos to compare body shapes."],
  'B46:tf:1': ["Mỗi bạn nêu một ví dụ về sử dụng năng lượng.", "Each pupil gives an example of energy use."],
  'B46:tf:4': ["Bảng tin được trưng bày ở hành lang của trường.", "The board is displayed in the school corridor."],
  
  
  'B47:tf:2': ["Minh hỏi thầy giáo dạy thể dục và cô giáo dạy khoa học.", "Minh asks the PE and science teachers."],
  'B47:tf:4': ["Các bạn chụp ảnh và ghi chép để viết bài thu hoạch. Về lớp, cả nhóm trình bày lại những điều đã học.", "They take photos and notes for a report and present what they learned."],
  
  
  
  
  
  
  
  'B50:tf:2': ["Các bạn so sánh ưu điểm và hạn chế của mỗi loại.", "They compare the pros and cons of each."],
  'B50:tf:4': ["Các nhóm tìm thông tin trên sách báo và internet. Kết quả được tổng hợp vào bảng so sánh.", "Groups look for information in books and online and compile it in a table."],
  
  'B51:tf:1': ["Mỗi bạn tự đánh giá thói quen của mình.", "Each pupil assesses their own habits."],
  'B51:tf:2': ["Các đề xuất được ghi lên bảng để cả lớp nhận xét.", "The suggestions are written on the board for comments."],
  'B51:tf:3': ["Mỗi lớp cam kết thực hiện các việc làm cụ thể. Lớp 6A đưa ra cam kết của mình trước toàn trường.", "Each class commits to concrete actions; 6A announces its pledge to the school."],
  'B51:tf:4': ["Lan ghi lại các mẹo vào sổ tay để thực hành hằng ngày. Lan còn chia sẻ những mẹo này với các bạn trong lớp.", "Lan writes the tips in her notebook to practise daily and shares them with classmates."],
  
  'B52:tf:1': ["Các bạn được ngắm sao bằng ống nhòm và kính thiên văn nhỏ.", "Pupils look through binoculars and a small telescope."],
  'B52:tf:2': ["Các nhóm ghi lại kết quả quan sát.", "Groups record their observations."],
  
  
  'B53:tf:1': ["Các bạn đặt nhiều câu hỏi thú vị về Mặt Trăng. Cô giáo cùng cả lớp tìm câu trả lời trong sách.", "Pupils ask many interesting questions, and the class looks for answers with the teacher."],
  'B53:tf:2': ["Các bạn so sánh tờ lịch âm với hình dạng Mặt Trăng.", "They compare the lunar calendar with the Moon’s shape."],
  'B53:tf:4': ["Các ảnh được sắp xếp theo thứ tự ngày chụp. Các bạn quan sát và mô tả sự thay đổi hình dạng của Mặt Trăng.", "The photos are in date order; pupils describe how the Moon’s shape changes."],
  
  
  'B54:tf:1': ["Sau khi xem phim, các bạn ghi lại những thông tin quan trọng về Mặt Trời, các hành tinh và vệ tinh. Mỗi nhóm trình bày một phần trước lớp.", "After the film, pupils note key facts about the Sun, planets and moons, and each group presents a part."],
  
  'B54:tf:3': ["Nhóm trình bày kết quả tìm hiểu trước lớp. Cả lớp cùng đặt câu hỏi cho nhóm.", "The group presents its findings and answers questions."],
  'B54:tf:4': ["Hoa ghi lại những gì quan sát được vào sổ tay.", "Hoa records what she sees in her notebook."],
  
  
  
  'B55:tf:0': ["Các bạn tìm hiểu bản chất khoa học của dải sáng đó.", "Pupils study what the band really is."],
  
  'B55:tf:2': ["Minh hỏi ông về dải sáng mờ trên bầu trời.", "Minh asks his grandfather about the faint band in the sky."],
  'B55:tf:3': ["Mỗi bạn viết “địa chỉ” đó vào sổ.", "Each writes the “address” in a notebook."],
  
});

/* (BC_THEM được khai báo ở cuối file) */
/* Áp dụng ngay khi nạp (file này được nạp SAU các file chuongN/du-lieu.js) */
apDungBoiCanh();
