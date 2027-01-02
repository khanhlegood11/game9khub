import type { NewsArticle } from '@/src/lib/news/types';

const article: NewsArticle = {
    game: 'g9k-bread-path',
    topic: 'arcade',
    date: '2027-01-02T21:00',
    shots: [
        {
            from: 'docs/nghiep-vu/anh/bread-path/2-playing-1440x900.webp',
            crop: [180, 180, 720],
            vi: 'Chặng 1: em bé vừa dừng chia cho người đầu tiên, điểm bay lên phía trên, người chờ tiếp theo trong vòng sáng đã giơ bong bóng chiếc bánh.',
            en: 'Stage 1: the boy has just stopped to serve the first person, points float up, and the next person waits in the glowing ring with a bread bubble raised.',
        },
        {
            from: 'docs/nghiep-vu/anh/bread-path/3-done-1440x900.webp',
            crop: [520, 120, 720],
            vi: 'Đi hết chặng 1: em bé tới cổng cuối nơi người thầy đứng chờ, thẻ kể hiện câu kể của chặng với “Điểm: 256 · 4/4 người có phần” và nút “Chặng tiếp theo”.',
            en: 'Stage 1 finished: the boy reaches the far gate where the teacher waits, and the telling card shows this stage’s telling with “Score: 256 · 4/4 people fed” and a “Next stage” button.',
        },
        {
            from: 'docs/nghiep-vu/anh/bread-path/1-home-1440x900.webp',
            crop: [560, 30, 720],
            vi: 'Trang đầu: thẻ kể chuyện “8 Chặng Đường Bánh Thánh” với nút “Bắt đầu”, tám mốc chặng và hàng nút nghe kể tám chặng, bên cạnh là đường làng có người chờ trong vòng sáng.',
            en: 'The home screen: the telling card “Eight Stages of the Holy Bread Road” with its “Start” button, eight stage stops and the eight listen buttons, beside a village road where a person waits in a glowing ring.',
        },
    ],
    vi: {
        title: '8 Chặng Đường Bánh Thánh: cùng em bé mang giỏ đi qua tám chặng',
        dek: 'Chạm màn hình đúng lúc em bé vào vòng sáng để dừng lại chia bánh: tám chặng từ Truyền Tin tới đường Em-mau, giỏ đầy lại giữa đường ở bốn chặng.',
        story: [
            'Chip đi dọc con đường làng lúc tảng sáng và gặp một em bé xách giỏ bánh cá. Em sắp đi một chặng đường dài: tám chặng từ Na-da-rét tới bờ hồ, chặng nào cũng có người chờ bên đường với bong bóng bánh hay cá trên đầu.',
            'Đường đi qua những nơi quen thuộc của câu chuyện: đêm Bê-lem, thành có nghĩa là Nhà Bánh; tiệc cưới Ca-na rồi đồi Ga-li-lê với năm chiếc bánh và hai con cá hóa đủ cho đám đông; buổi tối cuối cùng trong thành Giê-ru-sa-lem có bẻ bánh; và tảng sáng ngày thứ nhất bên bờ hồ.',
            'Trong game này bạn đi cùng em bé: em tự bước dọc đường, bạn chạm màn hình đúng lúc em vào vòng sáng quanh người chờ để em dừng lại chia bánh cá. Điểm chỉ tính từ những lần dừng chia đó — không câu hỏi đố, ai cũng chơi được.',
        ],
        steps: [
            'Ở trang đầu, thẻ kể chuyện bên phải cho biết việc cần làm bằng một nút lớn: chưa chơi là “Bắt đầu”, đã xong vài chặng là “Chặng N” kèm tên chặng sắp tới, đang đi dở một chặng là “Đi tiếp”, đi đủ tám chặng là “Đi lại từ đầu”. Dưới thẻ là bản đồ tám mốc chặng: mốc sau khóa tới khi xong chặng trước, mốc đã xong chơi lại được. Khi đã có tiến trình, dưới nút chính hiện thêm “Đi lại từ đầu” kèm hỏi xác nhận; điểm cao nhất từng chặng vẫn giữ nguyên.',
            'Vào một chặng, em bé tự đi từ trái sang phải và ống kính bám theo em. Người chờ đứng ven đường, trên đầu là bong bóng bánh, cá, hoặc cả hai; quanh mỗi người chờ có một vòng sáng xanh nhạt. Dưới khung cảnh là hai giỏ cho biết bánh và cá còn lại trong giỏ, tối đa bốn bánh và ba cá.',
            'Chạm màn hình, hoặc bấm phím cách, đúng lúc em bé vào trong vòng sáng: em dừng lại, bánh và cá bay từ giỏ tới người đó, kèm hạt sáng và số điểm bay lên. Đứng càng giữa vòng điểm càng cao: 50 điểm gốc cộng tối đa 50 điểm theo độ giữa vòng, chạm ở mép vòng vẫn được 50 điểm gốc. Chạm ngoài vòng thì không có gì xảy ra.',
            'Em bé đi qua người chờ mà chưa dừng thì người ấy xám lại ở phía sau, không trừ điểm và không ai bị bỏ đói. Người xin cả hai món cần được chia cả bánh lẫn cá mới tính là có phần trọn vẹn. Bốn chặng ở giữa đường có mốc giỏ đầy lại ven đường, game nhắc “Giỏ đầy lại rồi. Đi tiếp thôi.”; nhu cầu bánh cá của mỗi đoạn đường vừa đúng sức chứa của giỏ tới mốc đầy lại đó.',
            'Đi hết đường, em bé tới cổng cuối nơi người thầy áo trắng đứng chờ. Thẻ kể hiện ra với một câu kể của chặng dưới dòng “Theo sách Tin Mừng”, điểm của chặng và số người có phần, kèm nút “Chặng tiếp theo”. Tám chặng mở lần lượt theo thứ tự: Truyền Tin, đêm Bê-lem, ba mươi năm ở Na-da-rét, phép Rửa, tiệc cưới Ca-na và hóa bánh, Xê-da-rê Phi-líp-phê, vào thành Giê-ru-sa-lem với cành lá, và ngày thứ nhất trên đường Em-mau. Xong chặng tám, thẻ cuối hiện câu kết và tổng điểm cao nhất tám chặng.',
            'Ngay dưới hai giỏ có khu nghe kể của chặng hiện tại: bấm nút phát là video mở ngay tại chỗ, đúng đoạn kể của chặng đó. Đang đi dở mở video xem thì em bé vẫn bước tiếp như thường, người chờ vẫn hiện vòng sáng bình thường; bắt đầu chặng mới hoặc mở thẻ kể là video dừng ngay. Trang đầu còn có tám nút nghe kể, mỗi nút mở đúng một chặng. Tiến trình tự lưu trên máy: chặng đã xong, điểm cao nhất từng chặng và chặng đang đi dở gồm vị trí em bé; mở lại bấm “Đi tiếp” là đi tiếp đúng chỗ cũ. Nút mũi tên ở góc trên đưa về trang đầu bất cứ lúc nào.',
        ],
        tips: [
            'Chạm ngay khi em bé vừa vào vòng sáng cũng được trọn 50 điểm gốc; ở lại giữa vòng càng gần điểm tối đa 100. Đừng chờ tới phút cuối mới chạm, vì vòng chỉ đi qua trong chớp mắt.',
            'Đọc bong bóng trên đầu người chờ trước khi em tới gần: bánh, cá hay cả hai đều vẽ rõ. Người xin cả hai món cần giỏ còn đủ cả hai, nên để ý hai giỏ ở dưới màn hình.',
            'Giỏ đầy lại ở giữa bốn chặng: phép Rửa, tiệc cưới Ca-na và hóa bánh, Xê-da-rê Phi-líp-phê, vào thành Giê-ru-sa-lem. Mỗi đoạn đường trước mốc đầy lại đều vừa sức giỏ, nên cứ chia mỗi người chạm đúng lúc là đủ.',
            'Bỏ lỡ một người không mất gì: người ấy chỉ xám lại ở phía sau và điểm không bị trừ. Chơi lại chặng đó để chia đủ hết mọi người và nâng điểm cao nhất của chặng.',
            'Xem video giữa chặng, em bé vẫn đi tiếp: mở đoạn kể dưới giỏ thì em vẫn bước và vòng sáng vẫn hiện quanh người chờ như thường. Đọc câu kể ngắn dưới dòng “Theo sách Tin Mừng” sau mỗi chặng.',
        ],
        facts: [
            'Game đếm tám chặng với 53 người chờ dọc đường: bốn người ở chặng Truyền Tin, sáu người ở đêm Bê-lem và sáu người ở ba mươi năm Na-da-rét, rồi bảy, chín, tám, bảy và sáu người ở năm chặng còn lại. Mỗi người cho từ 50 tới 100 điểm tùy độ giữa vòng sáng.',
            'Giỏ của em bé chứa tối đa bốn bánh và ba cá; bốn chặng có mốc giỏ đầy lại giữa đường. Nhu cầu bánh cá của từng đoạn đường trước mốc đầy lại vừa đúng sức chứa của giỏ, nên không bao giờ thiếu món cho người chờ tới điểm đầy lại kế tiếp.',
            'Trong hình, nhân vật không vẽ mặt; cuối mỗi chặng, người thầy áo trắng đứng chờ ở cổng cuối đường. Cảnh thập giá không được vẽ: chặng cuối chỉ hiện ngôi mộ đá trống ở xa lúc tảng sáng.',
            'Đoạn kể ghi “Theo sách Tin Mừng” là lời kể lại bằng lời thường của người soạn game cho từng chặng, không trích nguyên văn và không ghi chương câu; trong game cũng không có câu hỏi hay chấm điểm hiểu biết.',
        ],
        who: 'Hợp với các bạn thích đi đường chậm rãi mà canh đúng lúc, và cả gia đình muốn cùng đi hết tám chặng của một câu chuyện quen thuộc qua những nơi bánh được bẻ ra.',
        time: 'Mỗi chặng cỡ nửa phút tùy số lần dừng chia, cả tám chặng độ vài phút. Game tự lưu chặng đang đi dở và điểm cao nhất từng chặng trên máy, tắt đi mở lại vẫn đi tiếp được.',
        dare: 'Chặng 1 chỉ có bốn người chờ bánh. Bạn dừng đúng giữa vòng cả bốn lần để mỗi người đạt trên 75 điểm không?',
        share: {
            question: 'Tám chặng đường bánh từ Truyền Tin tới đường Em-mau',
            topic: 'đi cùng em bé mang giỏ qua tám chặng',
        },
        note: 'Đoạn kể trong game là lời kể lại bằng lời thường, chờ người am hiểu kiểm định; điểm trong game chỉ tính từ việc dừng lại chia bánh cá cho người chờ bên đường.',
    },
    en: {
        title: 'Eight Stages of the Holy Bread Road: walking with the boy and his basket through eight stages',
        dek: 'Tap just as the boy steps into the glowing ring to stop and share: eight stages from the Annunciation to Emmaus, basket refills mid-road in four stages.',
        story: [
            'Chip walked a village road at dawn and met a little boy carrying a basket of bread and fish. He was about to walk a long road: eight stages from Nazareth to the lakeshore, with people waiting at the roadside at every stage, bread or fish bubbles over their heads.',
            'The road passes the familiar places of the telling: the Bethlehem night, a town whose name means House of Bread; the wedding at Cana and then the Galilean hill where five loaves and two fish turned out to be enough for the crowd; the last evening in Jerusalem with bread broken; and the first day at dawn by the lake.',
            'In this game you walk alongside the boy: he steps along the road by himself, and you tap the screen just as he enters the glowing ring around a waiting person so he stops to share bread and fish. Points come only from those stops — no quiz questions, and everyone can play.',
        ],
        steps: [
            'On the home screen, the telling card on the right says what to do with one big button: “Start” before the first game, “Stage N” with the next stage’s name after a few stages are done, “Continue” when a stage is half walked, and “Walk again” once all eight stages are finished. Below the card sits a map of eight stops: each next stop stays locked until the stage before it is done, and finished stages can be replayed. Once there is progress, a “Start over” button appears below the main one and asks for confirmation; your best score for every stage stays.',
            'Enter a stage and the boy walks from left to right by himself while the view follows him. Waiting people stand at the roadside with bread, fish, or both bubbles over their heads, and a pale glowing ring circles each waiting person. Under the scene, two baskets show how much bread and fish remain, at most four loaves and three fish.',
            'Tap the screen, or press the space bar, just as the boy steps inside the glowing ring: he stops, bread and fish fly from the basket to that person, with a sparkle and the points floating up. The nearer the centre of the ring, the higher the score: 50 base points plus up to 50 more for centrality, and touching at the ring’s edge still earns the base 50. Tapping outside the ring does nothing.',
            'Walk past a waiting person without stopping and that person greys behind you: no points lost, and nobody is left hungry. A person asking for both items needs both bread and fish to count as fully served. Four stages have a basket-refill point at the roadside halfway along, where the game says “The basket is full again. Walk on.”; each stretch of road asks for no more than the basket can hold until the next refill.',
            'Walk to the end and the boy reaches the far gate where the teacher in white waits. A telling card appears with one telling sentence of the stage under “As the Gospels tell”, the stage score and how many people were served, plus a “Next stage” button. The eight stages open in order: the Annunciation, the Bethlehem night, thirty years at Nazareth, the baptism, the wedding at Cana and the loaves, Caesarea Philippi, into Jerusalem with branches, and the first day on the Emmaus road. After stage eight, the last card shows the closing telling and your best total across the stages.',
            'Right under the two baskets sits the listening strip for the current stage: press play and the video opens in place, at that stage’s own stretch of the telling. Open it mid-stage and the boy keeps walking as usual, the rings around waiting people appearing as normal; starting a new stage or showing a telling card stops it at once. The home screen also has eight listen buttons, one opening at each stage. Progress saves on your device: stages finished, the best score of each stage, and the stage in progress including where the boy stands; reopen and press “Continue” to pick up at the same spot. The arrow button in the top corner returns to the home screen at any time.',
        ],
        tips: [
            'Tap right as the boy enters the glowing ring and you still earn the full base 50; nearer the centre brings the score closer to 100. Do not wait for the last moment, because the ring passes in a blink.',
            'Read the bubble over each waiting person’s head before the boy draws near: bread, fish, or both are drawn clearly. A person asking for both needs both still in the basket, so watch the two baskets under the scene.',
            'The basket refills halfway along four stages: the baptism, the wedding at Cana and the loaves, Caesarea Philippi, and into Jerusalem with branches. Every stretch before a refill point fits what the basket can hold, so serve each person at the right moment and there will be enough.',
            'Missing one person costs nothing: they simply grey behind you and no points are deducted. Replay that stage to serve everyone and lift its best score.',
            'Watch the video mid-stage and the boy keeps walking: open the telling under the baskets and he still steps along while rings still appear around waiting people as usual. Read the short telling under “As the Gospels tell” after each stage.',
        ],
        facts: [
            'The game counts eight stages with 53 waiting people along the road: four people in the Annunciation stage, six in the Bethlehem night and six in the thirty years at Nazareth, then seven, nine, eight, seven and six people in the five remaining stages. Each person earns from 50 to 100 points depending on how central the stop was in the ring.',
            'The boy’s basket holds at most four loaves and three fish, and four stages have a refill point halfway along. The bread and fish asked for on each stretch before a refill point fit exactly what the basket can hold, so no waiting person ever lacks their item before the next refill.',
            'In the pictures the figures have no faces; at the end of each stage the teacher in white waits at the gate at the road’s far end. The cross is never drawn: the last stage only shows the empty rock tomb far away at dawn.',
            'The telling headed “As the Gospels tell” is retold in plain words by the game maker for each stage, with no verbatim quotation and no chapter and verse; the game also has no questions and never scores understanding.',
        ],
        who: 'Great for players who enjoy a slower walk with well-timed stops, and for families who want to walk all eight stages of a familiar story through the places where bread was broken.',
        time: 'About half a minute per stage depending on how often you stop to share, a few minutes for all eight stages. The game saves your half-walked stage and your best score per stage on your device, so you can close it and carry on later.',
        dare: 'Stage 1 has only four people waiting for bread. Can you stop near the centre of the ring all four times so each person scores over 75?',
        share: {
            question: 'Eight stages of the bread road from the Annunciation to Emmaus',
            topic: 'walking with the boy and his basket through eight stages',
        },
        note: 'The telling in the game is retold in plain words by the game maker and waits for a knowledgeable reader to check it; points in the game come only from stopping to share bread and fish with the people waiting at the roadside.',
    },
    cards: {
        zh: '在小男孩走进发光的圆圈时点击屏幕停下来分享面包和鱼：从报喜到以马忤斯之路共八个阶段，其中四个阶段中途篮子会补满。',
        es: 'Toca la pantalla justo cuando el niño entra en el anillo brillante para detenerte a compartir pan y pescado: ocho etapas, desde la Anunciación hasta el camino de Emaús, con la cesta que se rellena a mitad de camino en cuatro etapas.',
        hi: 'चमकते घेरे में लड़का आते ही स्क्रीन छूकर रुकें और रोटी-मछली बाँटें: घोषणा से एम्माऊस के रास्ते तक आठ चरण, चार चरणों में रास्ते के बीच टोकरी फिर भर जाती है।',
        ar: 'المس الشاشة فور دخول الصبي إلى الحلقة المضيئة لتتوقف وتشارك الخبز والسمك: ثماني مراحل من البشارة إلى طريق عمواس، والسلة تُملأ من جديد في منتصف الطريق في أربع مراحل.',
        fr: 'Touche l’écran juste quand le garçon entre dans l’anneau lumineux pour t’arrêter et partager pain et poisson : huit étapes, de l’Annonciation au chemin d’Emmaüs, avec le panier qui se remplit en route à quatre étapes.',
        pt: 'Toque no ecrã assim que o menino entra no anel brilhante para parar e partilhar pão e peixe: oito etapas, da Anunciação à estrada de Emaús, com a cesta a encher-se a meio do caminho em quatro etapas.',
        ru: 'Нажимайте на экран, как только мальчик входит в светящееся кольцо, чтобы остановиться и поделиться хлебом и рыбой: восемь этапов от Благовещения до дороги в Эммаус, корзина пополняется в середине пути на четырёх этапах.',
        ja: '少年が光る輪に入った瞬間に画面をタップして止まり、パンと魚を分けよう。受胎告知からエマオへの道まで8ステージ、4つのステージでは途中でかごが満たされるよ。',
        ko: '소년이 빛나는 고리 안에 들어오는 순간 화면을 눌러 멈추고 빵과 물고기를 나누세요. 수태고지부터 엠마오 길까지 여덟 단계, 네 단계에서는 길 중간에 바구니가 다시 채워져요.',
        it: 'Tocca lo schermo appena il bambino entra nell’anello luminoso per fermarti a condividere pane e pesce: otto tappe, dall’Annunciazione alla strada di Emmaus, con il cesto che si riempie a metà strada in quattro tappe.',
    },
};

export default article;
