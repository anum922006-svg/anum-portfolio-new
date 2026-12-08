"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Image as ImageIcon, X } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const CALLOUT_BEATS = [
  {
    at: 0.05,
    tag: "01 / CHASSIS & STANCE",
    line: "Brooklyn Grey Metallic — sculpted for sharp road presence.",
  },
  {
    at: 0.35,
    tag: "02 / S58 POWERTRAIN",
    line: "3.0L Twin-Turbo Inline-6 — 523 HP built for instant response.",
  },
  {
    at: 0.68,
    tag: "03 / M XDRIVE & DYNAMICS",
    line: "8-Speed M Steptronic with M xDrive — power put down with precision.",
  },
  {
    at: 0.9,
    tag: "04 / COMPLETE SPEC",
    line: "2025 BMW M4 Competition (G82 LCI) — ~3.4s 0–60 mph raw authority.",
  },
];

export default function CarProject() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [activeBeatIndex, setActiveBeatIndex] = useState(0);
  const [postOpen, setPostOpen] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const pinWrap = pinWrapRef.current;
    const video = videoRef.current;
    if (!section || !pinWrap || !video) return;

    let duration = 0;
    let pendingTime: number | null = null;
    let isSeeking = false;

    const applySeek = (time: number) => {
      if (!video || duration <= 0) return;
      const clamped = Math.min(Math.max(time, 0), Math.max(0, duration - 0.03));
      if (isSeeking || video.seeking) {
        pendingTime = clamped;
        return;
      }
      if (Math.abs(video.currentTime - clamped) < 0.02) return;

      isSeeking = true;
      pendingTime = null;
      try {
        if (typeof video.fastSeek === "function") {
          video.fastSeek(clamped);
        } else {
          video.currentTime = clamped;
        }
      } catch {
        isSeeking = false;
      }
    };

    const handleSeeked = () => {
      isSeeking = false;
      if (pendingTime !== null) {
        const next = pendingTime;
        pendingTime = null;
        applySeek(next);
      }
    };

    const handleLoadedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        duration = video.duration;
        video.pause();
      }
    };

    if (video.readyState >= 1 && Number.isFinite(video.duration)) {
      duration = video.duration;
      video.pause();
    }

    video.addEventListener("loadedmetadata", handleLoadedMetadata);
    video.addEventListener("seeked", handleSeeked);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=300%",
        pin: pinWrap,
        scrub: 0.15,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;

          if (progressBarRef.current) {
            gsap.set(progressBarRef.current, { scaleX: p });
          }

          if (duration > 0) {
            applySeek(p * duration);
          }

          let beatIdx = 0;
          for (let i = 0; i < CALLOUT_BEATS.length; i++) {
            if (p >= CALLOUT_BEATS[i].at) {
              beatIdx = i;
            }
          }
          setActiveBeatIndex((prev) => (prev !== beatIdx ? beatIdx : prev));
        },
      });
    }, section);

    return () => {
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      video.removeEventListener("seeked", handleSeeked);
      ctx.revert();
    };
  }, []);

  const currentBeat = CALLOUT_BEATS[activeBeatIndex] ?? CALLOUT_BEATS[0];

  return (
    <section
      ref={sectionRef}
      id="bmw-m4-project"
      aria-label="BMW M4 Competition Campaign Showcase"
      className="relative w-full bg-[#121619] text-[#E5DED5] border-t border-[#E5DED5]/10"
    >
      <div
        ref={pinWrapRef}
        className="relative min-h-screen w-full flex flex-col justify-between px-6 py-10 md:px-12 lg:px-20 max-w-7xl mx-auto"
      >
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
            Scroll-controlled callout showcase—scroll to advance the video and follow every detail of the M4.
          </p>
        </div>

        <div className="my-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="relative overflow-hidden rounded-2xl border border-[#E5DED5]/15 bg-[#0B0E10] shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
              <video
                ref={videoRef}
                src={encodeURI(
                  "/projects/Car campaign/car videos/bmw showcase with callouts.mp4"
                )}
                muted
                playsInline
                preload="metadata"
                className="w-full h-auto max-h-[70vh] object-contain mx-auto block"
              />

              <div className="h-1 w-full bg-[#E5DED5]/10">
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-left bg-[#C5A467] scale-x-0"
                />
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#E5DED5]/60">
              <span>SCROLL CONTROLLED • BMW SHOWCASE WITH CALLOUTS</span>
              <span>KEEP SCROLLING TO ADVANCE</span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between gap-6 rounded-2xl border border-[#E5DED5]/15 bg-[#181E22]/90 p-6">
            <div>
              <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#C5A467]">
                {currentBeat.tag}
              </span>
              <p className="mt-3 font-serif text-2xl leading-snug text-[#F5F0E6]">
                {currentBeat.line}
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

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E5DED5]/15 pt-5">
          <p className="text-xs sm:text-sm text-[#E5DED5]/75">
            Scroll through the callout film or click the post icon to view the campaign post.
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