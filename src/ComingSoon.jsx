import React, { useEffect, useRef, useState } from 'react';

// 1 January 2027, 12:00 AM in Lagos. The full website opens by itself at this time.
const LAUNCH = Date.parse("2027-01-01T00:00:00+01:00");

// Until launch, visitors see the trailer. ?preview and the owner portal link open the full website.
export const isBeforeLaunch = () =>
  Date.now() < LAUNCH && !/preview|owner|admin|reference=/i.test(location.search + location.hash);

const pad = (n) => String(n).padStart(2, "0");

export default function ComingSoon({ onLaunch }) {
  const [left, setLeft] = useState(() => LAUNCH - Date.now());
  const [muted, setMuted] = useState(true); // browsers only autoplay silent videos

  const videoRef = useRef(null);
  const toggleSound = () => {
    const video = videoRef.current;
    video.muted = !muted;
    if (muted) video.currentTime = 0; // play the soundtrack from the start
    video.play().catch(() => {});
    setMuted(!muted);
  };

  useEffect(() => {
    const check = () => (isBeforeLaunch() ? setLeft(LAUNCH - Date.now()) : onLaunch());
    const timer = setInterval(check, 1000);
    window.addEventListener("hashchange", check); // the #owner link
    return () => {
      clearInterval(timer);
      window.removeEventListener("hashchange", check);
    };
  }, [onLaunch]);

  const seconds = Math.max(0, Math.floor(left / 1000));
  const parts = [
    ["Days", Math.floor(seconds / 86400)],
    ["Hours", Math.floor(seconds / 3600) % 24],
    ["Minutes", Math.floor(seconds / 60) % 60],
    ["Seconds", seconds % 60]
  ].filter(([label, n]) => label !== "Days" || n > 0);

  return (
    <main className="min-h-screen bg-rose-50 text-zinc-900 flex items-center justify-center px-5 py-8">
      <div className="w-full max-w-5xl flex flex-col md:flex-row items-center justify-center gap-8 md:gap-20">
        <div className="relative order-2 md:order-1">
          <video
            ref={videoRef}
            src="/trailer.mp4"
            poster="/trailer-poster.webp"
            autoPlay
            muted={muted}
            loop
            playsInline
            aria-label="Short preview of The Damian Label website"
            className="h-[56vh] md:h-[82vh] max-h-[860px] aspect-[9/16] w-auto rounded-[28px] shadow-2xl shadow-rose-900/25 bg-rose-100 object-cover"
          />
          <button
            type="button"
            onClick={toggleSound}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 px-5 py-2.5 rounded-full bg-zinc-900/80 hover:bg-zinc-900 text-white text-sm font-bold whitespace-nowrap transition cursor-pointer">
            {muted ? "Turn sound on" : "Turn sound off"}
          </button>
        </div>

        <div className="text-center md:text-left order-1 md:order-2 contents md:block">
          <div className="order-1 text-center md:text-left">
            <p className="text-sm font-bold text-rose-700">The Damian Label</p>
            <h1 className="font-serif-lux text-5xl sm:text-6xl md:text-7xl leading-none mt-2">Coming soon</h1>
            <p className="text-base text-zinc-700 mt-3">Our new website opens on 1 January 2027.</p>
          </div>

          <div className="order-3 text-center md:text-left md:mt-8">
            <div role="timer" className="flex justify-center md:justify-start gap-6 mb-7">
              {parts.map(([label, n]) => (
                <div key={label}>
                  <p className="font-serif-lux text-4xl sm:text-5xl text-rose-700 tabular-nums">{pad(n)}</p>
                  <p className="text-xs font-semibold text-zinc-600 mt-1">{label}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              <a
                href="https://wa.me/2348100024096?text=Hello%20The%20Damian%20Label,%20I%20would%20like%20to%20book%20an%20appointment."
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full bg-rose-700 hover:bg-rose-800 text-white font-bold text-sm transition">
                Book on WhatsApp
              </a>
              <a
                href="https://www.instagram.com/the_damian_label"
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-[188px] text-center px-5 py-3.5 rounded-full bg-white border border-rose-200 hover:border-rose-400 text-zinc-900 font-bold text-sm transition">
                Follow on Instagram
              </a>
              <a
                href="https://www.tiktok.com/@thedamianslabel"
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-[188px] text-center px-5 py-3.5 rounded-full bg-white border border-rose-200 hover:border-rose-400 text-zinc-900 font-bold text-sm transition">
                Follow on TikTok
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
