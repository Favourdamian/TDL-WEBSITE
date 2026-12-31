import React, { useEffect, useRef, useState } from 'react';

// 1 January 2027, 12:00 AM in Lagos. The full website opens by itself at this time.
const LAUNCH = Date.parse("2027-01-01T00:00:00+01:00");

// Until launch, visitors see the trailer. ?preview and the owner portal link open the full website.
export const isBeforeLaunch = () =>
  Date.now() < LAUNCH && !/preview|owner|admin|reference=/i.test(location.search + location.hash);

const pad = (n) => String(n).padStart(2, "0");

const Heading = () => (
  <>
    <p className="text-sm font-bold text-rose-700">The Damian Label</p>
    <h1 className="font-serif-lux text-[clamp(2.25rem,min(8svh,13vw),4.5rem)] leading-none mt-1 whitespace-nowrap">Coming soon</h1>
    <p className="text-[13px] min-[360px]:text-sm sm:text-base text-zinc-700 mt-2 whitespace-nowrap">Our new website opens on 1 January 2027.</p>
  </>
);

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

  const button = "flex-1 landscape:flex-none px-1.5 sm:px-5 py-3 [@media(max-height:480px)]:py-2 rounded-full border text-center font-bold text-[13px] sm:text-sm whitespace-nowrap transition";

  // Always exactly one screen tall: the text keeps its size and the video takes the space that is left
  return (
    <main className="h-screen h-svh bg-rose-50 text-zinc-900 flex flex-col landscape:flex-row items-center justify-center gap-[2.2svh] landscape:gap-10 lg:landscape:gap-20 px-4 sm:px-6 py-[2.5svh]">
      <div className="landscape:hidden text-center">
        <Heading />
      </div>

      <div className="relative flex-1 min-h-0 landscape:flex-none landscape:h-[90svh] max-h-[860px] aspect-[9/16] max-w-full">
        <video
          ref={videoRef}
          src="/trailer.mp4"
          poster="/trailer-poster.webp"
          autoPlay
          muted={muted}
          loop
          playsInline
          aria-label="Short preview of The Damian Label website"
          className="absolute inset-0 w-full h-full rounded-[22px] md:rounded-[28px] shadow-2xl shadow-rose-900/25 bg-rose-100 object-cover"
        />
        <button
          type="button"
          onClick={toggleSound}
          className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1.5 sm:px-5 sm:py-2.5 rounded-full bg-zinc-900/80 hover:bg-zinc-900 text-white text-xs sm:text-sm font-bold whitespace-nowrap transition cursor-pointer">
          {muted ? "Turn sound on" : "Turn sound off"}
        </button>
      </div>

      <div className="w-full max-w-sm landscape:w-auto landscape:max-w-md lg:landscape:max-w-xl text-center landscape:text-left">
        <div className="hidden landscape:block mb-[4svh]">
          <Heading />
        </div>
        <div role="timer" className="flex justify-center landscape:justify-start gap-6 mb-[2.2svh] landscape:mb-[4svh]">
          {parts.map(([label, n]) => (
            <div key={label}>
              <p className="font-serif-lux text-[clamp(1.75rem,5svh,3rem)] leading-none text-rose-700 tabular-nums">{pad(n)}</p>
              <p className="text-xs font-semibold text-zinc-600 mt-0.5">{label}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-center landscape:justify-start gap-2 sm:gap-3">
          <a
            href="https://wa.me/2348100024096?text=Hello%20The%20Damian%20Label,%20I%20would%20like%20to%20book%20an%20appointment."
            target="_blank"
            rel="noopener noreferrer"
            className={`${button} basis-full landscape:basis-auto bg-rose-700 border-rose-700 hover:bg-rose-800 text-white`}>
            Book on WhatsApp
          </a>
          <a
            href="https://www.instagram.com/the_damian_label"
            target="_blank"
            rel="noopener noreferrer"
            className={`${button} bg-white border-rose-200 hover:border-rose-400`}>
            Follow on Instagram
          </a>
          <a
            href="https://www.tiktok.com/@thedamianslabel"
            target="_blank"
            rel="noopener noreferrer"
            className={`${button} bg-white border-rose-200 hover:border-rose-400`}>
            Follow on TikTok
          </a>
        </div>
      </div>
    </main>
  );
}
