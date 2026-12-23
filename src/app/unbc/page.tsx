'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { SCREEN, WINDOWS, type WallWindow } from './windows';
import styles from './unbc.module.css';

/**
 * One framed page. A reload loads the page in a second frame behind the first
 * and swaps when it is ready, so the TV never shows a blank window. When the
 * site cannot be reached the old page stays.
 */
function Page({ window: { title, url: originalUrl, tidyUrl, reload, crop, pageHeight }, tidy }: { window: WallWindow; tidy: boolean }) {
  const url = tidy ? (tidyUrl ?? originalUrl) : originalUrl;
  const [frames, setFrames] = useState([0]);
  const latest = useRef(0);

  useEffect(() => {
    if (!url || !reload) return;
    const timer = setInterval(async () => {
      try {
        // The answer cannot be read across sites, only that there was one.
        await fetch(url, { mode: 'no-cors', cache: 'no-store' });
      } catch {
        return;
      }
      latest.current += 1;
      const next = latest.current;
      setFrames((shown) => [shown[0], next]);
    }, reload * 1000);
    return () => clearInterval(timer);
  }, [url, reload]);

  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const element = box.current;
    if (!element) return;
    const observer = new ResizeObserver(() =>
      setSize({ width: element.clientWidth, height: element.clientHeight }),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const [left, top, width, height] = tidy && crop ? crop : [0, 0, size.width, size.height];
  const scale = tidy && crop ? Math.min(size.width / width, size.height / height) : 1;

  return (
    <div className={styles.page} ref={box}>
      {size.width > 0 &&
        frames.map((frame) => (
          <iframe
            key={frame}
            src={url}
            title={title}
            // Scripts and the site's own storage, but no way to replace the wall.
            sandbox="allow-scripts allow-same-origin"
            referrerPolicy="no-referrer"
            tabIndex={-1}
            onLoad={() => setFrames((shown) => (shown.at(-1) === frame ? [frame] : shown))}
            style={{
              width: left + width,
              height: tidy && pageHeight ? pageHeight : top + height,
              transform: `scale(${scale}) translate(${-left}px, ${-top}px)`,
              zIndex: frame === frames[0] ? 1 : 0,
            }}
          />
        ))}
    </div>
  );
}

function Bars({ title, url, address, popup }: WallWindow) {
  return (
    <div className={popup ? styles.popupBar : styles.bars} aria-hidden="true">
      {!popup && (
        <div className={styles.tabs}>
          <span>{title}</span>
        </div>
      )}
      <div className={styles.address}>{address ?? url?.replace(/^https:\/\//, '')}</div>
    </div>
  );
}

function Wall() {
  const tidy = useSearchParams().get('view') === 'tidy';
  const [scale, setScale] = useState(0);
  useEffect(() => {
    const fit = () =>
      setScale(Math.min(window.innerWidth / SCREEN.width, window.innerHeight / SCREEN.height));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  return (
    <main className={styles.screen}>
      <h1 className={styles.heading}>UNBC weather wall</h1>
      <div
        className={tidy ? styles.tidy : styles.desktop}
        style={{ width: SCREEN.width, height: SCREEN.height, transform: `translate(-50%, -50%) scale(${scale})` }}
      >
        {scale > 0 &&
          WINDOWS.map((entry) => {
            const rect = tidy ? entry.tidy : entry.original;
            if (!rect) return null;
            const [left, top, width, height] = rect;
            return (
              <section
                key={entry.id}
                aria-label={entry.title}
                className={styles.window}
                style={{ left, top, width, height }}
              >
                {!tidy && <Bars {...entry} />}
                {tidy && entry.credit && (
                  <header className={styles.caption}>
                    <strong>{entry.title}</strong>
                    <span>{entry.credit}</span>
                  </header>
                )}
                {entry.url ? (
                  <Page window={entry} tidy={tidy} />
                ) : (
                  <div className={styles.leftover}>{entry.title}</div>
                )}
              </section>
            );
          })}
      </div>
    </main>
  );
}

export default function UnbcPage() {
  return (
    <Suspense>
      <Wall />
    </Suspense>
  );
}
