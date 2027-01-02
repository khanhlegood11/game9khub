import type { NewsArticle } from '@/src/lib/news/types';

const article: NewsArticle = {
    game: 'g9k-bread-path',
    topic: 'arcade',
    date: '2027-01-02T21:00',
    shots: [
        {
            from: 'docs/nghiep-vu/anh/bread-path/2-playing-1440x900.webp',
            crop: [180, 180, 720],
            vi: 'Chặng 1: em bé vừa đi tới mốc Nhà của Maria sau cú bấm đúng thứ tự đầu tiên, 100 điểm bay lên phía trên, một câu kể ngắn của mốc hiện dưới khung cảnh để đọc.',
            en: 'Stage 1: the boy has just walked to Mary’s house, the first marker tapped in order, 100 points float up, and a short telling line of the marker appears under the scene to read.',
        },
        {
            from: 'docs/nghiep-vu/anh/bread-path/3-done-1440x900.webp',
            crop: [520, 120, 720],
            vi: 'Đi hết chặng 1: em bé tới cổng cuối nơi người thầy đứng chờ, thẻ kể hiện câu kể của chặng với “Điểm: 400 · 4/4 nơi đã tới” và nút “Chặng tiếp theo”.',
            en: 'Stage 1 finished: the boy reaches the far gate where the teacher waits, and the telling card shows this stage’s telling with “Score: 400 · 4/4 places visited” and a “Next stage” button.',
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
        dek: 'Em bé đứng chờ trên bản đồ của tám nơi câu chuyện; bấm các mốc chuyện theo đúng thứ tự đường đi, từ Na-da-rét tới bờ hồ tảng sáng.',
        story: [
            'Chip đi dọc con đường làng lúc tảng sáng và gặp một em bé xách giỏ bánh. Em sắp đi một chặng đường dài: tám chặng từ Na-da-rét tới bờ hồ, và mỗi chặng là một bản đồ riêng của nơi câu chuyện diễn ra, với bốn mốc chuyện ven đường mòn.',
            'Đường đi qua những nơi quen thuộc của câu chuyện: đêm Bê-lem, thành có nghĩa là Nhà Bánh, với nhà trọ, máng cỏ và ngôi sao lớn; tiệc cưới Ca-na rồi đồi Ga-li-lê với năm chiếc bánh và hai con cá hóa đủ cho đám đông; buổi tối cuối cùng trong thành Giê-ru-sa-lem có bẻ bánh; và tảng sáng ngày thứ nhất bên bờ hồ với bếp lửa.',
            'Trong game này bạn đi cùng em bé: em đứng chờ ở đầu đường mòn, bạn bấm vào mốc chuyện tiếp theo ven đường — đúng thứ tự em sẽ đi qua — em đi tới đó và dừng lại cho đọc chuyện. Điểm chỉ tính từ những lần tới mốc đúng thứ tự đó — không câu hỏi đố, ai cũng chơi được.',
        ],
        steps: [
            'Ở trang đầu, thẻ kể chuyện bên phải cho biết việc cần làm bằng một nút lớn: chưa chơi là “Bắt đầu”, đã xong vài chặng là “Chặng N” kèm tên chặng sắp tới, đang đi dở một chặng là “Đi tiếp”, đi đủ tám chặng là “Đi lại từ đầu”. Dưới thẻ là bản đồ tám mốc chặng: mốc sau khóa tới khi xong chặng trước, mốc đã xong chơi lại được. Khi đã có tiến trình, dưới nút chính hiện thêm “Đi lại từ đầu” kèm hỏi xác nhận; điểm cao nhất từng chặng vẫn giữ nguyên.',
            'Vào một chặng, em bé đứng chờ ở đầu đường mòn và ống kính bám theo em. Ven đường, luân phiên hai bên, có bốn mốc chuyện của chặng đó với hình vẽ riêng, tên ngắn và một vòng sáng bao quanh; mốc cần bấm tới có vòng sáng nhấp nháy nổi bật hơn hẳn. Tên nơi chặng diễn ra ghi ở đầu bản đồ, cuối đường là cổng chặng nơi người thầy áo trắng đứng chờ.',
            'Chạm vào mốc chuyện cần tới tiếp theo, đúng thứ tự đường đi, hoặc bấm phím cách: em bé đi tới mốc đó, dừng lại một lát, hạt sáng bắn ra, 100 điểm bay lên, và một câu kể ngắn của đúng mốc đó hiện dưới khung cảnh. Bấm nhầm mốc khác thì em đứng yên, game nhắc bấm mốc tiếp theo. Tới đủ bốn mốc, cổng cuối chặng nhấp nháy — bấm vào cổng để kết thúc chặng.',
            'Em bé không tự đi đoạn nào: em chỉ đi khi bấm đúng mốc tiếp theo, nên không có chuyện đi qua mốc nào bị bỏ lỡ. Bốn mốc của mỗi chặng là bốn nơi, sự kiện tiêu biểu của chặng đó: chặng Bê-lem có nhà trọ, máng cỏ, ngôi sao lớn và người chăn chiên; chặng cuối có mộ đá trống, đường Em-mau, bờ hồ tảng sáng và bánh bên bếp lửa.',
            'Đi hết đường mòn, em bé tới cổng cuối của chặng. Thẻ kể hiện ra với một câu kể của chặng dưới dòng “Theo sách Tin Mừng”, điểm của chặng và số nơi đã tới, kèm nút “Chặng tiếp theo”. Tám chặng mở lần lượt theo thứ tự: Truyền Tin, đêm Bê-lem, ba mươi năm ở Na-da-rét, phép Rửa, tiệc cưới Ca-na và hóa bánh, Xê-da-rê Phi-líp-phê, vào thành Giê-ru-sa-lem với cành lá, và ngày thứ nhất trên đường Em-mau. Xong chặng tám, thẻ cuối hiện câu kết và tổng điểm cao nhất tám chặng.',
            'Ngay dưới khung cảnh có khu nghe kể của chặng hiện tại: bấm nút phát là video mở ngay tại chỗ, đúng đoạn kể của chặng đó. Đang đi dở mở video xem thì em bé vẫn đi tiếp như thường mỗi khi bấm mốc; video phát liền không dừng khi qua chặng mới hay khi thẻ kể hiện ra — giống game Ô Cửa Kính — chỉ dừng khi bấm nút Đóng ở khung video hoặc quay về trang đầu. Trang đầu còn có tám nút nghe kể, mỗi nút mở đúng một chặng. Tiến trình tự lưu trên máy: chặng đã xong, điểm cao nhất từng chặng và chặng đang đi dở gồm vị trí em bé; mở lại bấm “Đi tiếp” là đi tiếp đúng chỗ cũ. Nút mũi tên ở góc trên đưa về trang đầu bất cứ lúc nào.',
        ],
        tips: [
            'Tìm mốc có vòng sáng nhấp nháy nổi bật rồi bấm vào đó: các mốc chưa tới lượt chỉ hiện vòng thường, còn mốc tiếp theo nhấp nháy mạnh, và cổng cuối chặng cũng nhấp nháy sau mốc thứ tư.',
            'Đọc đường mòn trước khi bấm: đường quanh co đổi hướng liên tục, mốc chuyện nằm lệch sang một bên đường. Nhìn quanh em bé để tìm vòng sáng nhấp nháy của mốc tiếp theo; mốc đang ở ngoài khung nhìn thì bấm phím cách cũng tới được.',
            'Tới mốc nào, đọc câu kể ngắn của mốc ấy dưới khung cảnh: bốn mốc là bốn lát cắt nhỏ của chặng, rồi thẻ cuối kể lại chặng bằng một câu dài hơn. Bấm sai thứ tự không mất gì, em bé chỉ đứng yên chờ mốc đúng.',
            'Bấm sai thứ tự không mất gì: em bé đứng yên tại chỗ và game nhắc bấm mốc tiếp theo, điểm không bị trừ. Chơi lại chặng đó để bấm lại từ đầu và giữ điểm cao nhất của chặng.',
            'Xem video giữa chặng, em bé vẫn đi tiếp: mở đoạn kể dưới khung cảnh thì video phát liền qua cả chặng mới và thẻ kể, giống game Ô Cửa Kính. Đọc câu kể ngắn dưới dòng “Theo sách Tin Mừng” sau mỗi chặng.',
        ],
        facts: [
            'Game đếm tám chặng, mỗi chặng một bản đồ riêng và bốn mốc chuyện: tổng cộng 32 mốc trên tám bản đồ, mỗi mốc tới đúng thứ tự cho 100 điểm. Một chặng tối đa 400 điểm, tổng cao nhất tám chặng là 3.200 điểm.',
            'Bốn mốc của mỗi chặng bám sát câu chuyện của chặng đó: Truyền Tin có nhà của Maria, lời chào vui, giếng làng và cổng làng; phép Rửa có bờ sông Gio-đan, dòng nước chịu phép rửa, chim bồ câu và sa mạc; hóa bánh có chum nước, bàn tiệc cưới, đồi Ga-li-lê và giỏ bánh của em bé.',
            'Trong hình, nhân vật không vẽ mặt; cuối mỗi chặng, người thầy áo trắng đứng chờ ở cổng cuối đường mòn. Cảnh thập giá không được vẽ: chặng cuối mở đầu bằng ngôi mộ đá trống ở xa lúc tảng sáng.',
            'Đoạn kể ghi “Theo sách Tin Mừng” là lời kể lại bằng lời thường của người soạn game cho từng mốc và từng chặng, không trích nguyên văn và không ghi chương câu; trong game cũng không có câu hỏi hay chấm điểm hiểu biết.',
        ],
        who: 'Hợp với các bạn thích đi đường chậm rãi mà canh đúng lúc, và cả gia đình muốn cùng đi hết tám chặng của một câu chuyện quen thuộc qua những nơi bánh được bẻ ra.',
        time: 'Mỗi chặng cỡ nửa phút tùy số lần dừng xem chuyện, cả tám chặng độ vài phút. Game tự lưu chặng đang đi dở và điểm cao nhất từng chặng trên máy, tắt đi mở lại vẫn đi tiếp được.',
        dare: 'Chặng 1 chỉ có bốn mốc chuyện ven đường làng. Bạn bấm đúng thứ tự cả bốn mốc rồi bấm cổng cuối chặng để đạt tối đa 400 điểm không?',
        share: {
            question: 'Tám chặng đường bánh từ Truyền Tin tới đường Em-mau',
            topic: 'đi cùng em bé qua tám nơi của câu chuyện',
        },
        note: 'Đoạn kể trong game là lời kể lại bằng lời thường, chờ người am hiểu kiểm định; điểm trong game chỉ tính từ việc tới đúng thứ tự các mốc chuyện ven đường.',
    },
    en: {
        title: 'Eight Stages of the Holy Bread Road: walking with the boy across maps of eight places',
        dek: 'The boy waits on a map of each story place; tap the story markers in road order, from Nazareth to the dawn lakeshore.',
        story: [
            'Chip walked a village road at dawn and met a little boy carrying a basket of bread. He was about to walk a long road: eight stages from Nazareth to the lakeshore, and each stage is its own map of the place where its part of the story happens, with four story markers along the winding path.',
            'The road passes the familiar places of the telling: the Bethlehem night, a town whose name means House of Bread, with its inn, manger, and great star; the wedding at Cana and then the Galilean hill where five loaves and two fish turned out to be enough for the crowd; the last evening in Jerusalem with bread broken; and the first day at dawn by the lake, with its fire.',
            'In this game you walk alongside the boy: he waits at the head of the path, and you tap the next story marker at the roadside — in the order he will pass them — so he walks there and stops for you to read the moment. Points come only from reaching those markers in order — no quiz questions, and everyone can play.',
        ],
        steps: [
            'On the home screen, the telling card on the right says what to do with one big button: “Start” before the first game, “Stage N” with the next stage’s name after a few stages are done, “Continue” when a stage is half walked, and “Walk again” once all eight stages are finished. Below the card sits a map of eight stops: each next stop stays locked until the stage before it is done, and finished stages can be replayed. Once there is progress, a “Start over” button appears below the main one and asks for confirmation; your best score for every stage stays.',
            'Enter a stage and the boy waits at the head of the path while the view follows him. At the roadside, by turns on the left and right, stand the stage’s four story markers, each with its own drawing, a short name, and a ring around it; the marker to tap next pulses far more brightly than the rest. The place’s name stands written at the start of the map, and the stage gate waits at the far end, where the teacher in white stands.',
            'Tap the next story marker in road order, or press the space bar: the boy walks to that marker, stops a while, sparks fly, 100 points float up, and a short telling line of that very marker appears under the scene. Tap a wrong marker and he stays put while the game reminds you of the next one. With all four reached, the far gate pulses — tap it to end the stage.',
            'The boy never walks a stretch on his own: he walks only at the right tap, so no marker can ever be walked past and missed. The four markers of each stage are its defining places and moments: Bethlehem has the inn, the manger, the great star, and the shepherd; the last stage has the empty tomb, the Emmaus road, the dawn lakeshore, and bread by the fire.',
            'Walk to the end of the path and the boy reaches the stage gate. A telling card appears with one telling sentence of the stage under “As the Gospels tell”, the stage score and how many places were visited, plus a “Next stage” button. The eight stages open in order: the Annunciation, the Bethlehem night, thirty years at Nazareth, the baptism, the wedding at Cana and the loaves, Caesarea Philippi, into Jerusalem with branches, and the first day on the Emmaus road. After stage eight, the last card shows the closing telling and your best total across the stages.',
            'Right under the scene sits the listening strip for the current stage: press play and the video opens in place, at that stage’s own stretch of the telling. Open it mid-stage and the boy keeps walking as usual at every tap; the video plays on without stopping across a new stage or a telling card — like the glass windows game — and stops only at the Close button on the video frame or on the way back home. The home screen also has eight listen buttons, one opening at each stage. Progress saves on your device: stages finished, the best score of each stage, and the stage in progress including where the boy stands; reopen and press “Continue” to pick up at the same spot. The arrow button in the top corner returns to the home screen at any time.',
        ],
        tips: [
            'Find the marker whose ring pulses brightly and tap it: markers not yet due show a plain ring, the next one pulses hard, and the far gate pulses after the fourth marker.',
            'Read the path before tapping: the winding road turns throughout, and each marker stands off to one side. Look around the boy for the next pulsing ring; when that marker is out of view, the space bar reaches it just the same.',
            'Reach a marker and read its short telling line under the scene: four markers are four small slices of the stage, and the last card retells the stage in one longer sentence. Tap out of order and nothing is lost; the boy simply waits for the right marker.',
            'Tapping out of order costs nothing: the boy stays put and the game reminds you of the next marker, with no points deducted. Replay that stage to tap through it again and keep its best score.',
            'Watch the video mid-stage and the boy keeps walking: open the telling under the scene and the video plays on across the next stage and its telling card, like the glass windows game. Read the short telling under “As the Gospels tell” after each stage.',
        ],
        facts: [
            'The game counts eight stages, each with its own map and four story markers: 32 markers across eight maps, each marker reached in the right order earning 100 points. A stage scores at most 400 points, and the best eight stages add up to 3,200 points.',
            'Each stage’s four markers follow that stage’s story closely: the Annunciation has Mary’s house, the glad greeting, the village well, and the village gate; the baptism has the Jordan bank, the baptism water, the dove, and the desert; the loaves have the water jars, the wedding table, the Galilean hill, and the boy’s loaves.',
            'In the pictures the figures have no faces; at the end of each stage the teacher in white waits at the gate at the path’s far end. The cross is never drawn: the last stage opens with the empty rock tomb far away at dawn.',
            'The telling headed “As the Gospels tell” is retold in plain words by the game maker for each marker and each stage, with no verbatim quotation and no chapter and verse; the game also has no questions and never scores understanding.',
        ],
        who: 'Great for players who enjoy a slower walk with well-timed stops, and for families who want to walk all eight stages of a familiar story through the places where bread was broken.',
        time: 'About half a minute per stage depending on how often you stop to look, a few minutes for all eight stages. The game saves your half-walked stage and your best score per stage on your device, so you can close it and carry on later.',
        dare: 'Stage 1 has only four story markers along the village road. Can you tap all four in order, then the far gate, for the full 400 points?',
        share: {
            question: 'Eight stages of the bread road from the Annunciation to Emmaus',
            topic: 'walking with the boy through eight places of the story',
        },
        note: 'The telling in the game is retold in plain words by the game maker and waits for a knowledgeable reader to check it; points in the game come only from reaching the story markers by the roadside in order.',
    },
    cards: {
        zh: '小男孩站在故事八个地点的地图上等待；按路线顺序点击故事标记，他会逐个走到每个地方聆听，从拿撒勒村庄到黎明的湖边。',
        es: 'El niño espera en el mapa de cada lugar de la historia; toca los marcadores en el orden del camino para que camine de lugar en lugar y escuche cada momento, de Nazaret a la orilla del lago al amanecer.',
        hi: 'लड़का कहानी के हर स्थान के मानचित्र पर प्रतीक्षा करता है; रास्ते के क्रम में कहानी-चिह्नों को छुएँ ताकि वह जगह-जगह चलकर हर क्षण सुने, नासरत से भोर के झील किनारे तक।',
        ar: 'ينتظر الصبي على خريطة كل مكان من أماكن القصة؛ المس علامات القصة بترتيب الطريق ليمشي من مكان إلى آخر ويسمع كل لحظة، من الناصرة إلى ضفة البحيرة عند الفجر.',
        fr: 'Le garçon attend sur la carte de chaque lieu de l’histoire ; touche les repères dans l’ordre du chemin pour qu’il marche de lieu en lieu et écoute chaque moment, de Nazareth au bord du lac à l’aube.',
        pt: 'O menino espera no mapa de cada lugar da história; toca nos marcos pela ordem do caminho para ele caminhar de lugar em lugar e ouvir cada momento, de Nazaré à margem do lago ao amanhecer.',
        ru: 'Мальчик ждёт на карте каждого места истории; нажимайте на вехи в порядке пути, чтобы он шёл от места к месту и слушал каждый момент — от Назарета до берега озера на рассвете.',
        ja: '少年は物語の場所ごとの地図で待っているよ。道の順番に物語マーカーをタップすると、場所から場所へ歩いてそれぞれの話を聞けるよ。ナザレの村から夜明けの湖のほとりまで。',
        ko: '소년은 이야기의 장소마다 지도에서 기다려요. 길 순서대로 이야기 표식을 누르면 장소마다 걸어가 각 순간을 들어요. 나사렛 마을에서 새벽 호숫가까지요.',
        it: 'Il bambino aspetta sulla mappa di ogni luogo della storia; tocca i segnali nell’ordine del percorso così cammina di luogo in luogo e ascolta ogni momento, da Nazareth alla riva del lago all’alba.',
    },
};

export default article;
