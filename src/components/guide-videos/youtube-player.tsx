import { embedUrl } from '@/src/lib/guide-videos/rules';

/** YouTube's player inside the page, with nothing over it. Drawn only after a press. `start` begins at that second. */
export function YouTubePlayer({ videoId, lang, title, start = 0 }: { videoId: string; lang: string; title: string; start?: number }) {
    return (
        <iframe
            src={embedUrl(videoId, lang, start)}
            title={`YouTube · ${title}`}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="aspect-video min-h-[200px] w-full rounded-lg border-0 bg-black"
        />
    );
}
