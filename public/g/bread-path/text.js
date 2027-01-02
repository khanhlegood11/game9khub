/**
 * 8 Chặng Đường Bánh Thánh · lời kể, tên chặng, mốc chuyện, tiếng Việt và tiếng Anh. Kể theo các sách Tin Mừng bằng lời thường:
 * không trích nguyên văn, không ghi chương câu (docs/quy-tac/02, A6). Lời do AI soạn, chờ người am hiểu đọc kiểm.
 * Mỗi chặng: bốn mốc chuyện ven đường (hình, tên ngắn, một câu kể ngắn), đi theo mạch câu chuyện của chặng đó.
 */
(function (root) {
    'use strict';
    var TEXT = {
        intro: ['Một em bé xách giỏ bánh đi qua tám chặng, từ Na-da-rét tới bờ hồ tảng sáng. Em đi theo đường mòn trên bản đồ, chạm đúng lúc tới gần mốc chuyện để dừng lại xem chuyện. Ai cũng chơi được.',
            'A little boy carries bread through eight stages, from Nazareth to the lakeshore. He follows the path on each map; tap as he nears a marker to stop and hear its moment. Everyone can play.'],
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
        /**
         * Story markers of each stage, in road order: [icon, short label vi, short label en, caption vi, caption en].
         * The captions are the moments of the stage's telling, in plain words.
         */
        beats: [
            [
                ['house', 'Nhà của Maria', 'Mary’s house', 'Ngôi nhà nhỏ của Maria hiện ra đầu làng lúc tảng sáng.', 'Mary’s little house appears at the village edge at dawn.'],
                ['dove', 'Lời chào vui', 'Glad tidings', 'Lời chào vui được gửi tới một người mẹ trẻ ở Na-da-rét.', 'Glad tidings are brought to a young mother in Nazareth.'],
                ['well', 'Giếng làng', 'The village well', 'Người làng ra giếng lúc sáng sớm, một ngày mới bắt đầu.', 'Villagers come to the well early in the morning; a new day begins.'],
                ['gate', 'Cổng làng', 'The village gate', 'Từ cổng làng, con đường tới Bê-lem bắt đầu.', 'From the village gate, the road to Bethlehem begins.'],
            ],
            [
                ['house', 'Nhà trọ', 'The inn', 'Quán trọ đông người, cửa đã đóng; không còn chỗ bên trong.', 'The inn is full and its door is shut; there is no room inside.'],
                ['manger', 'Máng cỏ', 'The manger', 'Hài nhi chào đời và nằm trong máng cỏ ở chuồng chiên.', 'The child is born and lies in a manger in the stable.'],
                ['star', 'Ngôi sao lớn', 'The great star', 'Ngôi sao lớn hiện trên bầu trời đêm Bê-lem.', 'A great star appears over Bethlehem at night.'],
                ['sheep', 'Người chăn chiên', 'The shepherds', 'Người chăn chiên tìm tới xem trước tiên.', 'The shepherds come first to see.'],
            ],
            [
                ['bench', 'Xưởng thợ mộc', 'The carpenter workshop', 'Cậu bé lớn lên trong xưởng thợ mộc của làng.', 'The boy grows up in the carpenter workshop of the village.'],
                ['well', 'Giếng làng', 'The village well', 'Những ngày lặng lẽ ở Na-da-rét: ra giếng, đi đường làng.', 'Quiet days in Nazareth: to the well, along the village road.'],
                ['book', 'Lớn lên mỗi ngày', 'Growing each day', 'Cậu bé khôn ngoan thêm mỗi ngày giữa làng của mình.', 'The boy grows wiser each day among his own village.'],
                ['field', 'Cánh đồng quanh làng', 'Fields around the village', 'Ba mươi năm trôi qua lặng lẽ quanh làng Na-da-rét.', 'Thirty years pass quietly around Nazareth village.'],
            ],
            [
                ['reeds', 'Bờ sông Gio-đan', 'The banks of the Jordan', 'Đức Giêsu tới bờ sông Gio-đan, nơi dòng nước trong veo.', 'Jesus comes to the banks of the Jordan, where the water runs clear.'],
                ['water', 'Chịu phép rửa', 'The baptism', 'Người chịu phép rửa trong dòng nước sông Gio-đan.', 'He is baptized in the waters of the Jordan.'],
                ['dove', 'Chim bồ câu', 'The dove', 'Trời mở ra và chim bồ câu ngự xuống.', 'Heaven opens and a dove comes down.'],
                ['dunes', 'Sa mạc', 'The desert', 'Rồi Người vào sa mạc bốn mươi ngày.', 'Then he goes into the desert for forty days.'],
            ],
            [
                ['jar', 'Chum nước', 'The water jars', 'Sáu chum nước được đổ đầy ở tiệc cưới Ca-na.', 'Six water jars are filled to the brim at the wedding in Cana.'],
                ['table', 'Bàn tiệc cưới', 'The wedding feast', 'Nước hóa thành rượu ngon cho bàn tiệc.', 'Water becomes good wine for the feast.'],
                ['hill', 'Đồi Ga-li-lê', 'The Galilean hill', 'Trên đồi Ga-li-lê, đám đông ngồi xuống chờ.', 'On the Galilean hill, the crowd sits down to wait.'],
                ['basket', 'Giỏ bánh của em bé', 'The boy’s basket', 'Năm chiếc bánh và hai con cá từ giỏ của em bé hóa ra đủ cho đám đông.', 'Five loaves and two fish from the boy’s basket turn out to be enough for the crowd.'],
            ],
            [
                ['rock', 'Tảng đá lớn', 'The great rock', 'Tảng đá lớn hiện ra bên đường lên phía bắc.', 'A great rock stands beside the road up to the north.'],
                ['key', 'Chìa khóa', 'The keys', 'Người nói về tảng đá và chìa khóa.', 'He speaks of a rock and keys.'],
                ['signpost', 'Đường lên núi', 'The road up the mountain', 'Đường đá dẫn lên núi cao phía bắc.', 'The rocky road climbs to a high mountain in the north.'],
                ['mountain', 'Trên núi cao', 'High on the mountain', 'Trên núi cao, hình Người sáng chói giữa mây.', 'High on the mountain, his form shines bright between clouds.'],
            ],
            [
                ['palm', 'Cành lá trên đường', 'Branches on the road', 'Dân chúng trải áo và cành lá trên đường.', 'The crowd spreads coats and branches on the road.'],
                ['gate', 'Cổng thành', 'The city gate', 'Đức Giêsu vào Giê-ru-sa-lem giữa tiếng reo vui.', 'Jesus enters Jerusalem amid glad shouts.'],
                ['house', 'Phòng trên lầu', 'The upper room', 'Buổi tối cuối cùng trong căn phòng trên lầu.', 'The last evening in the upper room.'],
                ['loaves', 'Bánh bẻ ra', 'Bread broken', 'Người bẻ bánh cùng các bạn hữu trong bữa tối cuối.', 'He breaks bread with his friends at the last meal.'],
            ],
            [
                ['tomb', 'Mộ đá trống', 'The empty tomb', 'Sáng ngày thứ nhất, ngôi mộ đá trống, tảng đá đã lăn ra.', 'Early on the first day, the rock tomb is empty and the stone rolled away.'],
                ['signpost', 'Đường Em-mau', 'The Emmaus road', 'Hai bạn đồng hành đi trên đường Em-mau lúc tảng sáng.', 'Two companions walk the Emmaus road at dawn.'],
                ['boat', 'Bờ hồ lúc tảng sáng', 'The lakeshore at dawn', 'Bên bờ hồ lúc tảng sáng, thuyền của các bạn hữu đậu ven bờ.', 'By the lake at dawn, his friends’ boat rests at the shore.'],
                ['fire', 'Bánh bên bếp lửa', 'Bread by the fire', 'Bánh lại được bẻ ra bên bếp lửa cho các bạn hữu.', 'Bread is broken again by the fire for his friends.'],
            ],
        ],
        approach: ['Chạm màn hình khi em bé vào vòng sáng quanh mốc nhé.', 'Tap the screen when the boy steps into the glowing ring around the marker.'],
        miss: ['Đi qua mốc này rồi. Chơi lại chặng để tới đủ bốn mốc nhé.', 'Past this marker now. Replay the stage to reach all four markers.'],
        end: ['Đi hết tám chặng đường, người cuối cùng bên bờ hồ cũng có phần của mình.', 'At the end of the eight stages, the last person by the lake has a share too.'],
    };
    root.BREAD_PATH_TEXT = TEXT;
    if (typeof module !== 'undefined' && module.exports) module.exports = TEXT;
})(typeof window !== 'undefined' ? window : globalThis);
