import type { NewsArticle } from '@/src/lib/news/types';

const article: NewsArticle = {
    game: 'g9k-bread-path',
    topic: 'arcade',
    date: '2027-01-02T21:00',
    shots: [
        {
            from: 'docs/nghiep-vu/anh/bread-path/2-playing-1440x900.webp',
            crop: [180, 180, 720],
            vi: 'Chặng 1: em bé vừa dừng ở mốc Nhà của Maria, điểm bay lên phía trên, một câu kể ngắn của mốc hiện dưới khung cảnh để đọc.',
            en: 'Stage 1: the boy has just stopped at Mary’s house marker, points float up, and a short telling line of the marker appears under the scene to read.',
        },
        {
            from: 'docs/nghiep-vu/anh/bread-path/3-done-1440x900.webp',
            crop: [520, 120, 720],
            vi: 'Đi hết chặng 1: em bé tới cổng cuối nơi người thầy đứng chờ, thẻ kể hiện câu kể của chặng với “Điểm: 269 · 4/4 nơi đã tới” và nút “Chặng tiếp theo”.',
            en: 'Stage 1 finished: the boy reaches the far gate where the teacher waits, and the telling card shows this stage’s telling with “Score: 269 · 4/4 places visited” and a “Next stage” button.',
        },
        {
            from: 'docs/nghiep-vu/anh/bread-path/1-home-1440x900.webp',
            crop: [560, 30, 720],
            vi: 'Trang đầu: thẻ kể chuyện “8 Chặng Đường Bánh Thánh” với nút “Bắt đầu”, tám mốc chặng và hàng nút nghe kể tám chặng, bên cạnh là bản đồ làng Na-da-rét lúc tảng sáng.',
            en: 'The home screen: the telling card “Eight Stages of the Holy Bread Road” with its “Start” button, eight stage stops and the eight listen buttons, beside a map of Nazareth village at dawn.',
        },
    ],
    vi: {
        title: '8 Chặng Đường Bánh Thánh: cùng em bé đi trên bản đồ của tám nơi câu chuyện',
        dek: 'Em bé đi trên bản đồ của tám nơi câu chuyện diễn ra; chạm đúng lúc em vào vòng sáng quanh mốc chuyện để dừng nghe kể, từ Na-da-rét tới bờ hồ tảng sáng.',
        story: [
            'Chip đi dọc con đường làng lúc tảng sáng và gặp một em bé xách giỏ bánh. Em sắp đi một chặng đường dài: tám chặng từ Na-da-rét tới bờ hồ, và mỗi chặng là một bản đồ riêng của nơi câu chuyện diễn ra, với bốn mốc chuyện ven đường mòn.',
            'Đường đi qua những nơi quen thuộc của câu chuyện: đêm Bê-lem, thành có nghĩa là Nhà Bánh, với nhà trọ, máng cỏ và ngôi sao lớn; tiệc cưới Ca-na rồi đồi Ga-li-lê với năm chiếc bánh và hai con cá hóa đủ cho đám đông; buổi tối cuối cùng trong thành Giê-ru-sa-lem có bẻ bánh; và tảng sáng ngày thứ nhất bên bờ hồ với bếp lửa.',
            'Trong game này bạn đi cùng em bé: em tự bước theo đường mòn quanh co trên bản đồ, bạn chạm màn hình đúng lúc em vào vòng sáng quanh một mốc chuyện để em dừng lại xem chuyện. Điểm chỉ tính từ những lần dừng đó — không câu hỏi đố, ai cũng chơi được.',
        ],
        steps: [
            'Ở trang đầu, thẻ kể chuyện bên phải cho biết việc cần làm bằng một nút lớn: chưa chơi là “Bắt đầu”, đã xong vài chặng là “Chặng N” kèm tên chặng sắp tới, đang đi dở một chặng là “Đi tiếp”, đi đủ tám chặng là “Đi lại từ đầu”. Dưới thẻ là bản đồ tám mốc chặng: mốc sau khóa tới khi xong chặng trước, mốc đã xong chơi lại được. Khi đã có tiến trình, dưới nút chính hiện thêm “Đi lại từ đầu” kèm hỏi xác nhận; điểm cao nhất từng chặng vẫn giữ nguyên.',
            'Vào một chặng, em bé tự đi theo đường mòn quanh co và ống kính bám theo em. Ven đường, luân phiên hai bên, có bốn mốc chuyện của chặng đó với hình vẽ riêng, tên ngắn và một vòng sáng xanh nhạt bao quanh; tên nơi chặng diễn ra ghi ở đầu bản đồ, cuối đường là cổng chặng nơi người thầy áo trắng đứng chờ.',
            'Chạm màn hình, hoặc bấm phím cách, đúng lúc em bé vào trong vòng sáng: em dừng lại một lát, hạt sáng bắn ra, số điểm bay lên, và một câu kể ngắn của đúng mốc đó hiện dưới khung cảnh. Đứng càng giữa vòng điểm càng cao: 50 điểm gốc cộng tối đa 50 điểm theo độ giữa vòng, chạm ở mép vòng vẫn được 50 điểm gốc. Chạm ngoài vòng thì không có gì xảy ra.',
            'Em bé đi qua mốc mà chưa dừng thì vòng của mốc xám lại ở phía sau, không trừ điểm. Bốn mốc của mỗi chặng là bốn nơi, sự kiện tiêu biểu của chặng đó: chặng Bê-lem có nhà trọ, máng cỏ, ngôi sao lớn và người chăn chiên; chặng cuối có mộ đá trống, đường Em-mau, bờ hồ tảng sáng và bánh bên bếp lửa.',
            'Đi hết đường mòn, em bé tới cổng cuối của chặng. Thẻ kể hiện ra với một câu kể của chặng dưới dòng “Theo sách Tin Mừng”, điểm của chặng và số nơi đã tới, kèm nút “Chặng tiếp theo”. Tám chặng mở lần lượt theo thứ tự: Truyền Tin, đêm Bê-lem, ba mươi năm ở Na-da-rét, phép Rửa, tiệc cưới Ca-na và hóa bánh, Xê-da-rê Phi-líp-phê, vào thành Giê-ru-sa-lem với cành lá, và ngày thứ nhất trên đường Em-mau. Xong chặng tám, thẻ cuối hiện câu kết và tổng điểm cao nhất tám chặng.',
            'Ngay dưới khung cảnh có khu nghe kể của chặng hiện tại: bấm nút phát là video mở ngay tại chỗ, đúng đoạn kể của chặng đó. Đang đi dở mở video xem thì em bé vẫn bước tiếp như thường, các mốc vẫn hiện vòng sáng bình thường; bắt đầu chặng mới hoặc mở thẻ kể là video dừng ngay. Trang đầu còn có tám nút nghe kể, mỗi nút mở đúng một chặng. Tiến trình tự lưu trên máy: chặng đã xong, điểm cao nhất từng chặng và chặng đang đi dở gồm vị trí em bé; mở lại bấm “Đi tiếp” là đi tiếp đúng chỗ cũ. Nút mũi tên ở góc trên đưa về trang đầu bất cứ lúc nào.',
        ],
        tips: [
            'Chạm ngay khi em bé vừa vào vòng sáng cũng được trọn 50 điểm gốc; ở lại giữa vòng càng gần điểm tối đa 100. Đừng chờ tới phút cuối mới chạm, vì vòng chỉ đi qua trong chớp mắt.',
            'Đọc đường mòn trước khi em tới mốc: đường quanh co đổi hướng liên tục, mốc chuyện nằm lệch sang một bên đường. Nhìn trước vòng sáng ở phía nào để canh nhịp chạm vừa đúng lúc.',
            'Dừng ở mốc nào, đọc câu kể ngắn của mốc ấy dưới khung cảnh: bốn mốc là bốn lát cắt nhỏ của chặng, rồi thẻ cuối kể lại chặng bằng một câu dài hơn. Đi qua mốc chưa dừng thì mốc xám lại, chơi lại chặng để tới đủ bốn mốc.',
            'Đi qua một mốc không mất gì: mốc ấy chỉ xám lại ở phía sau và điểm không bị trừ. Chơi lại chặng đó để tới đủ cả bốn mốc và nâng điểm cao nhất của chặng.',
            'Xem video giữa chặng, em bé vẫn đi tiếp: mở đoạn kể dưới khung cảnh thì em vẫn bước và vòng sáng vẫn hiện quanh các mốc như thường. Đọc câu kể ngắn dưới dòng “Theo sách Tin Mừng” sau mỗi chặng.',
        ],
        facts: [
            'Game đếm tám chặng, mỗi chặng một bản đồ riêng và bốn mốc chuyện: tổng cộng 32 mốc trên tám bản đồ, mỗi mốc cho từ 50 tới 100 điểm tùy độ giữa vòng sáng. Một chặng tối đa 400 điểm, tổng cao nhất tám chặng là 3.200 điểm.',
            'Bốn mốc của mỗi chặng bám sát câu chuyện của chặng đó: Truyền Tin có nhà của Maria, lời chào vui, giếng làng và cổng làng; phép Rửa có bờ sông Gio-đan, dòng nước chịu phép rửa, chim bồ câu và sa mạc; hóa bánh có chum nước, bàn tiệc cưới, đồi Ga-li-lê và giỏ bánh của em bé.',
            'Trong hình, nhân vật không vẽ mặt; cuối mỗi chặng, người thầy áo trắng đứng chờ ở cổng cuối đường mòn. Cảnh thập giá không được vẽ: chặng cuối mở đầu bằng ngôi mộ đá trống ở xa lúc tảng sáng.',
            'Đoạn kể ghi “Theo sách Tin Mừng” là lời kể lại bằng lời thường của người soạn game cho từng mốc và từng chặng, không trích nguyên văn và không ghi chương câu; trong game cũng không có câu hỏi hay chấm điểm hiểu biết.',
        ],
        who: 'Hợp với các bạn thích đi đường chậm rãi mà canh đúng lúc, và cả gia đình muốn cùng đi hết tám chặng của một câu chuyện quen thuộc qua những nơi bánh được bẻ ra.',
        time: 'Mỗi chặng cỡ nửa phút tùy số lần dừng xem chuyện, cả tám chặng độ vài phút. Game tự lưu chặng đang đi dở và điểm cao nhất từng chặng trên máy, tắt đi mở lại vẫn đi tiếp được.',
        dare: 'Chặng 1 chỉ có bốn mốc chuyện ven đường làng. Bạn dừng đúng giữa vòng cả bốn lần để mỗi mốc đạt trên 75 điểm không?',
        share: {
            question: 'Tám chặng đường bánh từ Truyền Tin tới đường Em-mau',
            topic: 'đi cùng em bé qua tám nơi của câu chuyện',
        },
        note: 'Đoạn kể trong game là lời kể lại bằng lời thường, chờ người am hiểu kiểm định; điểm trong game chỉ tính từ việc dừng lại đúng mốc chuyện ven đường.',
    },
    en: {
        title: 'Eight Stages of the Holy Bread Road: walking with the boy across maps of eight places',
        dek: 'The boy walks a map of each of the eight places where the story happens; tap as he enters the glowing ring around a story marker to stop and hear its moment.',
        story: [
            'Chip walked a village road at dawn and met a little boy carrying a basket of bread. He was about to walk a long road: eight stages from Nazareth to the lakeshore, and each stage is its own map of the place where its part of the story happens, with four story markers along the winding path.',
            'The road passes the familiar places of the telling: the Bethlehem night, a town whose name means House of Bread, with its inn, manger, and great star; the wedding at Cana and then the Galilean hill where five loaves and two fish turned out to be enough for the crowd; the last evening in Jerusalem with bread broken; and the first day at dawn by the lake, with its fire.',
            'In this game you walk alongside the boy: he steps along the winding path of each map by himself, and you tap the screen just as he enters the glowing ring around a story marker so he stops to look at the moment. Points come only from those stops — no quiz questions, and everyone can play.',
        ],
        steps: [
            'On the home screen, the telling card on the right says what to do with one big button: “Start” before the first game, “Stage N” with the next stage’s name after a few stages are done, “Continue” when a stage is half walked, and “Walk again” once all eight stages are finished. Below the card sits a map of eight stops: each next stop stays locked until the stage before it is done, and finished stages can be replayed. Once there is progress, a “Start over” button appears below the main one and asks for confirmation; your best score for every stage stays.',
            'Enter a stage and the boy walks the winding path by himself while the view follows him. At the roadside, by turns on the left and right, stand the stage’s four story markers, each with its own drawing, a short name, and a pale glowing ring around it; the place’s name stands written at the start of the map, and the stage gate waits at the far end, where the teacher in white stands.',
            'Tap the screen, or press the space bar, just as the boy steps inside the glowing ring: he stops a while, sparks fly, the points float up, and a short telling line of that very marker appears under the scene. The nearer the centre of the ring, the higher the score: 50 base points plus up to 50 more for centrality, and touching at the ring’s edge still earns the base 50. Tapping outside the ring does nothing.',
            'Walk past a marker without stopping and its ring greys behind you: no points lost. The four markers of each stage are its defining places and moments: Bethlehem has the inn, the manger, the great star, and the shepherd; the last stage has the empty tomb, the Emmaus road, the dawn lakeshore, and bread by the fire.',
            'Walk to the end of the path and the boy reaches the stage gate. A telling card appears with one telling sentence of the stage under “As the Gospels tell”, the stage score and how many places were visited, plus a “Next stage” button. The eight stages open in order: the Annunciation, the Bethlehem night, thirty years at Nazareth, the baptism, the wedding at Cana and the loaves, Caesarea Philippi, into Jerusalem with branches, and the first day on the Emmaus road. After stage eight, the last card shows the closing telling and your best total across the stages.',
            'Right under the scene sits the listening strip for the current stage: press play and the video opens in place, at that stage’s own stretch of the telling. Open it mid-stage and the boy keeps walking as usual, the rings around the markers appearing as normal; starting a new stage or showing a telling card stops it at once. The home screen also has eight listen buttons, one opening at each stage. Progress saves on your device: stages finished, the best score of each stage, and the stage in progress including where the boy stands; reopen and press “Continue” to pick up at the same spot. The arrow button in the top corner returns to the home screen at any time.',
        ],
        tips: [
            'Tap right as the boy enters the glowing ring and you still earn the full base 50; nearer the centre brings the score closer to 100. Do not wait for the last moment, because the ring passes in a blink.',
            'Read the path before he nears a marker: the winding road turns throughout, and each marker stands off to one side. Look ahead to which side the ring is on, so your tap lands at the right moment.',
            'Stop at a marker and read its short telling line under the scene: four markers are four small slices of the stage, and the last card retells the stage in one longer sentence. Pass a marker unstopped and it greys; replay the stage to reach all four.',
            'Missing one marker costs nothing: it simply greys behind you and no points are deducted. Replay that stage to reach all four markers and lift its best score.',
            'Watch the video mid-stage and the boy keeps walking: open the telling under the scene and he still steps along while rings still appear around the markers as usual. Read the short telling under “As the Gospels tell” after each stage.',
        ],
        facts: [
            'The game counts eight stages, each with its own map and four story markers: 32 markers across eight maps, each marker earning from 50 to 100 points depending on how central the stop was in the ring. A stage scores at most 400 points, and the best eight stages add up to 3,200 points.',
            'Each stage’s four markers follow that stage’s story closely: the Annunciation has Mary’s house, the glad greeting, the village well, and the village gate; the baptism has the Jordan bank, the baptism water, the dove, and the desert; the loaves have the water jars, the wedding table, the Galilean hill, and the boy’s loaves.',
            'In the pictures the figures have no faces; at the end of each stage the teacher in white waits at the gate at the path’s far end. The cross is never drawn: the last stage opens with the empty rock tomb far away at dawn.',
            'The telling headed “As the Gospels tell” is retold in plain words by the game maker for each marker and each stage, with no verbatim quotation and no chapter and verse; the game also has no questions and never scores understanding.',
        ],
        who: 'Great for players who enjoy a slower walk with well-timed stops, and for families who want to walk all eight stages of a familiar story through the places where bread was broken.',
        time: 'About half a minute per stage depending on how often you stop to look, a few minutes for all eight stages. The game saves your half-walked stage and your best score per stage on your device, so you can close it and carry on later.',
        dare: 'Stage 1 has only four story markers along the village road. Can you stop near the centre of the ring all four times so each marker scores over 75?',
        share: {
            question: 'Eight stages of the bread road from the Annunciation to Emmaus',
            topic: 'walking with the boy through eight places of the story',
        },
        note: 'The telling in the game is retold in plain words by the game maker and waits for a knowledgeable reader to check it; points in the game come only from stopping at the story markers by the roadside.',
    },
    cards: {
        zh: '小男孩沿着地图上蜿蜒的小路走过故事发生的八个地方：在故事标记的发光圆圈内点击屏幕停下来聆听，从拿撒勒村庄到黎明的湖边。',
        es: 'El niño camina por el camino serpenteante de cada mapa de los ocho lugares de la historia; toca la pantalla cuando entra en el anillo brillante del marcador para detenerte y escuchar, de Nazaret al lago al amanecer.',
        hi: 'लड़का कहानी के आठ स्थानों के मानचित्र पर टेढ़े-मेढ़े रास्ते से चलता है; कहानी-चिह्न के चमकते घेरे में आते ही स्क्रीन छूकर रुकें और सुनें, नासरत से भोर के झील किनारे तक।',
        ar: 'يمشي الصبي على المسار المتعرج في خريطة كل مكان من الأماكن الثمانية للقصة؛ المس الشاشة عند دخوله الحلقة المضيئة حول علامة القصة لتتوقف وتستمع، من الناصرة إلى ضفة البحيرة عند الفجر.',
        fr: 'Le garçon suit le sentier sinueux de la carte de chacun des huit lieux de l’histoire ; touche l’écran quand il entre dans l’anneau lumineux du repère pour t’arrêter et écouter, de Nazareth au bord du lac à l’aube.',
        pt: 'O menino segue o caminho sinuoso no mapa de cada um dos oito lugares da história; toca no ecrã quando ele entra no anel brilhante do marco para parar e ouvir, de Nazaré à margem do lago ao amanhecer.',
        ru: 'Мальчик идёт по извилистой тропе на карте каждого из восьми мест истории; нажимайте на экран, когда он входит в светящееся кольцо вехи, чтобы остановиться и послушать — от Назарета до берега озера на рассвете.',
        ja: '少年は物語の8つの場所それぞれの地図で曲がりくねった小道を歩くよ。物語マーカーの光る輪に入った瞬間に画面をタップして止まり、話を聞こう。ナザレの村から夜明けの湖のほとりまで。',
        ko: '소년은 이야기가 일어난 여덟 장소 각각의 지도에서 굽이진 길을 따라 걸어요. 이야기 표식의 빛나는 고리 안에 들어오는 순간 화면을 눌러 멈추고 이야기를 들어보세요. 나사렛 마을에서 새벽 호숫가까지요.',
        it: 'Il bambino percorre il sentiero tortuoso sulla mappa di ciascuno degli otto luoghi della storia; tocca lo schermo quando entra nell’anello luminoso del segnale per fermarti ad ascoltare, da Nazareth alla riva del lago all’alba.',
    },
};

export default article;
