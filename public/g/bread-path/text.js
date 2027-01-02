/**
 * 8 Chặng Đường Bánh Thánh · lời kể, tên chặng, tiếng Việt và tiếng Anh. Kể theo các sách Tin Mừng bằng lời thường:
 * không trích nguyên văn, không ghi chương câu (docs/quy-tac/02, A6). Lời do AI soạn, chờ người am hiểu đọc kiểm.
 */
(function (root) {
    'use strict';
    var TEXT = {
        intro: ['Một em bé xách giỏ bánh cá đi qua tám chặng, từ Na-da-rét tới bờ hồ tảng sáng. Chạm đúng lúc tới gần người chờ để dừng chia bánh. Ai cũng chơi được.',
            'A little boy carries bread and fish through eight stages, from Nazareth to the lakeshore at dawn. Tap just as he nears someone waiting, to stop and share. Everyone can play.'],
        /** Stage names, in road order. */
        name: [
            ['Truyền Tin ở Na-da-rét', 'The Annunciation at Nazareth'],
            ['Đêm Bê-lem, Nhà Bánh', 'Bethlehem Night, House of Bread'],
            ['Ba mươi năm ở Na-da-rét', 'Thirty Years at Nazareth'],
            ['Phép Rửa ở sông Gio-đan', 'Baptism in the Jordan'],
            ['Tiệc cưới Ca-na và hóa bánh', 'The Wedding at Cana, and the Loaves'],
            ['Xê-da-rê Phi-líp-phê', 'At Caesarea Philippi'],
            ['Lễ Lá vào Giê-ru-sa-lem', 'Into Jerusalem with Branches'],
            ['Ngày thứ nhất, đường Em-mau', 'The First Day, the Emmaus Road'],
        ],
        /** One telling after each stage. */
        tell: [
            ['Ở Na-da-rét, lời chào vui được gửi tới một người mẹ trẻ: một hài nhi sẽ chào đời. Từ đó, con đường bắt đầu.', 'At Nazareth, glad tidings were brought to a young mother: a child would be born. From there, the road begins.'],
            ['Đêm ấy ở Bê-lem, thành có nghĩa là Nhà Bánh, hài nhi chào đời và nằm trong máng cỏ; người chăn chiên tìm tới xem trước tiên.', 'That night at Bethlehem, whose name means House of Bread, the child was born and lay in a manger; shepherds came first to see.'],
            ['Ba mươi năm lặng lẽ ở Na-da-rét: cậu bé lớn lên trong làng thợ mộc, khôn ngoan thêm mỗi ngày, được đẹp lòng Thiên Chúa và mọi người.', 'Thirty quiet years at Nazareth: the boy grew up in a carpenter village, wiser each day, pleasing God and everyone.'],
            ['Bên sông Gio-đan, Đức Giêsu chịu phép rửa và thấy trời mở ra với chim bồ câu ngự xuống. Rồi Người vào sa mạc bốn mươi ngày.', 'By the River Jordan, Jesus was baptized and saw heaven open with a dove coming down. Then he went into the desert for forty days.'],
            ['Ở tiệc cưới Ca-na, nước hóa thành rượu; trên đồi Ga-li-lê, năm chiếc bánh và hai con cá hóa ra đủ cho đám đông ăn no.', 'At the wedding in Cana, water became wine; on a Galilean hill, five loaves and two fish turned out to be enough for a crowd to eat their fill.'],
            ['Trên đường lên Xê-da-rê Phi-líp-phê, Đức Giêsu nói về tảng đá và chìa khóa. Trên núi cao về sau, hình Người sáng chói giữa mây.', 'On the road up to Caesarea Philippi, Jesus spoke of a rock and keys. Later, high on a mountain, his form shone bright between clouds.'],
            ['Dân chúng trải áo và cành lá trên đường đón Đức Giêsu vào Giê-ru-sa-lem. Buổi tối cuối cùng ấy, Người bẻ bánh cùng các bạn hữu.', 'The crowd spread coats and branches on the road to welcome Jesus into Jerusalem. That last evening, he broke bread with his friends.'],
            ['Sáng ngày thứ nhất, ngôi mộ đá trống. Trên đường Em-mau và bên bờ hồ lúc tảng sáng, bánh lại được bẻ ra cho các bạn hữu.', 'Early on the first day, the rock tomb was empty. On the Emmaus road and by the lake at dawn, bread was broken again for his friends.'],
        ],
        /** Short scene words under each stage name on the road. */
        short: [
            ['làng Na-da-rét lúc tảng sáng', 'Nazareth village at dawn'],
            ['đêm Bê-lem và ngôi sao', 'Bethlehem night and the star'],
            ['xưởng thợ mộc và đường làng', 'the carpenter workshop and village road'],
            ['bên bờ con sông nước trong', 'by the banks of the clear river'],
            ['tiệc cưới trên đồi Ga-li-lê', 'a wedding on a Galilean hill'],
            ['đường đá lên phía bắc', 'the rocky road north'],
            ['cổng thành Giê-ru-sa-lem', 'the gate of Jerusalem'],
            ['đường Em-mau lúc tảng sáng', 'the Emmaus road at dawn'],
        ],
        approach: ['Chạm màn hình khi em bé vào vòng sáng quanh người chờ nhé.', 'Tap the screen when the boy steps into the glowing ring around the waiting person.'],
        miss: ['Người ấy ở lại phía sau rồi. Em bé đi tiếp thôi.', 'That person stays behind now. The boy walks on.'],
        refill: ['Giỏ đầy lại rồi. Đi tiếp thôi.', 'The basket is full again. Walk on.'],
        end: ['Đi hết tám chặng đường, giỏ vẫn còn đầy. Người cuối cùng bên bờ hồ cũng có phần của mình.', 'At the end of the eight stages, the basket is still full. The last person by the lake has a share too.'],
    };
    root.BREAD_PATH_TEXT = TEXT;
    if (typeof module !== 'undefined' && module.exports) module.exports = TEXT;
})(typeof window !== 'undefined' ? window : globalThis);
