import type { NewsArticle } from '@/src/lib/news/types';

const article: NewsArticle = {
    game: 'g9k-share-bread',
    topic: 'arcade',
    date: '2027-01-02T21:00',
    shots: [
        {
            from: 'docs/nghiep-vu/anh/share-bread/2-playing-1440x900.webp',
            crop: [300, 80, 720],
            vi: 'Đang chia đợt 1: một nhóm giơ bong bóng chiếc bánh chờ được đưa, người thầy áo trắng đứng trên đồi nhìn xuống mười hai chỗ ngồi, giỏ bánh ở góc dưới chờ lượt cầm.',
            en: 'Sharing round 1: one group holds up a bread bubble waiting to be served, the teacher in white stands on the hill above the twelve seats, and the bread basket waits below.',
        },
        {
            from: 'docs/nghiep-vu/anh/share-bread/3-done-1440x900.webp',
            crop: [480, 40, 720],
            vi: 'Chia xong đợt 1: thẻ kể hiện dưới dòng “Theo sách Tin Mừng”, có “Điểm: 971 · 500 người đã có phần” và nút “Chia tiếp”.',
            en: 'Round 1 finished: the telling card appears under “As the Gospels tell”, with “Score: 971 · 500 people fed” and a “Keep sharing” button.',
        },
        {
            from: 'docs/nghiep-vu/anh/share-bread/1-home-1440x900.webp',
            crop: [480, 60, 720],
            vi: 'Trang đầu: thẻ kể chuyện “Năm Chiếc Bánh Hai Con Cá” với nút “Bắt đầu”, bên cạnh là đồi cỏ có mười hai chỗ ngồi đang chờ đến lượt chia.',
            en: 'The home screen: the telling card “Five Loaves and Two Fish” with its “Start” button, beside a grassy hill whose twelve seats wait for their turn to be served.',
        },
    ],
    vi: {
        title: 'Năm Chiếc Bánh Hai Con Cá: chia bánh cho đám đông ngồi trên đồi cỏ',
        dek: 'Chạm giỏ bánh hoặc giỏ cá rồi chạm nhóm đang chờ để cùng chia năm chiếc bánh cho đám đông trên đồi: mười đợt, mỗi đợt mười nhóm, rồi thu mười hai giỏ còn thừa.',
        story: [
            'Chip leo lên một gò cỏ xanh và đếm được mười hai chỗ ngồi, chỗ nào cũng có một nhóm ba người đang chờ. Trời đã về chiều mà cả đám đông theo nghe vẫn chưa có gì ăn; trong tay một em bé chỉ có năm chiếc bánh và hai con cá.',
            'Vậy mà từ chừng ấy bánh cá, người thầy áo trắng trên đồi vẫn chia cho mọi người ăn no. Chuyện kể rằng hôm ấy có khoảng năm nghìn người đàn ông, chưa kể phụ nữ và trẻ em, ngồi thành từng nhóm trên cỏ xanh.',
            'Trong game này bạn là người được giao hai chiếc giỏ ở dưới màn hình. Đưa đúng món nhóm đang xin, bánh cá bay tới và cả đồi ăn no dần; đưa sai món nhóm chỉ lắc đầu nhắc đổi giỏ. Không câu hỏi đố, điểm chỉ tính từ việc chia kịp lúc — ai cũng chơi được.',
        ],
        steps: [
            'Ở trang đầu, thẻ kể chuyện bên phải cho biết việc cần làm bằng một nút lớn: chưa chơi là “Bắt đầu”, đang chia dở một đợt là “Chia tiếp”, đã xong vài đợt là “Chia đợt N”, chia đủ mười đợt là “Chia lại”. Dưới thẻ có nút “Chia lại từ đầu” khi đã có tiến trình; bấm vào sẽ hỏi xác nhận trước khi đưa các đợt đã xong về không.',
            'Vào một đợt, mười hai chỗ ngồi trên đồi hiện đủ mười hai nhóm ba người, nhưng chỉ vài nhóm giơ bong bóng xin ăn cùng lúc: đợt đầu tối đa 3 nhóm, càng về sau càng lên tới 7 nhóm. Bong bóng vẽ rõ nhóm xin bánh, xin cá, hay cả hai món; góc trên đếm số người đã có phần trên tổng 5.000, cạnh đó là mười chấm cho mười đợt.',
            'Chạm giỏ bánh vẽ năm chiếc bánh hoặc giỏ cá vẽ hai con cá ở dưới đồi để cầm món đó, giỏ được cầm sẽ sáng viền lên. Rồi chạm vào nhóm đang giơ bong bóng món đang cầm: bánh hoặc cá bay từ giỏ tới nhóm, kèm hạt sáng và số điểm bay lên. Nhóm xin cả hai món thì đưa một món trước, bong bóng còn món kia, đưa nốt món còn lại nhóm mới tính là ăn xong.',
            'Đưa nhầm món thì nhóm lắc đầu và game nhắc theo món bạn đang cầm, ví dụ “Nhóm này đang chờ cá. Chạm giỏ cá trước nhé.” Không trừ điểm, không mất lượt, không ai bị bỏ đói và game không có thua. Đưa đúng một nhóm, game báo còn bao nhiêu nhóm trong đợt ở dòng gợi ý dưới đồi.',
            'Đợt đầu chỉ có nhóm xin bánh, đợt hai thêm nhóm xin cá, từ đợt ba bắt đầu có nhóm xin cả hai món và tỉ lệ này tăng dần tới một nửa số nhóm; số nhóm chờ cùng lúc và tốc độ hiện nhóm mới cũng tăng dần. Đưa xong nhóm cuối của một đợt, thẻ kể hiện ra với một câu kể dưới dòng “Theo sách Tin Mừng”, điểm của đợt và nút “Chia tiếp”.',
            'Hết mười đợt, game mời thu mười hai miếng bánh còn thừa trên cỏ, chạm từng miếng để thu vào giỏ và xem game đếm đủ mười hai. Thẻ cuối hiện câu kết và tổng điểm với nút “Xong”. Nút mũi tên ở góc trên đưa về trang đầu bất cứ lúc nào; đợt đang chia dở tự lưu, mở lại bấm “Chia tiếp” là chơi tiếp đúng chỗ cũ.',
        ],
        tips: [
            'Nhìn bong bóng trước khi chạm giỏ: bánh, cá hay cả hai đều vẽ rõ trên đầu nhóm. Đọc trước một nhịp thì tay không phải đổi giỏ giữa chừng.',
            'Đang cầm bánh thì đưa liên tiếp cho các nhóm xin bánh gần nhau, hết nhóm bánh mới đổi sang giỏ cá. Cách này đỡ phải qua lại hai giỏ liên tục.',
            'Nhóm xin cả hai món: đưa món đang cầm trước, bong bóng sẽ còn lại món kia, đưa nốt ngay sau đó để nhóm ăn trọn và tính đủ 50 điểm của nhóm.',
            'Phần thưởng đưa sớm còn trọn trong 6 giây đầu kể từ lúc bong bóng hiện, sau đó giảm dần; đưa chậm hơn 6 giây vẫn giữ nguyên 50 điểm gốc. Một đợt tối đa 1.000 điểm, đợt đầu toàn bánh nên dễ tập đưa sớm.',
            'Đưa sai món không mất gì ngoài một cái lắc đầu và lời nhắc đổi giỏ. Đọc câu kể ngắn dưới dòng “Theo sách Tin Mừng” sau mỗi đợt; ngay dưới hai giỏ còn có khu nghe kể đoạn năm chiếc bánh; đang chia dở mở video xem thì các nhóm vẫn hiện bong bóng xin bánh cá tiếp, chỉ phần điểm đưa sớm trừ dần theo thời gian chờ.',
        ],
        facts: [
            'Game đếm mười đợt, mỗi đợt mười nhóm, mỗi nhóm 50 người nên đủ mười đợt là 5.000 người. Sách kể hôm ấy có khoảng năm nghìn người đàn ông, chưa kể phụ nữ và trẻ em, ngồi thành từng nhóm một trăm, năm mươi; trong hình mỗi chỗ ngồi vẽ ba người cho gọn khung đồi.',
            'Hai chiếc giỏ ở dưới màn hình lúc nào cũng vẽ năm chiếc bánh và hai con cá, đưa bao nhiêu nhóm cũng không thấy vơi; game không giải thích điều này bằng lời. Phần cuối, mười hai miếng còn thừa thu lại được mười hai giỏ đầy như sách kể.',
            'Trong hình, nhân vật không vẽ mặt; người thầy áo trắng đứng trên đỉnh đồi giơ tay nhìn xuống đám đông ngồi từng nhóm trên cỏ xanh.',
            'Đoạn kể ghi “Theo sách Tin Mừng” là lời kể lại bằng lời thường của người soạn game cho từng đợt, không trích nguyên văn và không ghi chương câu; trong game cũng không có câu hỏi hay chấm điểm hiểu biết.',
        ],
        who: 'Hợp với các bạn thích canh bong bóng mà chọn đúng món cho kịp lúc, và cả gia đình muốn cùng chia một câu chuyện quen thuộc cho cả đồi ăn no.',
        time: 'Mỗi đợt khoảng một phút tùy tốc độ tay, cả mười đợt và phần thu mười hai giỏ độ mười phút. Game tự lưu đợt đang chia dở và điểm cao nhất từng đợt trên máy.',
        dare: 'Đợt 1 toàn nhóm xin bánh. Bạn đưa cả mười nhóm thật sớm để đợt đầu đạt trên 950 điểm không?',
        share: {
            question: 'Năm chiếc bánh hai con cá chia cho năm nghìn người bằng cách nào',
            topic: 'chia bánh cá cho đám đông trên đồi',
        },
        note: 'Đoạn kể trong game là lời kể lại bằng lời thường, chờ người am hiểu kiểm định; điểm trong game chỉ tính từ việc đưa bánh và cá cho từng nhóm.',
    },
    en: {
        title: 'Five Loaves and Two Fish: serving the crowd that sat down on the grassy hill',
        dek: 'Tap the bread or fish basket, then a waiting group, to share five loaves with the hill crowd: ten rounds of ten groups, then gather the twelve baskets.',
        story: [
            'Chip climbed a green hill and counted twelve seats, each holding a waiting group of three. Evening was falling and the great crowd that had followed and listened still had nothing to eat; a boy held only five loaves and two fish.',
            'Yet from just that much bread and fish, the teacher in white on the hill still shared until everyone had eaten enough. The telling says that day brought about five thousand men, besides women and children, seated in groups on the green grass.',
            'In this game you are the one handed the two baskets at the bottom of the screen. Serve the item a group asks for and bread or fish flies over while the hill eats its fill; serve the wrong item and the group only shakes its head and prompts a swap. No quiz questions — points come only from serving in good time, and everyone is welcome to play.',
        ],
        steps: [
            'On the home screen, the telling card on the right says what to do with one big button: “Start” before the first game, “Continue” when a round is half shared, “Share round N” after a few rounds are done, and “Share again” once all ten rounds are finished. Below the card, a “Start over” button appears once there is progress; it asks for confirmation before sending finished rounds back to zero.',
            'Enter a round and all twelve seats on the hill show their groups of three, but only a few groups raise asking bubbles at once: at most 3 in the first round, rising to 7 in later rounds. The bubble draws clearly whether a group wants bread, fish, or both; the corner counts people fed out of 5,000, beside ten dots for the ten rounds.',
            'Tap the bread basket drawn with five loaves or the fish basket drawn with two fish under the hill to pick that item up; the held basket gains a bright outline. Then tap a group whose bubble asks for what you hold: bread or fish flies from the basket to the group, with a sparkle and the points floating up. For a group asking for both, serve one item first; the bubble keeps the other, and serving the second finishes the group.',
            'Serve the wrong item and the group shakes its head while the game reminds you according to what you hold, such as “This group is waiting for fish. Tap the fish basket first.” No points lost, no turn lost, nobody left hungry, and the game cannot be lost. Serve one group rightly and the hint line under the hill says how many groups remain in the round.',
            'The first round has only bread groups, the second adds fish groups, and from the third round groups asking for both items begin and grow to half of all groups; waiting groups and the speed of new groups also rise. Serve the last group of a round and a telling card appears with one telling sentence under “As the Gospels tell”, the round score, and a “Keep sharing” button.',
            'After ten rounds, the game invites you to gather the twelve leftover pieces on the grass: tap each piece into the basket and watch the count reach twelve. The last card shows the closing telling and your total score with a “Done” button. The arrow button in the top corner returns to the home screen at any time; a half-shared round is saved, so reopen the game and press “Continue” to pick up at the same spot.',
        ],
        tips: [
            'Read the bubble before tapping a basket: bread, fish, or both are drawn clearly over each group. One glance ahead saves swapping baskets mid-run.',
            'While holding bread, serve every nearby bread group in a row before switching to the fish basket. This keeps your hand from travelling back and forth between the two baskets.',
            'For a group asking for both items, serve what you hold first; the bubble will keep the other item, so serve it right after and the group eats in full for its 50 points.',
            'The early-serving bonus stays full for the first 6 seconds after a bubble appears, then drains away; slower than 6 seconds still keeps the base 50 points. A round scores at most 1,000 points, and the all-bread first round is a fine place to practise serving early.',
            'A wrong item costs nothing but a head shake and a prompt to swap baskets. Read the short telling under “As the Gospels tell” after each round; right under the two baskets sits a listening strip for the five loaves telling; opening the video mid-round lets the groups keep raising their bubbles, with only the early bonus draining as they wait.',
        ],
        facts: [
            'The game counts ten rounds of ten groups of 50 people, making 5,000 people after all ten rounds. The Gospels tell of about five thousand men that day, besides women and children, seated in groups of a hundred and fifty; the picture draws three figures per seat to keep the hill tidy.',
            'The two baskets under the hill always show five loaves and two fish, however many groups you serve, and the game never explains this in words. At the end, the twelve leftovers gathered on the grass fill twelve baskets, as the telling says.',
            'In the pictures the figures have no faces; the teacher in white stands at the top of the hill with raised arms, looking down at the crowd seated in groups on the green grass.',
            'The telling headed “As the Gospels tell” is retold in plain words by the game maker for each round, with no verbatim quotation and no chapter and verse; the game also has no questions and never scores understanding.',
        ],
        who: 'Great for players who enjoy quick hands and reading bubbles to pick the right item, and for families who want to share a familiar story until the whole hill has eaten.',
        time: 'About a minute per round depending on your hands, ten rounds plus gathering twelve baskets in roughly ten minutes. The game saves your half-shared round and your best score per round on your device.',
        dare: 'Round 1 is all bread groups. Can you serve all ten groups early enough to score over 950 in the first round?',
        share: {
            question: 'How do five loaves and two fish feed five thousand people',
            topic: 'sharing bread and fish with a crowd on a hill',
        },
        note: 'The telling in the game is retold in plain words by the game maker and waits for a knowledgeable reader to check it; points in the game come only from serving bread and fish to each group.',
    },
    cards: {
        zh: '点击面包篮或鱼篮，再点等待的分组，把五块面包和两条鱼分给山坡上的人群：共十轮，每轮十组，最后收集剩下的十二篮。',
        es: 'Toca la cesta del pan o del pescado y luego el grupo que espera para compartir cinco panes con la multitud de la colina: diez rondas de diez grupos y recoge las doce cestas sobrantes.',
        hi: 'पहाड़ी पर भीड़ के साथ पाँच रोटियाँ और दो मछलियाँ बाँटने के लिए रोटी या मछली की टोकरी छूकर इंतजार कर रहे समूह को छुएँ: दस समूहों के दस दौर, फिर बची हुई बारह टोकरियाँ इकट्ठा करें।',
        ar: 'المس سلة الخبز أو سلة السمك ثم المجموعة المنتظرة لمشاركة خمسة أرغفة مع الجموع على التل: عشر جولات من عشر مجموعات، ثم اجمع السلال الاثنتي عشرة المتبقية.',
        fr: 'Touche le panier de pain ou de poisson, puis le groupe qui attend, pour partager cinq pains avec la foule sur la colline : dix manches de dix groupes, puis ramasse les douze corbeilles restantes.',
        pt: 'Toque na cesta do pão ou do peixe e depois no grupo à espera para partilhar cinco pães com a multidão na colina: dez rondas de dez grupos, depois recolha as doze cestas restantes.',
        ru: 'Нажмите корзину с хлебом или рыбой, затем ждущую группу, чтобы разделить пять хлебов с толпой на холме: десять раундов по десять групп, затем соберите двенадцать оставшихся корзин.',
        ja: '丘の上の群衆と5つのパンを分け合うため、パンのかごか魚のかごをタップしてから待っているグループをタップしよう。10グループ×10ラウンド、最後に残り12かごを集めるよ。',
        ko: '빵 바구니나 물고기 바구니를 눌러 기다리는 무리를 눌러 언덕의 무리와 빵 다섯 개를 나누세요. 열 라운드, 라운드마다 열 무리, 마지막에 남은 열두 바구니를 거두어요.',
        it: 'Tocca il cesto del pane o del pesce, poi il gruppo in attesa, per condividere cinque pani con la folla sulla collina: dieci turni da dieci gruppi, poi raccogli le dodici ceste rimaste.',
    },
};

export default article;
