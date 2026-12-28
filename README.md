# Phòng học đa năng KHTN 6

© 2026 Nhóm tác giả: Nguyễn Văn Cần (THCS Thanh Thủy), Phạm Văn Giáp (THCS Phú Hồ), Trần Thị Diễm Thùy (THCS Kim Trà).  
Cộng tác viên nội dung: NGƯT. ThS. Lê Thanh Sơn (Vật lí), NGƯT. ThS. Nguyễn Thị Ánh Hà (Vật lí), ThS. Huỳnh Thị Thanh Hương (Sinh học), Trương Khôi Nguyên, Hồ Đức Thắng, Cử nhân Nguyễn Thịnh (Sinh học), Ths. Phan Văn Công (Hoá học); Phùng Hữu Kim Quân (Tin học); Ths Lê Văn Quý (Sinh học); Trần Duy Chung (Tin học).
Phê duyệt ngôn ngữ: ThS. Dương Thị Thu Hằng (Tiếng Anh), ThS. Nguyễn Văn Cần (Tiếng Pháp).
Trường THCS Thanh Thủy – Thành phố Huế

Phần mềm gồm nhiều file nhỏ, file nào cũng mở và sửa được trực tiếp trên GitHub
(bấm vào file → biểu tượng ✏️ **Edit this file** → sửa → **Commit changes**).
Sau 1–2 phút, trang GitHub Pages tự cập nhật.

## Cấu trúc thư mục

| File / thư mục | Nội dung | Có nên sửa? |
|---|---|---|
| `index.html` | Trang chủ: khung giao diện, nạp các file khác | Ít khi |
| `js/cau-hinh.js` | **Cấu hình**: Firebase, thời gian làm bài, số giây được rời màn hình, địa chỉ web | ✅ Quản trị sửa |
| `js/danh-sach-chuong.js` | **Danh sách chương** hiển thị trên trang chủ | ✅ Khi thêm chương |
| `js/tro-choi.js` | Trò chơi ô chữ (dữ liệu ô chữ nằm cuối mỗi `chuongN/du-lieu.js`, mục `OCHU[N]`) | Người lập trình |
| `huong-dan-giao-vien.html`, `huong-dan/` | **Bản hướng dẫn cho giáo viên** (đăng ký, đăng nhập, danh sách, xem điểm, Excel, thẻ, phiếu tô) và ảnh minh hoạ | ✅ |
| `js/huong-dan.js` | Nội dung **hướng dẫn** hiện ở đầu mỗi thẻ trong 🔐 Quản trị | ✅ |
| `js/boi-canh.js` | **Bối cảnh thực tiễn** ghép trước câu đúng sai / trả lời ngắn (khoá `B5:tf:0` = Bài 5, câu đúng sai đầu tiên) | ✅ Giáo viên sửa |
| `chuong1/du-lieu.js` … | Tên bài, hình minh hoạ, **ngân hàng câu hỏi** (kiểm tra + luyện tập) của từng chương | ✅ Giáo viên sửa |
| `chuong1/bai5.html` … | **Phòng thí nghiệm ảo** của từng bài (mỗi bài một file) | ✅ |
| `css/app.css` | Màu sắc, kiểu chữ | Khi cần |
| `css/ptn-chung.css`, `js/ptn-chung.js` | Bộ "khối lắp ghép" dùng chung cho phòng thí nghiệm ảo: kính hiển vi/kính lúp ảo, khám phá hình, sắp xếp, phân loại, ghép đôi, khoá lưỡng phân, đồ thị | Ít khi |
| `js/ma-du-thi.js` | **Mã làm bài theo lớp** chống thi hộ (tạo mã, in phiếu, kiểm tra khi vào thi) | Người lập trình |
| `js/hinh-ve.js` | Hình vẽ minh hoạ câu hỏi (kí hiệu cảnh báo, kính lúp, tế bào, lực, Mặt Trăng…) | Người lập trình |
| `js/thu-vien.js`, `js/tim-kiem.js`, `js/de-giao-vien.js`, `js/lop-tuong-tac.js`, `js/thanh-pho.js`, `js/ung-dung.js` | Mã chương trình | Người lập trình |
| `lib/` | Bộ đọc PDF (pdf.js) | Không sửa |
| `manifest.webmanifest`, `sw.js`, `icon-*.png` | Cài app "Chấm thẻ" trên điện thoại | Không sửa |
| `firestore.rules` | Luật bảo mật dán vào Firebase → Firestore → Rules | Khi đổi email quản trị |

## Thêm một chương mới (ví dụ Chương 4)

1. Trên GitHub: **Add file → Create new file**, gõ tên `chuong4/du-lieu.js`.
   Sao chép nội dung `chuong3/du-lieu.js` vào rồi sửa: `so: 4`, `thuMuc: 'chuong4'`, tên chương, danh sách bài
   (`id: 'B16'`, `lab: 'bai16.html'` …) và ngân hàng câu hỏi `BANKS.B16 = { mc: […], tf: […], sa: […] }`.
2. Tải lên các file thí nghiệm `chuong4/bai16.html`, `chuong4/bai17.html` … (mỗi bài một file HTML độc lập).
3. Mở `js/danh-sach-chuong.js`, thêm dòng `'chuong4',` vào danh sách → Commit.
4. Mở `index.html`, đổi số trong dòng `var V = '?v=…'` (ví dụ thêm ngày hôm nay) để máy học sinh tải bản mới.

Mỗi chương có sẵn bài **Kiểm tra tổng hợp chương** (trộn câu từ các bài trong chương, đủ 3 phần theo CV 7991).

## Quy ước ngân hàng câu hỏi (trong `chuongN/du-lieu.js`)

- Mỗi đoạn chữ viết 3 ngôn ngữ: `L('tiếng Việt', 'English', 'Français')`.
- **Phần I – nhiều lựa chọn** (`mc`): phương án **đầu tiên** là đáp án đúng; phần mềm tự xáo trộn khi thi.
- **Phần II – đúng/sai** (`tf`): `ctx` là câu dẫn; `s` gồm 4 ý `[L(mệnh đề), true/false, 'B'|'H'|'V', L(giải thích)]`.
- **Phần III – trả lời ngắn** (`sa`): `type: 'num'` (một số) hoặc `'set'` (dãy số tăng dần); `a` tối đa 4 kí tự.
- **Luyện tập** (chỉ hiện ở chế độ Luyện tập): `mt` ghép đôi · `fl` điền khuyết (`___` là chỗ trống, nhiều cách viết đúng cách nhau bằng `|`; thêm `bank` để cho sẵn danh sách từ) · `ms` nhiều đáp án đúng · `od` sắp xếp thứ tự (viết các mục theo đúng thứ tự) · `cl` phân loại · `hs` chỉ ra trên hình (`pts` toạ độ các điểm chạm, `a` điểm đúng) · `ds` tình huống/dữ liệu (`ctx` đoạn thông tin hoặc bảng, `sub` các câu hỏi, phương án đầu tiên đúng).
- **Ô chữ**: `OCHU[N] = { tuKhoa, goiY, hang: [[đáp án, gợi ý], …] }` – đáp án IN HOA, không dấu, viết liền; hàng thứ i chứa chữ cái thứ i của từ khoá.
- `lv`: mức độ `B` (Biết), `H` (Hiểu), `V` (Vận dụng). `img: { k: 'tên_hình' }` để gắn hình; thêm `video: true` cho hình động.

## Mở thử trên máy tính

Nháy đúp `index.html` là chạy (không cần mạng, trừ chế độ thành phố cần Firebase).

## Thẻ tương tác theo lớp (khuyên dùng)

- 🔐 Quản trị → 🪪 **Lớp học tương tác** → **Thẻ tương tác theo lớp**.
- Tải danh sách từng lớp theo mẫu **STT, Họ và tên, SBD (= STT), Lớp, Trường** (hoặc lấy từ danh sách của phần mềm).
- In **thẻ trống số 1 → 50** (không ghi tên, dùng chung mọi lớp); dưới mỗi thẻ có **bảng mã hàng – cột** cho câu trả lời ngắn. Học sinh **STT n** giữ **thẻ số n**.
- Khi tạo phiên, danh sách học sinh được **chốt vào phiên** (`s.hs`) và gửi kèm cho điện thoại (link/QR hoặc Firebase) → tên, SBD, điểm luôn khớp đúng thẻ.

## Thẻ trả lời A–B–C–D theo khối (thẻ tương tác nhiều lớp)

- Mỗi khối (6, 7, 8, 9) có bộ thẻ riêng, tối đa **1000 thẻ/khối** (`CARD.MAXID` trong `js/lop-tuong-tac.js`). Góc thẻ ghi `K6·25` = khối 6, thẻ số 25. Thẻ số 1–400 có hình giống hệt bản cũ.
- Khối lấy từ con số đầu tiên trong cột Lớp (`6/11`, `6A11` → khối 6).
- Danh sách học sinh có cột **Số thẻ** (không bắt buộc). Còn trống thì phần mềm tự cấp; khi tải danh sách mới, em đã có số (cùng họ tên + SBD + khối) giữ số cũ, em mới nhận số kế tiếp của khối.
- Phiên chấm chọn một lớp hoặc cả khối.

## Bảo mật

- Mã nguồn công khai trên GitHub nên **không chứa mật khẩu hay mã băm mặc định**.
- Chế độ một máy: vào 🔐 Quản trị bằng mật khẩu vòng ngoài dùng chung (mã nguồn chỉ có mã băm PBKDF2-SHA256 có muối); mật khẩu cấp cao do giáo viên tự đặt cho máy đó. Mật khẩu chỉ bảo vệ dữ liệu trên chính máy đó.
- Chế độ thành phố: quyền do tài khoản giáo viên Firebase và **luật bảo mật Firestore** quyết định. Sau khi cập nhật phần mềm, quản trị tổng sao chép lại luật bảo mật (🔐 Quản trị → Kết nối Firebase → 📋 Sao chép luật) và dán vào Firebase Console → Firestore → Rules → Publish.
- `apiKey` của Firebase trong `js/cau-hinh.js` là mã định danh công khai, không phải mật khẩu.

## Nội dung theo chương (SGK KHTN 6)

| Thư mục | Chương | Bài có phòng thí nghiệm ảo |
|---|---|---|
| `chuong0` | Mở đầu | 1 – 4 |
| `chuong1` | I. Các phép đo | 5 – 8 |
| `chuong2` | II. Chất quanh ta | 9 – 11 |
| `chuong3` | III. Vật liệu, nguyên liệu, nhiên liệu, lương thực – thực phẩm | 12 – 15 |
| `chuong4` | IV. Hỗn hợp. Tách chất | 16 – 17 |
| `chuong5` | V. Tế bào | 18 – 21 |
| `chuong6` | VI. Từ tế bào đến cơ thể | 22 – 24 |
| `chuong7` | VII. Đa dạng thế giới sống (bài thực hành gộp với bài lí thuyết) | 25–26, 27–28, 29, 30–31, 32–33, 34–35, 36–37, 38–39 |
| `chuong8` | VIII. Lực trong đời sống | 40 – 45 |
| `chuong9` | IX. Năng lượng | 46 – 51 |
| `chuong10` | X. Trái Đất và bầu trời | 52 – 55 |

## Mã làm bài theo lớp – chống thi hộ

> Từ 26/12/2026 học sinh **không phải nhập mã** khi vào bài Kiểm tra, mọi bài đều tính điểm. Phần dưới mô tả cách dùng trước đó.

1. 🔐 Quản trị → **Danh sách HS** → **🔑 Mã làm bài theo lớp** (chế độ thành phố: thẻ danh sách học sinh của trường → 🔑 Mã làm bài theo lớp).
2. Tích chọn lớp → **Tạo mã**: **mỗi lớp một mã** 6 kí tự → **tải Excel** hoặc **in phiếu** ngay (phần mềm chỉ lưu dạng mã hoá SHA-256, không xem lại được mã gốc).
3. Thông báo mã cho cả lớp ngay trước giờ kiểm tra. Khi vào bài **Kiểm tra**:
   - nhập **đúng mã** của lớp → bài được **tính điểm**;
   - **không nhập mã** → vẫn làm được nhưng là **bài tự do, không tính điểm** (ghi chú “Tự do – không tính điểm” trong bảng kết quả, Excel; không tính vào điểm trung bình, vị thứ);
   - nhập **sai mã** → báo sai để nhập lại.
4. Lớp chưa tạo mã thì làm bài và tính điểm như bình thường. Luyện tập không cần mã.

## Sửa phần mềm theo hướng "không cần học lập trình"

Mỗi phòng thí nghiệm ảo (`chuongN/baiX.html`) chỉ gồm **nội dung** ghép từ các khối có sẵn trong `js/ptn-chung.js`. Ví dụ muốn thêm một con vật vào trò chơi phân loại, chỉ cần thêm một dòng:

```js
sortGame($('#g1'), [{ t: '🐸 Ếch', bin: 1 }, /* thêm: */ { t: '🐢 Rùa', bin: 1 }], ['Không xương sống', 'Có xương sống']);
```

Câu hỏi trong `du-lieu.js` viết theo mẫu `MC(mức, [câu hỏi Việt, English], [[đáp án đúng], [sai], [sai], [sai]], [giải thích])`.
Giáo viên có thể mô tả ý tưởng bằng lời cho trợ lí AI (ví dụ: "thêm 1 câu hỏi Vận dụng về vi khuẩn làm sữa chua"), dán đoạn mã nhận được vào đúng chỗ, chạy thử bằng cách nháy đúp `index.html`, kiểm tra nội dung đúng SGK rồi mới đưa lên GitHub.

## Lỗi „RESOURCE_EXHAUSTED" (máy chủ hết lượt miễn phí)

Gói Firebase miễn phí (Spark) cho **50 000 lượt đọc / 20 000 lượt ghi mỗi ngày**. Khi hết, máy chủ trả về `RESOURCE_EXHAUSTED` đến khoảng **15 giờ chiều (giờ Việt Nam)** hôm sau mới cấp lại.

Phần mềm đã giảm số lượt đọc: danh sách trường lưu sẵn trên máy 12 giờ (đọc 1 tài liệu `config/schools` thay vì cả bộ sưu tập), bảng xếp hạng chỉ đọc đúng bài/chế độ và lưu tạm 10 phút, máy chiếu – máy quét chỉ hỏi máy chủ khi đang mở.
Khi hết hạn mức, học sinh **vẫn luyện tập được** (tự chuyển sang „Thí sinh tự do", dùng câu hỏi có sẵn). Dùng cho nhiều trường cùng lúc thì nên chuyển dự án Firebase sang gói **Blaze** (trả theo mức dùng, có hạn mức miễn phí như cũ).

## Tài khoản demo dành cho giám khảo
- Link vào thẳng: `https://thcsthanhthuyhue-ai.github.io/phonghoc_danang_Smart_KHTN6/?giamkhao=1`
- Hoặc bấm 🔐 Quản trị → tên đăng nhập `giamkhao`, mật khẩu `GiamKhao2026`.
- Đổi được 4 vai ở thanh vàng phía trên: học sinh, giáo viên, quản trị trường, quản trị tổng.
- Bản demo dùng dữ liệu trong trình duyệt, không đọc và không ghi dữ liệu thật của các trường.
- Đổi mật khẩu hoặc tắt chức năng: sửa `TK`, `MK`, `BAT` ở đầu file `js/giam-khao.js`.
