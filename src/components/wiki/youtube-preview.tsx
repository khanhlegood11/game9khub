'use client';

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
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

/**
 * A YouTube link in a wiki page. Pressed, it opens the video preview right on the page, starting at the
 * link's own moment. Nothing calls YouTube before the press (rule 02), and without JavaScript the link
 * stays a plain link out to YouTube. A link that is not a YouTube watch address renders as a plain one.
 */
export function YoutubeLink({ href, label, copy, children }: Props) {
    const video = youtubeVideo(href);
    const linkRef = useRef<HTMLAnchorElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!open) return;
        closeRef.current?.focus({ preventScroll: true });
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const key = (e: KeyboardEvent) => {
            if (e.key !== 'Escape') return;
            setOpen(false);
            linkRef.current?.focus({ preventScroll: true });
        };
        document.addEventListener('keydown', key);
        return () => {
            document.removeEventListener('keydown', key);
            document.body.style.overflow = previous;
        };
    }, [open]);

    if (!video) {
        return (
            <a href={href} target="_blank" rel="noopener nofollow" className={LINK}>
                {children}
            </a>
        );
    }

    const preview = (e: MouseEvent) => {
        e.preventDefault();
        setOpen(true);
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
                onClick={preview}
                aria-haspopup="dialog"
                aria-expanded={open}
                aria-label={`${copy.watch}: ${label}`}
            >
                <span aria-hidden="true">▶ </span>
                {children}
            </a>
            {open &&
                createPortal(
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${copy.watch}: ${label}`}
                        onClick={(e) => {
                            if (e.target === e.currentTarget) close();
                        }}
                    >
                        <div className="w-full max-w-3xl">
                            <div className="aspect-video w-full overflow-hidden rounded-xl bg-black shadow-2xl">
                                <iframe
                                    className="h-full w-full"
                                    src={youtubeEmbedUrl(video)}
                                    title={`${copy.watch}: ${label}`}
                                    loading="lazy"
                                    allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
                                    allowFullScreen
                                    referrerPolicy="strict-origin-when-cross-origin"
                                />
                            </div>
                            <div className="mt-2 flex items-center justify-between gap-3">
                                <a
                                    href={href}
                                    target="_blank"
                                    rel="noopener nofollow"
                                    className="inline-flex min-h-11 items-center text-sm font-medium text-white underline underline-offset-4 hover:no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                >
                                    {copy.open} ↗
                                </a>
                                <button ref={closeRef} type="button" onClick={close} className={CLOSE_BUTTON}>
                                    {copy.close}
                                </button>
                            </div>
                        </div>
                    </div>,
                    document.body,
                )}
        </>
    );
}
