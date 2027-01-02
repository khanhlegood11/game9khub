'use client';

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { youtubeEmbedUrl, youtubeVideo } from '@/src/lib/wiki/youtube';

export interface YoutubeCopy {
    watch: string;
    open: string;
    close: string;
}

interface Props {
    href: string;
    /** The link text, for the screen reader and the player title. */
    label: string;
    copy: YoutubeCopy;
    children: ReactNode;
}

const LINK = 'font-medium text-color_accent underline underline-offset-4 hover:no-underline';
const CLOSE_BUTTON = 'inline-flex min-h-11 items-center justify-center rounded-lg bg-color_accent px-4 py-2 text-sm font-bold text-white transition hover:brightness-110 dark:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-color_accent';
const OPEN_LINK = 'inline-flex min-h-11 items-center text-sm font-medium text-color_accent underline underline-offset-4 hover:no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-color_accent';

/**
 * A YouTube link in a wiki page. Pressed, it opens the video preview right here on the page, in the
 * flow of the article under the link, starting at the link's own moment — never as a popup over the
 * page (owner, 2/1/2027, on the glass-story wiki page; the guides already play inline this way).
 * Pressed again, or Escape, it closes. Nothing calls YouTube before the press (rule 02), and without
 * JavaScript the link stays a plain link out to YouTube. A link that is not a YouTube watch address
 * renders as a plain one.
 */
export function YoutubeLink({ href, label, copy, children }: Props) {
    const video = youtubeVideo(href);
    const linkRef = useRef<HTMLAnchorElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!open) return;
        closeRef.current?.focus();
        const key = (e: KeyboardEvent) => {
            if (e.key !== 'Escape') return;
            setOpen(false);
            linkRef.current?.focus({ preventScroll: true });
        };
        document.addEventListener('keydown', key);
        return () => document.removeEventListener('keydown', key);
    }, [open]);

    if (!video) {
        return (
            <a href={href} target="_blank" rel="noopener nofollow" className={LINK}>
                {children}
            </a>
        );
    }

    const toggle = (e: MouseEvent) => {
        e.preventDefault();
        setOpen((value) => !value);
    };
    const close = () => {
        setOpen(false);
        linkRef.current?.focus({ preventScroll: true });
    };

    return (
        <>
            <a
                ref={linkRef}
                href={href}
                target="_blank"
                rel="noopener nofollow"
                className={LINK}
                onClick={toggle}
                aria-expanded={open}
                aria-label={`${copy.watch}: ${label}`}
            >
                <span aria-hidden="true">▶ </span>
                {children}
            </a>
            {open && (
                <span className="my-4 block w-full max-w-3xl">
                    <span className="block aspect-video w-full overflow-hidden rounded-xl bg-black shadow-xl">
                        <iframe
                            className="h-full w-full"
                            src={youtubeEmbedUrl(video)}
                            title={`${copy.watch}: ${label}`}
                            loading="lazy"
                            allow="autoplay; encrypted-media; picture-in-picture"
                            allowFullScreen
                            referrerPolicy="strict-origin-when-cross-origin"
                        />
                    </span>
                    <span className="mt-2 flex items-center justify-between gap-3">
                        <a href={href} target="_blank" rel="noopener nofollow" className={OPEN_LINK}>
                            {copy.open} ↗
                        </a>
                        <button ref={closeRef} type="button" onClick={close} className={CLOSE_BUTTON}>
                            {copy.close}
                        </button>
                    </span>
                </span>
            )}
        </>
    );
}
