# 167 · 8 Chặng Đường Bánh Thánh: game hành trình qua tám chặng, bánh là sợi xuyên suốt

**Trạng thái (2/1/2027, tối): bản đầu đã lên main (PR #591, #593), rồi chủ dự án đổi hướng hai lần cùng tối — bản 2 mỗi chặng một bản đồ 2D bám sát câu chuyện bỏ nhiệm vụ chia bánh (PR #594), và bản 3 bỏ chạy tự động, người chơi bấm đúng thứ tự các nơi sẽ đi qua, video phát liên tục qua các chặng như Ô Cửa Kính. Migration kho thật đã đẩy cùng ngày (xem mục 5). Lời kể chờ Tiến sĩ kiểm định.**

Chủ dự án, 2/1/2027: gửi video "Tóm Tắt Toàn Bộ Cuộc Đời Chúa Giêsu: Từ Bê-lem Đến Mộ Trống" và bảo làm game mới trọng tâm về 8 chặng, bánh là sợi xuyên suốt ("8 chặng Chúa là bánh"), đồng thời yêu cầu lên mạng tìm hiểu thể loại game phù hợp và chuyên sâu trước khi làm. Người soạn tìm hiểu rồi hỏi hướng, chủ dự án chọn bằng công cụ hỏi: thể loại **hành trình** (em bé mang giỏ đi qua tám chặng, chạm đúng lúc tới gần người chờ để dừng chia bánh), được gọi tên nhân vật/địa danh như hai game trước (ngoại lệ A6 thành ba game), và đi đủ 8 chặng của sách/video với bánh là sợi xuyên suốt. Luật A6 (file 02), file 01 và README quy tắc đã sửa cùng ngày theo quyết định đó.

Tối cùng ngày, chủ dự án xem bản chơi thử rồi đổi hướng: **mỗi chặng một bản đồ 2D nhìn từ trên của nơi câu chuyện diễn ra**, em bé đi theo đường mòn quanh co trên bản đồ, dừng lại ở các mốc chuyện thật của chặng đó; nhiệm vụ chia bánh/giỏ đồ ăn (nhiệm vụ chung chung ở bản đầu) bị bỏ hẳn để **bám sát câu chuyện 8 chặng thật sự**. Bản 2 viết lại theo hướng đó: bốn mốc chuyện ven đường mỗi chặng, chạm đúng lúc vào vòng sáng quanh mốc để em dừng xem chuyện; giữ nguyên tám chặng, video từng đoạn ngay trong game, lưu tiến trình và điểm cao nhất.

Tên game "8 Chặng Đường Bánh Thánh" do chủ dự án chốt ngày 2/1/2027 (bản đầu người soạn đặt "8 Chặng Đường Bánh"). Người soạn đọc được mục lục video và sách đọc kèm "Tám chặng cuộc đời Chúa Giêsu" (9K Highlights), chưa xem trọn video. Game không dùng lời, hình hay bố cục của video: câu chuyện lấy từ bốn sách Tin Mừng, lời và hình tự làm.

## 1. Cổng 1: vì sao làm game này

Lý do thật: chủ dự án quyết định làm. Số liệu không đủ để nói người chơi muốn game này:

- Kho tự làm (Supabase, qua tài liệu 166 ngày 2/1/2027): 804 người chơi có lượt chơi ghi lại. Game bánh duy nhất trước đó là Chia Phần (`g9k-fair-slice`): 26 người chơi, đứng thứ năm trong game tự làm (tài liệu 166) — đó là game toán phân số, không chứng minh nhu cầu cho game hành trình này. Năm Chiếc Bánh (`g9k-share-bread`) ra mắt cùng ngày, chưa có số liệu.
- Ngành (tìm hiểu 2/1/2027): nhóm sort puzzle tăng doanh thu IAP 130% nửa này qua nửa kia trong nửa đầu 2026 và merge tăng 93% theo năm (AppMagic qua NetMarvel); hybrid-casual (cơ chế hiểu trong vài giây cộng tiến trình theo màn) đang thắng thế (Sensor Tower qua các báo cáo 2026). Ngách tiệm bánh canh lò lấy bánh đúng lúc vàng vẫn được làm nhiều vì một chạm là hiểu. Game này chọn cơ chế hành trình chạm-để-dừng (timing nhẹ, không thua) thay vì sao chép đúng một nhóm nào, vì nó bám mạch 8 chặng của video nhất trong các hướng đã cân nhắc; sort và merge bị loại vì Chia Phần đã làm động tác xếp/cắt với bánh, còn merge cần bàn gộp nặng tay hơn khả năng làm một lượt.
- Kho: 13 game arcade tự làm; chưa có game "hành trình qua các chặng kể chuyện" nào. Hai game kể chuyện trước là ghép kính (puzzle) và chia bánh tại chỗ (arcade chạm giỏ).

Điểm đèn xanh (ước lượng từ các tín hiệu trên, cùng công thức tài liệu 166): nhu cầu 40, độ mới của thể loại 65, ít cạnh tranh trong kho 75, hợp mùa Phục Sinh 28/3/2027 70. `G = 0,40·40 + 0,25·65 + 0,20·75 + 0,15·70 = 57,75`. **Dưới ngưỡng 70.** Game được làm theo quyết định của chủ dự án, và phải qua cổng 5 như mọi game: sau 21 ngày mà dưới phân vị 40 thì gỡ.

## 2. Cách chơi

Thể loại: hành trình chạm-để-dừng (timing nhẹ), không thua. Người chơi đi cùng em bé xách giỏ bánh qua tám chặng nối tiếp của sách/video. Động tác chính khác hẳn hai game bánh cũ: không cắt bánh (Chia Phần), không chạm giỏ rồi chạm người ngồi một chỗ (Năm Chiếc Bánh) — ở đây mỗi chặng là một bản đồ 2D nhìn từ trên của nơi câu chuyện diễn ra, em bé đứng chờ ở đầu đường, và người chơi bấm các mốc chuyện theo đúng thứ tự đường đi để em lần lượt đi tới từng mốc và dừng lại cho đọc chuyện (bản 3 — trước đó, ở bản 2, em tự đi và người chơi canh chạm vào vòng sáng; chủ dự án bỏ cách chạy tự động tối 2/1/2027).

1. Trang đầu hiện bản đồ của chặng sắp tới, thẻ kể chuyện, bản đồ tám mốc chặng (mốc sau khóa tới khi xong chặng trước; mốc đã xong chơi lại được) và hàng nút video tám chặng ngay trong game.
2. Vào một chặng, em bé đứng chờ ở đầu đường mòn; camera bám theo em mỗi khi em đi. Ven đường, luân phiên hai bên, có bốn mốc chuyện của chặng đó, mỗi mốc có hình vẽ, tên ngắn và vòng sáng bao quanh; mốc cần bấm tới có vòng sáng nhấp nháy nổi bật. Người chơi chạm vào mốc đó (hoặc bấm phím cách): em đi tới mốc, dừng một lát, hạt sáng bắn ra, 100 điểm bay lên, một câu kể ngắn của mốc hiện dưới khung cảnh. Bấm nhầm mốc khác thì em đứng yên, game nhắc bấm mốc tiếp theo, không trừ điểm.
3. Em bé không tự đi đoạn nào nên không bỏ lỡ mốc nào; tới đủ bốn mốc, cổng cuối chặng nhấp nháy — bấm vào cổng để em đi tới và kết thúc chặng.
4. Bốn mốc của mỗi chặng là bốn nơi/sự kiện thật của chặng đó (bảng dưới). Đường mòn quanh co được chuẩn hoá thành độ dài tính điểm cố định trong `core.js` (`art.js` `makePath`), nên mốc luôn ở đúng vị trí tính điểm.
5. Tám chặng mở lần lượt, mỗi chặng hiện một câu kể dưới dòng "Theo sách Tin Mừng" khi đi hết đường tới cổng cuối chặng. Chặng 8 xong hiện lời kết và tổng điểm cao nhất tám chặng.

Tám chặng (tên theo sách/video; bốn mốc chuyện theo đường đi của chặng đó):

| Chặng | Tên | Bốn mốc chuyện | Mốc video |
|---|---|---|---|
| 1 | Truyền Tin ở Na-da-rét | Nhà của Maria, Lời chào vui, Giếng làng, Cổng làng | 04:19 (259) |
| 2 | Đêm Bê-lem, Nhà Bánh | Nhà trọ, Máng cỏ, Ngôi sao lớn, Người chăn chiên | 07:06 (426) |
| 3 | Ba mươi năm ở Na-da-rét | Xưởng thợ mộc, Giếng làng, Lớn lên mỗi ngày, Cánh đồng quanh làng | 14:38 (878) |
| 4 | Phép Rửa ở sông Gio-đan | Bờ sông Gio-đan, Chịu phép rửa, Chim bồ câu, Sa mạc | 18:51 (1131) |
| 5 | Tiệc cưới Ca-na và hóa bánh | Chum nước, Bàn tiệc cưới, Đồi Ga-li-lê, Giỏ bánh của em bé | 25:01 (1501) |
| 6 | Xê-da-rê Phi-líp-phê | Tảng đá lớn, Chìa khóa, Đường lên núi, Trên núi cao | 41:20 (2480) |
| 7 | Lễ Lá vào Giê-ru-sa-lem | Cành lá trên đường, Cổng thành, Phòng trên lầu, Bánh bẻ ra | 50:24 (3024) |
| 8 | Ngày thứ nhất, đường Em-mau | Mộ đá trống, Đường Em-mau, Bờ hồ lúc tảng sáng, Bánh bên bếp lửa | 1:14:23 (4463) |

Điểm: mỗi mốc tới đúng thứ tự 100 điểm (`core.js` `MARKER_POINTS`); một chặng tối đa 400; tổng tối đa 3.200. Không có câu hỏi, không chấm hiểu biết hay đức tin. Tiến trình lưu bằng `G9K.save` (định dạng 3; bản lưu định dạng 1 và 2 bị bỏ qua khi mở): số chặng đã xong, điểm cao nhất từng chặng, và chặng đang đi dở (vị trí em bé, trạng thái từng mốc) để bấm "Đi tiếp" là đi tiếp đúng chỗ; có nút "Đi lại từ đầu" kèm xác nhận, điểm cao nhất vẫn giữ.

Video preview (theo chuẩn hai game trước, rút kinh nghiệm lỗi 2/1/2027 của Năm Chiếc Bánh): ở trang đầu có tám nút đoạn theo tám chặng, dưới khung cảnh trong lúc đi có khu video của chặng hiện tại; bấm phát là video mở ngay tại chỗ (không hộp phủ) đúng mốc giây của chặng. Đợt đi **vẫn chạy tiếp khi xem video**; học theo Ô Cửa Kính (chủ dự án, 2/1/2027 tối), video **phát liên tục qua chặng mới và qua cả thẻ kể**, chỉ dừng khi bấm nút Đóng ở khung video hoặc về trang đầu. Khung ngoài chỉ tải sau khi bấm, là ngoại lệ tên miền hẹp như hai game trước (`tests/player/bread-path.test.ts`). Thẻ ở cột phải trang chơi mở cùng video, chia theo tám chặng (`src/components/play/game-video-card.tsx`, 8 mốc như bảng trên).

## 3. Lời kể

`public/g/bread-path/text.js`, tiếng Việt và tiếng Anh: một đoạn mở đầu, một câu sau mỗi chặng, một câu kết, và từ bản 2 thêm một câu kể ngắn cho từng mốc chuyện (32 câu) hiện khi em dừng ở mốc đó. Phía trên có dòng "Theo sách Tin Mừng". Lời thường, không trích nguyên văn, không ghi chương câu, không kêu gọi tin theo. Sợi bánh theo sách/video: Bê-lem là "Nhà Bánh" (chặng 2), năm chiếc bánh hóa đủ cho đám đông (chặng 5), bánh bẻ trong bữa tối cuối (chặng 7), và bánh trên bờ hồ lúc tảng sáng sau phục sinh (chặng 8). Game gọi tên Đức Giêsu và địa danh theo ngoại lệ A6 ba game; các điều còn lại của A6 giữ nguyên như hai game trước.

**Lời kể do AI soạn, chưa ai kiểm.** Tiến sĩ sẽ kiểm định sau cùng đợt với hai game trước (tài liệu 165, 166).

## 4. Cổng 2: giao diện

Cùng phong cách phẳng viền đậm với hai game trước (chủ dự án đã duyệt phong cách đó ngày 2/1/2027), nhân vật không vẽ mặt. Từ bản 2, hình SVG tự vẽ (`art.js`) là bản đồ 2D nhìn từ trên cho từng chặng: nền đất có mảng màu, nhà mái nhìn từ trên, cây, đá, đường mòn quanh co kèm tên nơi chặng diễn ra; sông Gio-đan chảy qua bản đồ chặng 4, đêm Bê-lem tối sao với ngôi sao lớn treo trên bản đồ, tường thành bao quanh bản đồ chặng 7, hồ ở cuối bản đồ chặng 8. Em bé nhìn từ trên, mặt quay theo hướng đi, xách giỏ bánh cá. Mốc chuyện vẽ dạng nhìn thẳng cho dễ nhận (nhà, giếng, máng cỏ, chum nước, bàn tiệc, ngôi mộ đá, bếp lửa…). Cảnh thập giá không vẽ; chặng 8 mở đầu bằng mộ đá trống, không máu hay đau đớn. Có hạt sáng, điểm bay lên khi dừng ở mốc, âm thanh nhẹ có nút tắt. Chưa so cạnh game đứng đầu cùng thể loại trên các cổng game khác.

## 5. Kỹ thuật và kiểm thử

- Thư mục `public/g/bread-path/` (`core.js`, `art.js`, `text.js`, `game.js`), id `g9k-bread-path`; đường dẫn không chứa chữ tôn giáo như hai game trước.
- `G9K.roundStart` khi vào một chặng, `G9K.roundEnd(điểm, { stats })` khi đi hết chặng, `G9K.roundEnd()` khi quay về trang đầu giữa chặng.
- Migration `20270314100000_own_game_bread_path` (một dòng `GameCuration`, kèm `tools/db-test/own_game_bread_path.test.sql`). **Đã đẩy lên Supabase ngày 2/1/2027 theo yêu cầu chủ dự án (kiểm tra trực tiếp bảng `GameCuration` trên kho thật: hàng đã có đúng các giá trị của migration).**
- `tests/player/bread-path.test.ts`. Đăng ký kho cho game mới đã làm đủ như hai game trước: tên 12 ngôn ngữ (`src/constants/i18n/`), mô tả tiếng Anh (`own-games-en.ts`), nút điều khiển trong `OWN_GAME_PLAY`, cân nặng đo bằng `tools/perf/own-game-weight.mjs --write` (30 kB nén, 59 fps, 0% khung chậm, đo trong sandbox), `play-ids.json` và bộ tài liệu báo chí sinh lại theo số game mới.
- Chromium giả lập 1440×900 và 390×844: chơi trọn tám chặng tới thẻ cuối ở các bản (bản 3 bấm đúng thứ tự bằng chạm và phím cách, mỗi chặng đủ 400 điểm, tổng 3.200). Kiểm thử bản 3 đã xác nhận: bấm sai thứ tự em đứng yên và được nhắc bấm mốc tiếp theo; video mở ở chặng 1 vẫn nguyên khung phát qua thẻ kể và qua chặng 2 (chỉ đổi mốc nút “đang xem” và “chặng hiện tại”), về trang đầu video dừng; ảnh bìa lấy từ lượt chơi thật (bản đồ đêm Bê-lem ở bản 2, vẫn đúng với bản 3), xuất bản webp. Trong lúc kiểm thử đã sửa lỗi lưu tiến trình (xong chặng cuối vẫn còn trạng thái đi dở nên trang đầu hiện "Đi tiếp" thay vì trạng thái đã xong — các bản sau giữ nguyên cách sửa đó); đã chạy lại trọn tám chặng sau sửa.
- **Chưa thử:** iPhone và Android thật, Safari. Tên game 12 ngôn ngữ do AI dịch, chưa có người bản ngữ đọc. Trong game chỉ có tiếng Việt và tiếng Anh.

## 6. Còn mở

1. Nhóm "arcade" ở trang chủ: người soạn chọn, chờ chủ dự án duyệt. Tên game do chủ dự án chốt (xem đầu tài liệu).
2. Kiểm định lời kể (Tiến sĩ), cùng đợt hai game trước.
3. Luật tín ngưỡng, tôn giáo: chưa có ý kiến luật sư, như tài liệu 165, 166. Ngoại lệ A6 nay là ba game theo quyết định chủ dự án 2/1/2027 (file 02, file 01 đã sửa cùng ngày).
4. Trang wiki và bài hướng dẫn cho game này đã làm cùng ngày 2/1/2027 (PR #593, đã lên main), sửa lại theo bản đồ ở đợt bản 2 (PR #594) và sửa tiếp theo bản 3 ở đợt này: lời tả đổi từ chạy tự động canh vòng sáng sang bấm đúng thứ tự các mốc và cổng cuối chặng, điểm phẳng 100 mỗi mốc (400 mỗi chặng, 3.200 tổng), ghi rõ video phát liền qua các chặng như Ô Cửa Kính; ảnh chụp màn hình chụp lại từ bản chơi bấm-thứ-tự, ảnh bìa giữ bản đồ đêm Bê-lem.
