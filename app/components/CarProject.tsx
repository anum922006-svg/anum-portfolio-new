"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, Layers, Film, X } from "lucide-react";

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

const SHOWCASE_VIDEOS = [
  {
    label: "Scroll Showcase (Callouts)",
    src: "/projects/Car campaign/car videos/bmw showcase with callouts.mp4",
  },
  {
    label: "Studio Showcase",
    src: "/projects/Car campaign/car videos/BMW M4 Studio Showcase.mp4",
  },
  {
    label: "3D Assembly Visual",
    src: "/projects/Car campaign/car videos/Car assembly 3d visual.mp4",
  },
];

const CAMPAIGN_STILLS = [
  {
    src: "/projects/Car campaign/car images/image 1.jpeg",
    caption: "Editorial Poster & Campaign Frame 01 — Monochromatic M4 Study",
  },
  {
    src: "/projects/Car campaign/car images/image 2.jpeg",
    caption: "Editorial Poster & Campaign Frame 02 — Technical & Profile View",
  },
];

export default function CarProject() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [activeBeatIndex, setActiveBeatIndex] = useState(0);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [selectedArchiveVideo, setSelectedArchiveVideo] = useState(
    SHOWCASE_VIDEOS[0].src
  );

  useEffect(() => {
    const section = sectionRef.current;
    const pinWrap = pinWrapRef.current;
    const video = videoRef.current;
    if (!section || !pinWrap || !video) return;

    let targetTime = 0;
    let rafId = 0;
    let duration = 0;

    const handleLoadedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        duration = video.duration;
      }
    };

    if (video.readyState >= 1 && Number.isFinite(video.duration)) {
      duration = video.duration;
    }
    video.addEventListener("loadedmetadata", handleLoadedMetadata);

    // Pause native playback so scroll position is the sole driver
    video.pause();

    const syncVideoTime = () => {
      if (duration > 0 && Math.abs(video.currentTime - targetTime) > 0.015) {
        try {
          video.currentTime = targetTime;
        } catch {
          // Ignore seeking errors before buffer readiness
        }
      }
      rafId = requestAnimationFrame(syncVideoTime);
    };
    rafId = requestAnimationFrame(syncVideoTime);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=260%",
        pin: pinWrap,
        scrub: 0.25,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;

          if (progressBarRef.current) {
            gsap.set(progressBarRef.current, { scaleX: p });
          }

          if (duration > 0) {
            targetTime = THREE_CLAMP(p * duration, 0, Math.max(0, duration - 0.04));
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
      cancelAnimationFrame(rafId);
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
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
        {/* Top Project Header */}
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
            Scroll-driven mechanical showcase—every scroll advances the callout film and reveals the car from engineering to launch.
          </p>
        </div>

        {/* Center Stage: Scroll-Controlled Video + Live Callout Readout */}
        <div className="my-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="relative overflow-hidden rounded-2xl border border-[#E5DED5]/15 bg-[#0B0E10] shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
              <video
                ref={videoRef}
                src={encodeURI("/projects/Car campaign/car videos/bmw showcase with callouts.mp4")}
                muted
                playsInline
                preload="auto"
                className="w-full aspect-video object-cover block"
              />

              {/* Subtle Bottom Scroll Progress Bar */}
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

          {/* Right Column: One-Line Callout & Specs */}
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

        {/* Bottom Trigger: Click Icon / Button to Open Campaign Posts & Extra Reels */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E5DED5]/15 pt-5">
          <p className="text-xs sm:text-sm text-[#E5DED5]/75">
            Engineered to command attention—scroll through the callouts or open the campaign posts archive.
          </p>

          <button
            type="button"
            onClick={() => setArchiveOpen(true)}
            aria-label="Open BMW M4 campaign posts and reels"
            className="inline-flex items-center gap-2.5 rounded-full border border-[#C5A467]/60 bg-[#C5A467]/15 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#F5EFE4] hover:bg-[#C5A467]/25 transition cursor-pointer"
          >
            <Layers className="w-4 h-4 text-[#C5A467]" aria-hidden="true" />
            <span>Campaign Posts &amp; Reels</span>
          </button>
        </div>
      </div>

      {/* Expandable Campaign Posts & Extra Videos Modal */}
      {archiveOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="BMW M4 Campaign Archive"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-8 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setArchiveOpen(false);
          }}
        >
          <div className="relative w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-2xl border border-[#E5DED5]/20 bg-[#14191D] p-6 sm:p-8 text-[#E5DED5]">
            <div className="flex items-center justify-between border-b border-[#E5DED5]/15 pb-4">
              <div>
                <span className="text-[10px] tracking-[0.22em] uppercase text-[#C5A467]">
                  CAMPAIGN ARCHIVE • 2025 M4 COMPETITION
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#F5EFE4] mt-1">
                  Visuals &amp; Campaign Posts
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setArchiveOpen(false)}
                aria-label="Close campaign archive"
                className="rounded-full border border-[#E5DED5]/20 p-2 text-[#E5DED5]/80 hover:text-white hover:border-[#C5A467] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Video Switcher */}
            <div className="mt-6">
              <div className="flex flex-wrap gap-2 mb-4">
                {SHOWCASE_VIDEOS.map((vid) => (
                  <button
                    key={vid.src}
                    type="button"
                    onClick={() => setSelectedArchiveVideo(vid.src)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs tracking-wider uppercase border transition cursor-pointer ${
                      selectedArchiveVideo === vid.src
                        ? "border-[#C5A467] bg-[#C5A467]/20 text-[#F5EFE4]"
                        : "border-[#E5DED5]/15 text-[#E5DED5]/70 hover:border-[#E5DED5]/40"
                    }`}
                  >
                    <Film className="w-3.5 h-3.5 text-[#C5A467]" />
                    <span>{vid.label}</span>
                  </button>
                ))}
              </div>

              <video
                key={selectedArchiveVideo}
                src={encodeURI(selectedArchiveVideo)}
                controls
                playsInline
                className="w-full aspect-video rounded-xl border border-[#E5DED5]/15 bg-black"
              />
            </div>

            {/* Campaign Still Posts */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {CAMPAIGN_STILLS.map((item) => (
                <figure
                  key={item.src}
                  className="overflow-hidden rounded-xl border border-[#E5DED5]/15 bg-[#0E1215]"
                >
                  <img
                    src={encodeURI(item.src)}
                    alt={item.caption}
                    className="w-full h-64 object-cover"
                  />
                  <figcaption className="p-3.5 text-xs text-[#E5DED5]/80 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#C5A467] shrink-0" />
                    <span>{item.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function THREE_CLAMP(val: number, min: number, max: number) {
  return Math.min(Math.max(val, min), max);
}