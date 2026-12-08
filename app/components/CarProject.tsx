"use client";

import { useRef, useState } from "react";
import { Image as ImageIcon, Touchpad, X, Maximize2 } from "lucide-react";

interface CarPostItem {
  id: string;
  postNumber: string;
  imageSrc: string;
  title: string;
  clientPitch: string;
  valueAngle: string;
}

const CAR_CAMPAIGN_POSTS: CarPostItem[] = [
  {
    id: "post-01",
    postNumber: "POST 01",
    imageSrc: encodeURI("/projects/Car campaign/car images/image 1.jpeg"),
    title: "Showroom Presence & Precision Framing",
    clientPitch:
      "Built for automotive brands and dealerships that want every launch visual to feel high-budget, razor-sharp, and unmistakably premium on social feeds.",
    valueAngle:
      "Captures sculpted bodywork, dramatic studio lighting, and instant visual authority that turns scrollers into serious inquiries.",
  },
  {
    id: "post-02",
    postNumber: "POST 02",
    imageSrc: encodeURI("/projects/Car campaign/car images/image 2.jpeg"),
    title: "Performance Callouts That Sell Engineering",
    clientPitch:
      "Turns raw specs—3.0L TwinPower Turbo inline-six, 523 HP, and 479 lb-ft—into clean architectural callouts viewers immediately understand and trust.",
    valueAngle:
      "Pairs atmospheric garage lighting with clear performance highlights so enthusiasts and buyers grasp capability at a glance.",
  },
];

export default function CarProject() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [postOpen, setPostOpen] = useState(false);
  const [expandedPost, setExpandedPost] = useState<CarPostItem | null>(null);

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
      className="relative w-full bg-[#121619] text-[#E5DED5] border-t border-[#E5DED5]/10 py-14 sm:py-16 px-4 sm:px-8 md:px-12 lg:px-20"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-7 sm:gap-8">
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
        </div>

        {/* Full-Cover Video + Spec Callout Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          <div className="lg:col-span-8 flex flex-col">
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
              className="relative w-full h-[320px] sm:h-[420px] lg:h-[460px] overflow-hidden rounded-2xl border border-[#E5DED5]/15 bg-[#0B0E10] shadow-[0_24px_70px_rgba(0,0,0,0.65)] cursor-pointer select-none touch-manipulation"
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
                className="w-full h-full object-cover object-center block"
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#E5DED5]/60">
              <span>BMW SHOWCASE WITH CALLOUTS</span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between gap-6 rounded-2xl border border-[#E5DED5]/15 bg-[#181E22]/90 p-5 sm:p-6">
            <div>
              <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#C5A467]">
                2025 G82 LCI HIGHLIGHTS
              </span>
              <p className="mt-3 font-serif text-xl sm:text-2xl leading-snug text-[#F5F0E6]">
                Precision engineering and callout detail—built to stand out on every frame.
              </p>
            </div>

            <div className="border-t border-[#E5DED5]/10 pt-4 space-y-2 text-xs text-[#E5DED5]/75">
              <div className="flex justify-between gap-2">
                <span className="uppercase tracking-wider text-[#E5DED5]/50">Engine</span>
                <span>3.0L S58 Twin-Turbo I6</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="uppercase tracking-wider text-[#E5DED5]/50">Output</span>
                <span>523 HP • M xDrive • 8-Spd</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="uppercase tracking-wider text-[#E5DED5]/50">0–60 MPH</span>
                <span className="text-[#C5A467] font-medium">~3.4 Seconds</span>
              </div>
            </div>
          </div>
        </div>

        {/* Single Prompt Under the Post + Visible Icon + Mobile-Friendly Post Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E5DED5]/15 pt-5">
          <button
            type="button"
            onClick={toggleVideoPlay}
            className="inline-flex items-center gap-3 text-left text-xs sm:text-sm text-[#E5DED5]/85 hover:text-[#F5EFE4] py-2 px-1 rounded-lg touch-manipulation cursor-pointer"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#C5A467]/50 bg-[#C5A467]/15 text-[#C5A467] shrink-0">
              <Touchpad className="w-4 h-4" aria-hidden="true" />
            </span>
            <span>
              {isPlaying
                ? "Touch screen to pause — tap to open campaign post."
                : "Touch screen to play — open the campaign post beside it."}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setPostOpen((prev) => !prev)}
            aria-label="Toggle BMW M4 campaign posts"
            aria-expanded={postOpen}
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2.5 rounded-full border border-[#C5A467]/60 bg-[#C5A467]/15 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F5EFE4] hover:bg-[#C5A467]/25 transition touch-manipulation cursor-pointer"
          >
            <ImageIcon className="w-4 h-4 text-[#C5A467] shrink-0" aria-hidden="true" />
            <span>{postOpen ? "Hide Posts" : "Campaign Posts"}</span>
          </button>
        </div>

        {/* Lumine-Style Campaign Post Cards (Image 1 & Image 2) */}
        {postOpen && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {CAR_CAMPAIGN_POSTS.map((post) => (
              <article
                key={post.id}
                className="group rounded-2xl border border-[#E5DED5]/15 bg-[#181E22]/90 overflow-hidden flex flex-col justify-between shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setExpandedPost(post)}
                    aria-label={`Expand ${post.title}`}
                    className="relative w-full h-[300px] sm:h-[360px] overflow-hidden bg-[#0B0E10] block text-left cursor-pointer touch-manipulation"
                  >
                    <img
                      src={post.imageSrc}
                      alt={post.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#111815]/85 border border-[#E5DED5]/20 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-[#F2ECE2]">
                      <Maximize2 className="w-3 h-3 text-[#C5A467]" />
                      <span>Tap to Expand</span>
                    </span>
                  </button>

                  <div className="p-5 sm:p-6 space-y-3">
                    <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.22em] uppercase text-[#C5A467]">
                      <span>{post.postNumber}</span>
                      <span>CLIENT CAMPAIGN VALUE</span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl text-[#F5F0E6]">
                      {post.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#E5DED5]/85">
                      {post.clientPitch}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-[#E5DED5]/10">
                  <p className="text-xs leading-relaxed text-[#C5A467]/95">
                    {post.valueAngle}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Expanded Post Lightbox Modal */}
      {expandedPost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={expandedPost.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-8 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setExpandedPost(null);
          }}
        >
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#E5DED5]/20 bg-[#14191D] p-4 sm:p-6 text-[#E5DED5]">
            <div className="flex items-start justify-between gap-4 border-b border-[#E5DED5]/15 pb-4 mb-5">
              <div>
                <span className="text-[10px] tracking-[0.22em] uppercase text-[#C5A467]">
                  {expandedPost.postNumber} • 2025 M4 COMPETITION
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-[#F5EFE4] mt-1">
                  {expandedPost.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setExpandedPost(null)}
                aria-label="Close expanded post"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-full border border-[#E5DED5]/20 p-2 text-[#E5DED5]/80 hover:text-white hover:border-[#C5A467] touch-manipulation cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <figure className="overflow-hidden rounded-xl border border-[#E5DED5]/15 bg-[#0E1215]">
              <img
                src={expandedPost.imageSrc}
                alt={expandedPost.title}
                className="w-full h-auto max-h-[58vh] object-contain mx-auto block"
              />
            </figure>

            <div className="mt-4 space-y-2 text-sm leading-relaxed text-[#E5DED5]/85">
              <p>{expandedPost.clientPitch}</p>
              <p className="text-xs text-[#C5A467]">{expandedPost.valueAngle}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}