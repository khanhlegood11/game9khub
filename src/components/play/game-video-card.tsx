'use client';

import { useState } from 'react';
import type { LocaleCode } from '@/src/constants/locales';
import { watchUrl } from '@/src/lib/guide-videos/rules';
import { YouTubePlayer } from '@/src/components/guide-videos/youtube-player';

interface Chapter {
    /** Seconds into the video where this window's telling begins. */
    start: number;
    /** The moment as the video shows it, e.g. "07:06". */
    time: string;
    vi: string;
    en: string;
}

interface GameVideoCardData {
    videoId: string;
    title: { vi: string; en: string };
    line: { vi: string; en: string };
    chapters: Chapter[];
}

/**
 * An owner-chosen story video for one game, in the side column under "Game giáo dục" (and under
 * "Game giống thế này" on phones): 9 Ô Kính Nhiệm Màu with the summary video's nine tellings, one
 * tap per window, and Năm Chiếc Bánh Hai Con Cá with its single loaves segment (36:56), each from
 * the game's cover, and 8 Chặng Đường Bánh Thánh with the eight stages of the same summary video.
 * Nothing calls YouTube before a press (rule 02); the page may draw the card
 * twice (side column and phone column), so it carries no ids.
 */
const CARDS: Record<string, GameVideoCardData> = {
    'g9k-glass-story': {
        videoId: 'fMBshA8CVyc',
        title: { vi: 'Nghe kể chuyện chín ô kính', en: 'Hear the nine windows told' },
        line: {
            vi: 'Video tóm tắt cùng câu chuyện của game, chia theo chín ô kính. Bấm một đoạn để xem ngay đoạn đó.',
            en: "The summary video of the game's own story, split by the nine windows. Tap a segment to watch it now.",
        },
        chapters: [
            { start: 426, time: '07:06', vi: '1 · Bê-lem', en: '1 · Bethlehem' },
            { start: 630, time: '10:30', vi: '2 · Theo ngôi sao', en: '2 · Following the star' },
            { start: 878, time: '14:38', vi: '3 · Na-da-rét', en: '3 · Nazareth' },
            { start: 1131, time: '18:51', vi: '4 · Sông Gio-đan', en: '4 · The River Jordan' },
            { start: 1658, time: '27:38', vi: '5 · Hồ Ga-li-lê', en: '5 · The Sea of Galilee' },
            { start: 2216, time: '36:56', vi: '6 · Năm chiếc bánh, hai con cá', en: '6 · Five loaves and two fish' },
            { start: 3024, time: '50:24', vi: '7 · Vào Giê-ru-sa-lem', en: '7 · Entering Jerusalem' },
            { start: 3190, time: '53:10', vi: '8 · Bữa tối cuối cùng', en: '8 · The Last Supper' },
            { start: 3873, time: '1:04:33', vi: '9 · Đồi Sọ và mộ trống', en: '9 · Calvary and the empty tomb' },
        ],
    },
    // Owner, 2/1/2027: the same summary video, the one segment this game's story is told in.
    'g9k-share-bread': {
        videoId: 'fMBshA8CVyc',
        title: { vi: 'Nghe kể đoạn năm chiếc bánh', en: 'Hear the five loaves told' },
        line: {
            vi: 'Đoạn kể chuyện năm chiếc bánh và hai con cá trong video tóm tắt cùng câu chuyện của game. Bấm để xem ngay từ mốc 36:56.',
            en: "The five loaves and two fish telling from the summary video of the game's own story. Tap to watch from 36:56.",
        },
        chapters: [
            { start: 2216, time: '36:56', vi: 'Năm chiếc bánh, hai con cá', en: 'Five loaves and two fish' },
        ],
    },
    // Owner, 2/1/2027: the same summary video, split by the book's eight stages.
    'g9k-bread-path': {
        videoId: 'fMBshA8CVyc',
        title: { vi: 'Nghe kể tám chặng đường bánh', en: 'Hear the eight bread stages told' },
        line: {
            vi: 'Video tóm tắt cùng câu chuyện của game, chia theo tám chặng. Bấm một chặng để xem ngay đoạn đó.',
            en: "The summary video of the game's own story, split by its eight stages. Tap a stage to watch it now.",
        },
        chapters: [
            { start: 259, time: '04:19', vi: '1 · Truyền Tin', en: '1 · The Annunciation' },
            { start: 426, time: '07:06', vi: '2 · Đêm Bê-lem', en: '2 · Bethlehem Night' },
            { start: 878, time: '14:38', vi: '3 · Ba mươi năm Na-da-rét', en: '3 · Thirty Years at Nazareth' },
            { start: 1131, time: '18:51', vi: '4 · Phép Rửa sông Gio-đan', en: '4 · Baptism in the Jordan' },
            { start: 1501, time: '25:01', vi: '5 · Tiệc cưới Ca-na, hóa bánh', en: '5 · Cana Wedding, the Loaves' },
            { start: 2480, time: '41:20', vi: '6 · Xê-da-rê Phi-líp-phê', en: '6 · Caesarea Philippi' },
            { start: 3024, time: '50:24', vi: '7 · Lễ Lá vào thành', en: '7 · Entering Jerusalem' },
            { start: 4463, time: '1:14:23', vi: '8 · Ngày thứ nhất, Em-mau', en: '8 · The First Day, Emmaus' },
        ],
    },
};

const COPY = {
    vi: { play: 'Xem video', close: 'Đóng', open: 'Mở trên YouTube', chapter: (label: string) => `Xem đoạn ${label}` },
    en: { play: 'Watch the video', close: 'Close', open: 'Open on YouTube', chapter: (label: string) => `Watch segment ${label}` },
} as const;

const FOCUS = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-color_accent';

export function GameVideoCard({ gameId, cover, locale }: { gameId: string; cover: string; locale: LocaleCode }) {
    const card = CARDS[gameId];
    // null: the game's cover, nothing loaded. -1: playing from the beginning. Otherwise the chapter index.
    const [active, setActive] = useState<number | null>(null);
    if (!card) return null;
    const lang = locale === 'vi' ? 'vi' : 'en';
    const c = COPY[lang];
    const current = active !== null && active >= 0 ? card.chapters[active] : undefined;
    return (
        <section data-testid="game-video-card" aria-label={card.title[lang]} className="rounded-xl border border-border_detail bg-color_sec p-4 shadow-lg">
            <h2 className="text-lg font-semibold text-color_text">{card.title[lang]}</h2>
            <p className="mb-2 mt-0.5 text-sm text-color_text_sec">{card.line[lang]}</p>
            {active === null ? (
                <button
                    type="button"
                    onClick={() => setActive(-1)}
                    aria-label={`${c.play}: ${card.title[lang]}`}
                    className={`relative block aspect-video w-full overflow-hidden rounded-lg bg-black ${FOCUS}`}
                >
                    {/* The game's cover, not YouTube's picture: asking YouTube for one would tell it who opened this page. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={cover} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover opacity-60" />
                    <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
                        <span className="grid h-14 w-14 place-items-center rounded-full bg-black/80 ps-1 text-2xl text-white">▶</span>
                    </span>
                </button>
            ) : (
                <>
                    <YouTubePlayer key={active} videoId={card.videoId} lang={locale} start={current?.start ?? 0} title={current ? current[lang] : card.title[lang]} />
                    <div className="mt-1 flex justify-end">
                        <button
                            type="button"
                            onClick={() => setActive(null)}
                            className={`inline-flex min-h-11 items-center px-1 text-sm text-color_text_sec underline underline-offset-4 hover:text-color_text ${FOCUS}`}
                        >
                            {c.close}
                        </button>
                    </div>
                </>
            )}
            <ul className="mt-2 grid gap-1">
                {card.chapters.map((ch, i) => (
                    <li key={ch.start}>
                        <button
                            type="button"
                            onClick={() => setActive(i)}
                            aria-pressed={active === i}
                            aria-label={c.chapter(ch[lang])}
                            className={`flex min-h-11 w-full items-center justify-between gap-2 rounded-lg border px-3 py-1.5 text-left text-sm hover:bg-color_hover ${active === i ? 'border-color_accent bg-color_hover font-semibold text-color_accent' : 'border-border_detail bg-background text-color_text'} ${FOCUS}`}
                        >
                            <span className="min-w-0">{active === i ? '▶ ' : ''}{ch[lang]}</span>
                            <span className="shrink-0 text-xs tabular-nums text-color_text_sec">{ch.time}</span>
                        </button>
                    </li>
                ))}
            </ul>
            <a
                href={current ? `${watchUrl(card.videoId)}&t=${current.start}s` : watchUrl(card.videoId)}
                target="_blank"
                rel="noopener nofollow"
                className={`mt-1 inline-flex min-h-11 items-center text-sm text-color_text_sec underline underline-offset-4 hover:text-color_text ${FOCUS}`}
            >
                {c.open} ↗
            </a>
        </section>
    );
}
