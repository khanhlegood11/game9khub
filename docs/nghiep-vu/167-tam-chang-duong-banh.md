# 167 · 8 Chặng Đường Bánh Thánh: game hành trình qua tám chặng, bánh là sợi xuyên suốt

**Trạng thái (2/1/2027): đã làm xong bản đầu, chờ chủ dự án xem và quyết merge. Lời kể chờ Tiến sĩ kiểm định.**

Chủ dự án, 2/1/2027: gửi video "Tóm Tắt Toàn Bộ Cuộc Đời Chúa Giêsu: Từ Bê-lem Đến Mộ Trống" và bảo làm game mới trọng tâm về 8 chặng, bánh là sợi xuyên suốt ("8 chặng Chúa là bánh"), đồng thời yêu cầu lên mạng tìm hiểu thể loại game phù hợp và chuyên sâu trước khi làm. Người soạn tìm hiểu rồi hỏi hướng, chủ dự án chọn bằng công cụ hỏi: thể loại **hành trình** (em bé mang giỏ đi qua tám chặng, chạm đúng lúc tới gần người chờ để dừng chia bánh), được gọi tên nhân vật/địa danh như hai game trước (ngoại lệ A6 thành ba game), và đi đủ 8 chặng của sách/video với bánh là sợi xuyên suốt. Luật A6 (file 02), file 01 và README quy tắc đã sửa cùng ngày theo quyết định đó.

Tên game "8 Chặng Đường Bánh Thánh" do chủ dự án chốt ngày 2/1/2027 (bản đầu người soạn đặt "8 Chặng Đường Bánh"). Người soạn đọc được mục lục video và sách đọc kèm "Tám chặng cuộc đời Chúa Giêsu" (9K Highlights), chưa xem trọn video. Game không dùng lời, hình hay bố cục của video: câu chuyện lấy từ bốn sách Tin Mừng, lời và hình tự làm.

## 1. Cổng 1: vì sao làm game này

Lý do thật: chủ dự án quyết định làm. Số liệu không đủ để nói người chơi muốn game này:

- Kho tự làm (Supabase, qua tài liệu 166 ngày 2/1/2027): 804 người chơi có lượt chơi ghi lại. Game bánh duy nhất trước đó là Chia Phần (`g9k-fair-slice`): 26 người chơi, đứng thứ năm trong game tự làm (tài liệu 166) — đó là game toán phân số, không chứng minh nhu cầu cho game hành trình này. Năm Chiếc Bánh (`g9k-share-bread`) ra mắt cùng ngày, chưa có số liệu.
- Ngành (tìm hiểu 2/1/2027): nhóm sort puzzle tăng doanh thu IAP 130% nửa này qua nửa kia trong nửa đầu 2026 và merge tăng 93% theo năm (AppMagic qua NetMarvel); hybrid-casual (cơ chế hiểu trong vài giây cộng tiến trình theo màn) đang thắng thế (Sensor Tower qua các báo cáo 2026). Ngách tiệm bánh canh lò lấy bánh đúng lúc vàng vẫn được làm nhiều vì một chạm là hiểu. Game này chọn cơ chế hành trình chạm-để-dừng (timing nhẹ, không thua) thay vì sao chép đúng một nhóm nào, vì nó bám mạch 8 chặng của video nhất trong các hướng đã cân nhắc; sort và merge bị loại vì Chia Phần đã làm động tác xếp/cắt với bánh, còn merge cần bàn gộp nặng tay hơn khả năng làm một lượt.
- Kho: 13 game arcade tự làm; chưa có game "hành trình qua các chặng kể chuyện" nào. Hai game kể chuyện trước là ghép kính (puzzle) và chia bánh tại chỗ (arcade chạm giỏ).

Điểm đèn xanh (ước lượng từ các tín hiệu trên, cùng công thức tài liệu 166): nhu cầu 40, độ mới của thể loại 65, ít cạnh tranh trong kho 75, hợp mùa Phục Sinh 28/3/2027 70. `G = 0,40·40 + 0,25·65 + 0,20·75 + 0,15·70 = 57,75`. **Dưới ngưỡng 70.** Game được làm theo quyết định của chủ dự án, và phải qua cổng 5 như mọi game: sau 21 ngày mà dưới phân vị 40 thì gỡ.

## 2. Cách chơi

Thể loại: hành trình chạm-để-dừng, không thua. Người chơi đi cùng em bé mang giỏ bánh và cá qua tám chặng nối tiếp của sách/video. Động tác chính khác hẳn hai game bánh cũ: không cắt bánh (Chia Phần), không chạm giỏ rồi chạm người ngồi một chỗ (Năm Chiếc Bánh) — ở đây em bé tự đi dọc đường, người chơi chạm màn hình đúng lúc em vào vòng sáng quanh người đang chờ để dừng lại chia.

1. Trang đầu hiện đường tám mốc chặng (mốc sau khóa tới khi xong chặng trước; mốc đã xong chơi lại được), thẻ kể chuyện và hàng nút video tám chặng ngay trong game.
2. Vào một chặng, em bé tự đi từ trái sang phải; camera bám theo. Người chờ đứng ven đường với bong bóng bánh, cá, hoặc cả hai. Chạm màn hình (hoặc phím cách) khi em bé trong vòng sáng quanh người chờ: em dừng, bánh/cá bay từ giỏ tới người, điểm bay lên. Đứng càng giữa vòng điểm càng cao (50 gốc + tối đa 50 theo độ giữa); chạm ngoài vòng không mất gì.
3. Em bé đi qua người mà chưa dừng thì người ấy ở lại phía sau (xám lại), không trừ điểm, không thua; xem lại chặng để chia đủ.
4. Giỏ cầm tối đa 4 bánh và 3 cá; bốn chặng có điểm giỏ đầy lại ven đường (ở chặng hóa bánh là mốc người thầy) — giỏ đầy lại không giải thích bằng lời, như Năm Chiếc Bánh.
5. Tám chặng mở lần lượt, mỗi chặng hiện một câu kể dưới dòng "Theo sách Tin Mừng" khi đi hết đường tới cổng cuối chặng. Chặng 8 xong hiện lời kết và tổng điểm cao nhất tám chặng.

Tám chặng (tên theo sách/video; người chờ gồm cả hai món từ chặng 4):

| Chặng | Tên | Người chờ | Mốc video |
|---|---|---|---|
| 1 | Truyền Tin ở Na-da-rét | 4, toàn bánh | 04:19 (259) |
| 2 | Đêm Bê-lem, Nhà Bánh | 6 | 07:06 (426) |
| 3 | Ba mươi năm ở Na-da-rét | 6 | 14:38 (878) |
| 4 | Phép Rửa ở sông Gio-đan | 7, giỏ đầy lại một lần | 18:51 (1131) |
| 5 | Tiệc cưới Ca-na và hóa bánh | 9, giỏ đầy lại một lần | 25:01 (1501) |
| 6 | Xê-da-rê Phi-líp-phê | 8, giỏ đầy lại một lần | 41:20 (2480) |
| 7 | Lễ Lá vào Giê-ru-sa-lem | 7, giỏ đầy lại một lần | 50:24 (3024) |
| 8 | Ngày thứ nhất, đường Em-mau | 6 | 1:14:23 (4463) |

Điểm: mỗi người 50 điểm gốc cộng tối đa 50 theo độ giữa vòng sáng (`core.js` `pointsFor`); một chặng tối đa 100 nhân số người; tổng là tổng điểm cao nhất từng chặng. Không có câu hỏi, không chấm hiểu biết hay đức tin. Tiến trình lưu bằng `G9K.save`: số chặng đã xong, điểm cao nhất từng chặng, và chặng đang đi dở (vị trí em bé, trạng thái từng người, giỏ còn lại) để bấm "Đi tiếp" là đi tiếp đúng chỗ; có nút "Đi lại từ đầu" kèm xác nhận, điểm cao nhất vẫn giữ.

Video preview (theo chuẩn hai game trước, rút kinh nghiệm lỗi 2/1/2027 của Năm Chiếc Bánh): ở trang đầu có tám nút đoạn theo tám chặng, dưới hai giỏ trong lúc đi có khu video của chặng hiện tại; bấm phát là video mở ngay tại chỗ (không hộp phủ) đúng mốc giây của chặng. Đợt đi **vẫn chạy tiếp khi xem video** — em bé không dừng, người vẫn hiện bình thường; vào chặng mới hoặc hiện thẻ kể là video dừng ngay. Khung ngoài chỉ tải sau khi bấm, là ngoại lệ tên miền hẹp như hai game trước (`tests/player/bread-path.test.ts`). Thẻ ở cột phải trang chơi mở cùng video, chia theo tám chặng (`src/components/play/game-video-card.tsx`, 8 mốc như bảng trên).

## 3. Lời kể

`public/g/bread-path/text.js`, tiếng Việt và tiếng Anh: một đoạn mở đầu, một câu sau mỗi chặng, một câu kết. Phía trên có dòng "Theo sách Tin Mừng". Lời thường, không trích nguyên văn, không ghi chương câu, không kêu gọi tin theo. Sợi bánh theo sách/video: Bê-lem là "Nhà Bánh" (chặng 2), năm chiếc bánh hóa đủ cho đám đông (chặng 5), bánh bẻ trong bữa tối cuối (chặng 7), và bánh trên bờ hồ lúc tảng sáng sau phục sinh (chặng 8). Game gọi tên Đức Giêsu và địa danh theo ngoại lệ A6 ba game; các điều còn lại của A6 giữ nguyên như hai game trước.

**Lời kể do AI soạn, chưa ai kiểm.** Tiến sĩ sẽ kiểm định sau cùng đợt với hai game trước (tài liệu 165, 166).

## 4. Cổng 2: giao diện

Cùng phong cách kính màu với hai game trước (chủ dự án đã duyệt phong cách đó ngày 2/1/2027): mảng màu phẳng, viền đậm, nhân vật không vẽ mặt. Hình SVG tự vẽ (`art.js`): tám bối cảnh theo chặng (làng Na-da-rét lúc tảng sáng, đêm Bê-lem sao lớn và máng cỏ, xưởng thợ mộc, bờ sông Gio-đan với chim bồ câu, tiệc cưới và thuyền trên hồ, đường đá lên phía bắc, cổng thành Giê-ru-sa-lem với cành lá, mộ đá trống lúc tảng sáng). Cảnh thập giá không vẽ; chặng 8 chỉ hiện mộ đá mở với tảng đá đã lăn ra ở xa, không máu hay đau đớn. Có món bay từ giỏ tới người, hạt sáng, điểm bay lên, âm thanh nhẹ có nút tắt. Chưa so cạnh game đứng đầu cùng thể loại trên các cổng game khác.

## 5. Kỹ thuật và kiểm thử

- Thư mục `public/g/bread-path/` (`core.js`, `art.js`, `text.js`, `game.js`), id `g9k-bread-path`; đường dẫn không chứa chữ tôn giáo như hai game trước.
- `G9K.roundStart` khi vào một chặng, `G9K.roundEnd(điểm, { stats })` khi đi hết chặng, `G9K.roundEnd()` khi quay về trang đầu giữa chặng.
- Migration `20270314100000_own_game_bread_path` (một dòng `GameCuration`, kèm `tools/db-test/own_game_bread_path.test.sql`). **Chưa đẩy lên Supabase.**
- `tests/player/bread-path.test.ts`. Đăng ký kho cho game mới đã làm đủ như hai game trước: tên 12 ngôn ngữ (`src/constants/i18n/`), mô tả tiếng Anh (`own-games-en.ts`), nút điều khiển trong `OWN_GAME_PLAY`, cân nặng đo bằng `tools/perf/own-game-weight.mjs --write` (30 kB nén, 59 fps, 0% khung chậm, đo trong sandbox), `play-ids.json` và bộ tài liệu báo chí sinh lại theo số game mới.
- Chromium giả lập 1200×850 và 390×844: chơi trọn tám chặng tới thẻ cuối (điểm từng chặng ghi khi chạy thử tự động), chạm đúng vòng sáng được chia và cộng điểm, xem video giữa chặng em bé vẫn đi tiếp, vào chặng mới/thẻ kể video dừng ngay, ảnh bìa lấy từ lượt chơi thật rồi xuất bản webp bằng `tools/images/cover-webp.mjs`. Trong lúc kiểm thử đã sửa hai lỗi hình (cung tròn oval thiếu tham số làm mất đầu người/mặt trời/vòng sáng; bầu trời hở một dải) và một lỗi lưu tiến trình (xong chặng cuối vẫn còn trạng thái đi dở nên trang đầu hiện "Đi tiếp" thay vì trạng thái đã xong); đã chạy lại trọn tám chặng sau sửa.
- **Chưa thử:** iPhone và Android thật, Safari. Tên game 12 ngôn ngữ do AI dịch, chưa có người bản ngữ đọc. Trong game chỉ có tiếng Việt và tiếng Anh.

## 6. Còn mở

1. Nhóm "arcade" ở trang chủ: người soạn chọn, chờ chủ dự án duyệt. Tên game do chủ dự án chốt (xem đầu tài liệu).
2. Kiểm định lời kể (Tiến sĩ), cùng đợt hai game trước.
3. Luật tín ngưỡng, tôn giáo: chưa có ý kiến luật sư, như tài liệu 165, 166. Ngoại lệ A6 nay là ba game theo quyết định chủ dự án 2/1/2027 (file 02, file 01 đã sửa cùng ngày).
4. ~~Trang wiki và bài hướng dẫn cho game này~~ đã làm cùng ngày 2/1/2027 theo yêu cầu chủ dự án (mục "Bài hướng dẫn" ở trên), chờ merge.
