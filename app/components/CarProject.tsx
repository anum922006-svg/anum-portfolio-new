"use client";

import { useRef, useState } from "react";
import { Image as ImageIcon, Play, Pause, X } from "lucide-react";

export default function CarProject() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [postOpen, setPostOpen] = useState(false);

  const toggleVideoPlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="bmw-m4-project"
      aria-label="BMW M4 Competition Campaign Showcase"
      className="relative w-full bg-[#121619] text-[#E5DED5] border-t border-[#E5DED5]/10 py-16 px-6 md:px-12 lg:px-20"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E5DED5]/15 pb-6">
          <div>
            <span className="text-[11px] tracking-[0.24em] uppercase text-[#C5A467] block mb-2">
              PROJECT 05 / AUTOMOTIVE CAMPAIGN — G82 LCI
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl tracking-tight uppercase text-[#F2ECE2]">
              BMW M4 <em className="italic text-[#C5A467]">Competition.</em>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#E5DED5]/80 max-w-md md:text-right">
            Tap or click the screen to play the BMW showcase with callouts—3.0L S58 twin-turbo power, sharp stance, and full detail.
          </p>
        </div>

        {/* Click-to-Play Video + Spec Callout Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div
              onClick={toggleVideoPlay}
              role="button"
              tabIndex={0}
              aria-label={isPlaying ? "Pause BMW showcase video" : "Play BMW showcase video"}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleVideoPlay();
                }
              }}
              className="group relative overflow-hidden rounded-2xl border border-[#E5DED5]/15 bg-[#0B0E10] shadow-[0_24px_70px_rgba(0,0,0,0.65)] cursor-pointer select-none"
            >
              <video
                ref={videoRef}
                src={encodeURI(
                  "/projects/Car campaign/car videos/bmw showcase with callouts.mp4"
                )}
                playsInline
                preload="metadata"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                className="w-full h-auto max-h-[70vh] object-contain mx-auto block"
              />

              {/* Play / Pause Indicator Overlay */}
              <div
                className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
                  isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
                }`}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A467]/70 bg-[#121619]/85 px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[#F5EFE4] backdrop-blur-sm">
                  {isPlaying ? (
                    <>
                      <Pause className="w-4 h-4 text-[#C5A467]" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 text-[#C5A467] fill-[#C5A467]" />
                      <span>Click Screen to Play</span>
                    </>
                  )}
                </span>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#E5DED5]/60">
              <span>BMW SHOWCASE WITH CALLOUTS</span>
              <span>{isPlaying ? "PLAYING • CLICK TO PAUSE" : "CLICK SCREEN TO START"}</span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between gap-6 rounded-2xl border border-[#E5DED5]/15 bg-[#181E22]/90 p-6">
            <div>
              <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#C5A467]">
                2025 G82 LCI HIGHLIGHTS
              </span>
              <p className="mt-3 font-serif text-2xl leading-snug text-[#F5F0E6]">
                Precision engineering and callout detail—built to stand out on every frame.
              </p>
            </div>

            <div className="border-t border-[#E5DED5]/10 pt-4 space-y-2 text-xs text-[#E5DED5]/75">
              <div className="flex justify-between">
                <span className="uppercase tracking-wider text-[#E5DED5]/50">Engine</span>
                <span>3.0L S58 Twin-Turbo I6</span>
              </div>
              <div className="flex justify-between">
                <span className="uppercase tracking-wider text-[#E5DED5]/50">Output</span>
                <span>523 HP • M xDrive • 8-Spd</span>
              </div>
              <div className="flex justify-between">
                <span className="uppercase tracking-wider text-[#E5DED5]/50">0–60 MPH</span>
                <span className="text-[#C5A467] font-medium">~3.4 Seconds</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Click Icon to Open/Close Campaign Post */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E5DED5]/15 pt-5">
          <p className="text-xs sm:text-sm text-[#E5DED5]/75">
            Click the screen to play the callout showcase, or click the post icon to open the campaign post.
          </p>

          <button
            type="button"
            onClick={() => setPostOpen((prev) => !prev)}
            aria-label="Toggle BMW M4 campaign post"
            aria-expanded={postOpen}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#C5A467]/60 bg-[#C5A467]/15 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#F5EFE4] hover:bg-[#C5A467]/25 transition cursor-pointer"
          >
            <ImageIcon className="w-4 h-4 text-[#C5A467]" aria-hidden="true" />
            <span>{postOpen ? "Hide Post" : "Campaign Post"}</span>
          </button>
        </div>
      </div>

      {/* Controllable Campaign Post Modal */}
      {postOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="BMW M4 Campaign Post"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-8 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPostOpen(false);
          }}
        >
          <div className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-[#E5DED5]/20 bg-[#14191D] p-6 text-[#E5DED5]">
            <div className="flex items-center justify-between border-b border-[#E5DED5]/15 pb-4 mb-5">
              <div>
                <span className="text-[10px] tracking-[0.22em] uppercase text-[#C5A467]">
                  CAMPAIGN POST • 2025 M4 COMPETITION
                </span>
                <h3 className="font-serif text-2xl text-[#F5EFE4] mt-1">
                  BMW M4 Editorial Visual
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setPostOpen(false)}
                aria-label="Close campaign post"
                className="rounded-full border border-[#E5DED5]/20 p-2 text-[#E5DED5]/80 hover:text-white hover:border-[#C5A467] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <figure className="overflow-hidden rounded-xl border border-[#E5DED5]/15 bg-[#0E1215]">
              <img
                src={encodeURI("/projects/Car campaign/car images/image 1.jpeg")}
                alt="2025 BMW M4 Competition G82 LCI Campaign Post"
                className="w-full h-auto max-h-[65vh] object-contain mx-auto block"
              />
            </figure>
          </div>
        </div>
      )}
    </section>
  );
}