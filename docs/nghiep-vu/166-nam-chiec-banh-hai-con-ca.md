# 166 · Năm Chiếc Bánh Hai Con Cá: game chia bánh và cá cho đám đông

**Trạng thái (2/1/2027): đã làm xong bản đầu, chờ chủ dự án xem và quyết merge. Lời kể chờ Tiến sĩ kiểm định.**

Chủ dự án, 2/1/2027: gửi lại video "Tóm Tắt Toàn Bộ Cuộc Đời Chúa Giêsu: Từ Bê-lem Đến Mộ Trống" và bảo "hãy làm thêm game về bánh"; khi được hỏi, chọn hướng **"Năm chiếc bánh, hai con cá"**, game kể chuyện có tên nhân vật. Lựa chọn đó nêu rõ phải nới luật A6 từ một game thành hai game; luật A6 (file 02) và file 01 đã sửa cùng ngày.

Người soạn vẫn chưa xem được video (YouTube chặn công cụ). Game không dùng lời, hình hay bố cục của video: câu chuyện lấy từ bốn sách Tin Mừng, lời và hình tự làm. Tên game do người soạn đặt, chủ dự án chưa duyệt.

## Bài hướng dẫn

Bài Viết từ Chip `/news/share-bread-guide` (02/01/2027): cách chơi viết từ lượt chơi thật đợt đầu bằng Playwright (chia xong đợt 1 được 971 điểm; ảnh "đang chia" trong bài chụp khi còn 8 nhóm), kèm ba ảnh game thật (đang chia, chia xong hiện câu kể đợt, trang đầu) ở `docs/nghiep-vu/anh/share-bread/` và ảnh chia sẻ tạo bằng `tools/news/build-images.mjs` (ảnh chia sẻ làm lại bằng trình duyệt sẵn có). Bài ghi rõ lời kể chờ người am hiểu kiểm định và Chip không xuất hiện trong game.

Wiki Khoa Trò chơi `/wiki/games/g9k-share-bread` (02/01/2027): trang tra cứu đầy đủ cách chơi mười đợt, câu kể của từng đợt, cách tính điểm (50 mỗi nhóm cộng tối đa 50 nếu đưa sớm trong 6 giây) và phần thu mười hai giỏ cuối; một liên kết tới mốc 36:56 trong video tóm tắt của kênh Ánh Sáng Lời Ngài, đúng đoạn năm chiếc bánh. Trang wiki dẫn sang bài hướng dẫn bằng `newsSlugs`, liên kết trang Kính Màu và Chia Phần, và ghi nguồn video, sách đọc kèm 9K Highlights, mã nguồn 9K Highlights.

## 1. Cổng 1: vì sao làm game này

Lý do thật: chủ dự án quyết định làm. Số liệu không đủ để nói người chơi muốn game này:

- Game9K (Supabase, 2/1/2027): 804 người chơi có lượt chơi ghi lại; chưa có dữ liệu từ khoá tìm kiếm. Game tự làm có chữ "bánh" duy nhất là Chia Phần (`g9k-fair-slice`, cắt bánh theo phân số): 26 người chơi, đứng thứ năm trong game tự làm. Đó là game toán, không chứng minh được nhu cầu cho game này.
- Ngành: chưa có con số đã kiểm chứng cho game kể chuyện Kinh Thánh trên web.
- Kho: 13 game arcade tự làm; chưa có game "phục vụ, chia phần" nào.

Điểm đèn xanh: `G = 0,40·40 + 0,25·70 + 0,20·70 + 0,15·75 = 58,75`. **Dưới ngưỡng 70.** Game được làm theo quyết định của chủ dự án, và phải qua cổng 5 như mọi game: sau 21 ngày mà dưới phân vị 40 thì gỡ.

## 2. Cách chơi

Thể loại: arcade nhẹ, không thua. Người chơi là người giúp chia bánh.

1. Trên đồi có mười hai chỗ ngồi, mỗi chỗ một nhóm ba người. Nhóm nào cần thì hiện bong bóng: bánh, cá, hoặc cả hai.
2. Dưới màn hình có hai giỏ: năm chiếc bánh và hai con cá. Chạm một giỏ để cầm món đó, rồi chạm các nhóm đang chờ món đó.
3. Đưa sai món thì nhóm lắc đầu và có lời nhắc; không trừ điểm, không ai bị bỏ đói.
4. Giỏ không bao giờ vơi: vẫn năm chiếc bánh và hai con cá. Game không giải thích điều này bằng lời.
5. Mười đợt, mỗi đợt mười nhóm; mỗi nhóm tính 50 người, đủ mười đợt là 5.000 người. Đợt 1 chỉ có bánh, đợt 2 thêm cá, từ đợt 3 có nhóm xin cả hai và các nhóm xin dồn dập hơn.
6. Sau đợt 10: chạm mười hai miếng bánh còn thừa trên cỏ để thu vào giỏ, rồi hiện lời kết.

Điểm: mỗi nhóm 50 điểm, cộng tối đa 50 nếu đưa sớm (`scoreOrder` DESC); một lượt là một đợt. Không có câu hỏi, không chấm hiểu biết hay đức tin. Tiến trình lưu bằng `G9K.save`: số đợt đã xong, điểm cao nhất từng đợt và đợt đang chia dở; có nút "Chia lại từ đầu" kèm xác nhận.

## 3. Lời kể

`public/g/share-bread/text.js`, tiếng Việt và tiếng Anh: một đoạn mở đầu, một câu sau mỗi đợt, một câu kết. Phía trên có dòng "Theo sách Tin Mừng". Lời thường, không trích nguyên văn, không ghi chương câu, không kêu gọi tin theo. Các chi tiết lấy từ sách: ngồi từng nhóm trên cỏ xanh, bánh lúa mạch của một em bé, hai trăm ngày công không mua đủ, dâng lời tạ ơn rồi trao cho môn đệ đem chia, khoảng năm nghìn người đàn ông chưa kể phụ nữ và trẻ em, thu lại mười hai giỏ. Con số "50 người mỗi nhóm" là cách game đếm cho tròn 5.000; sách nói các nhóm một trăm và năm mươi.

**Lời kể do AI soạn, chưa ai kiểm.** Chủ dự án (2/1/2027, về game 9 Ô Kính Nhiệm Màu): Tiến sĩ sẽ kiểm định sau; game này cần được kiểm cùng đợt.

## 4. Cổng 2: giao diện

Cùng phong cách kính màu với 9 Ô Kính Nhiệm Màu (chủ dự án đã duyệt phong cách đó ngày 2/1/2027): mảng màu phẳng, viền đậm, nhân vật không vẽ mặt. Hình SVG tự vẽ. Có món bay từ giỏ tới nhóm, hạt sáng, điểm bay lên, âm thanh nhẹ có nút tắt. Chưa so cạnh game đứng đầu cùng thể loại trên Poki/CrazyGames.

## 5. Kỹ thuật và kiểm thử

- Thư mục `public/g/share-bread/` (`core.js`, `art.js`, `text.js`, `game.js`), id `g9k-share-bread`; đường dẫn không chứa chữ tôn giáo.
- `G9K.roundStart` khi mở một đợt, `G9K.roundEnd(điểm, { stats })` khi xong đợt, `G9K.roundEnd()` khi bỏ dở.
- Migration `20270314090000_own_game_share_bread` (một dòng `GameCuration`). Đã chạy lại toàn bộ migration và test SQL trên Postgres tạm. **Đã đẩy lên Supabase ngày 2/1/2027 theo yêu cầu chủ dự án (kiểm tra trực tiếp bảng `GameCuration` trên kho thật: hàng đã có đúng các giá trị của migration).**
- `tests/player/share-bread.test.ts`.
- Chromium giả lập 390×844, 360×640 và 900×600: chơi trọn mười đợt và phần thu giỏ, đưa sai món không được nhận, không lỗi.
- Video preview (chủ dự án 2/1/2027): trong game có khu video ngay dưới hai giỏ bánh cá ở mọi kích thước màn hình, bấm nút phát là video mở ngay tại chỗ (không hộp phủ); thẻ ở cột phải trang chơi cùng mở đoạn năm chiếc bánh (mốc 36:56 của video `fMBshA8CVyc`). Khung ngoài chỉ tải sau khi bấm, là ngoại lệ tên miền hẹp như game Kính Màu (`tests/player/share-bread.test.ts`, `src/components/play/game-video-card.tsx`). Vào lượt chia hoặc hiện thẻ lời kể là video dừng ngay. Chủ dự án báo lỗi 2/1/2027: đang xem video thì các nhóm ngừng hiện theo đợt — bản đầu tạm dừng nhịp hiện nhóm khi mở video giữa đợt nên đưa hết nhóm đang chờ là đợt đứng luôn; đã sửa: đợt chia chạy tiếp khi video mở (chỉ điểm đưa sớm trừ dần, điểm gốc 50 không mất).
- **Chưa thử:** iPhone và Android thật, Safari. Tên game 12 ngôn ngữ do AI dịch, chưa có người bản ngữ đọc. Trong game chỉ có tiếng Việt và tiếng Anh.

## 6. Còn mở

1. Tên game "Năm Chiếc Bánh Hai Con Cá" và nhóm "arcade" ở trang chủ: người soạn chọn, chờ chủ dự án duyệt.
2. Kiểm định lời kể (Tiến sĩ).
3. Luật tín ngưỡng, tôn giáo: chưa có ý kiến luật sư, như tài liệu 165.
