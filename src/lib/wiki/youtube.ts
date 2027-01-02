/** YouTube links inside wiki pages: recognise a watch link, then open it as an in-page preview (components/wiki/youtube-preview.tsx). */

export interface YoutubeVideo {
    id: string;
    /** Seconds from the start of the video, 0 when the link has no time. */
    start: number;
}

const ID = /^[A-Za-z0-9_-]{11}$/;

function seconds(value: string | null): number {
    if (!value) return 0;
    const v = value.trim();
    if (/^\d+$/.test(v)) return Number(v);
    if (v.includes(':')) {
        const parts = v.split(':').map(Number);
        if (parts.length > 1 && parts.every((n) => Number.isFinite(n))) return parts.reduce((a, n) => a * 60 + n, 0);
        return 0;
    }
    const m = /^(?:(\d+)h)?(?:(\d+)m)?(\d+)s?$/.exec(v);
    return m ? Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3]) : 0;
}

/** The video behind an https://www.youtube.com/watch?v=… link (with its &t=… moment when there is one), or null for any other link. */
export function youtubeVideo(href: string): YoutubeVideo | null {
    let u: URL;
    try {
        u = new URL(href);
    } catch {
        return null;
    }
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
    let id: string | null = null;
    if (u.hostname === 'youtu.be') {
        id = u.pathname.split('/').filter(Boolean)[0] ?? null;
    } else if (u.hostname === 'www.youtube.com' || u.hostname === 'youtube.com' || u.hostname === 'm.youtube.com') {
        if (u.pathname === '/watch') id = u.searchParams.get('v');
        else if (u.pathname.startsWith('/embed/') || u.pathname.startsWith('/shorts/')) id = u.pathname.split('/')[2] ?? null;
    }
    if (!id || !ID.test(id)) return null;
    return { id, start: seconds(u.searchParams.get('t') ?? u.searchParams.get('start')) };
}

/** The embed address for the on-page preview. It is only ever loaded after a click (rule 02: no calling YouTube before the reader presses play). */
export function youtubeEmbedUrl(video: YoutubeVideo): string {
    const params = new URLSearchParams({ rel: '0', autoplay: '1' });
    if (video.start > 0) params.set('start', String(video.start));
    return `https://www.youtube-nocookie.com/embed/${video.id}?${params.toString()}`;
}
