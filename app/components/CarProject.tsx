"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, Pause, ArrowUpRight, Film, ArrowLeft } from "lucide-react";

export interface CarPostItem {
  id: string;
  indexLabel: string;
  title: string;
  caption: string;
  src: string;
}

export interface CarVideoItem {
  id: "callouts" | "showcase" | "assembly";
  label: string;
  title: string;
  subtitle: string;
  src: string;
  poster?: string;
  relatedPosts: CarPostItem[];
}

const POST_01: CarPostItem = {
  id: "m4-post-01",
  indexLabel: "POST 01",
  title: "BMW M4 Competition — Spec & Callout Visual",
  caption: "Campaign still paired with performance highlights, engineering callouts, and launch framing.",
  src: "/projects/Car%20campaign/car%20images/image%201.jpeg",
};

const POST_02: CarPostItem = {
  id: "m4-post-02",
  indexLabel: "POST 02",
  title: "BMW M4 Competition — Brooklyn Grey Studio Visual",
  caption: "Campaign still paired with the studio showcase and metallic finish presentation.",
  src: "/projects/Car%20campaign/car%20images/image%202.jpeg",
};

const VIDEOS: CarVideoItem[] = [
  {
    id: "callouts",
    label: "VIDEO 01",
    title: "Performance & Spec Callouts",
    subtitle: "Technical highlights & motion callouts",
    src: "/projects/Car%20campaign/car%20videos/bmw%20showcase%20with%20callouts.mp4",
    poster: POST_01.src,
    relatedPosts: [POST_01],
  },
  {
    id: "showcase",
    label: "VIDEO 02",
    title: "BMW M4 Studio Showcase",
    subtitle: "Brooklyn Grey metallic studio presentation",
    src: "/projects/Car%20campaign/car%20videos/BMW%20M4%20Studio%20Showcase.mp4",
    poster: POST_02.src,
    relatedPosts: [POST_02],
  },
  {
    id: "assembly",
    label: "VIDEO 03",
    title: "3D Assembly & Engineering",
    subtitle: "Exploded structural & component sequence",
    src: "/projects/Car%20campaign/car%20videos/Car%20assembly%203d%20visual.mp4",
    poster: POST_01.src,
    relatedPosts: [POST_01, POST_02],
  },
];

interface CarProjectProps {
  onExplorePosts?: () => void;
}

export default function CarProject({ onExplorePosts }: CarProjectProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [videoError, setVideoError] = useState<boolean>(false);
  const [videoRatio, setVideoRatio] = useState<number>(16 / 9);
  const [shouldPreload, setShouldPreload] = useState<boolean>(false);
  const [postsViewOpen, setPostsViewOpen] = useState<boolean>(false);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [missingImages, setMissingImages] = useState<Record<string, boolean>>({});

  const activeVideo = VIDEOS[activeIndex] ?? VIDEOS[0];
  const currentRelatedPosts = activeVideo.relatedPosts;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldPreload(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    setVideoError(false);
    setIsPlaying(false);

    const handleMetadata = () => {
      if (video.videoWidth > 0 && video.videoHeight > 0) {
        setVideoRatio(video.videoWidth / video.videoHeight);
      }
    };

    const lockFirstFrame = () => {
      setVideoError(false);
      handleMetadata();
      try {
        video.pause();
        video.currentTime = 0.02;
      } catch {
        // Ignore seek error before metadata loads
      }
    };

    const handleError = () => {
      setVideoError(true);
      setIsPlaying(false);
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => {
      video.pause();
      setIsPlaying(false);
    };

    video.addEventListener("loadedmetadata", handleMetadata);
    video.addEventListener("loadeddata", lockFirstFrame);
    video.addEventListener("error", handleError);
    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);
    video.addEventListener("ended", handleEnded);

    video.load();

    return () => {
      video.removeEventListener("loadedmetadata", handleMetadata);
      video.removeEventListener("loadeddata", lockFirstFrame);
      video.removeEventListener("error", handleError);
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
      video.removeEventListener("ended", handleEnded);
    };
  }, [activeIndex, activeVideo.src]);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video || videoError || postsViewOpen) return;

    if (video.paused) {
      video.muted = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    } else {
      video.pause();
    }
  };

  const handleSelectVideo = (index: number) => {
    setActiveIndex(index);
    setSelectedPostId(null);
  };

  const handleOpenPosts = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const video = videoRef.current;
    if (video && !video.paused) {
      video.pause();
    }
    setSelectedPostId(null);
    setPostsViewOpen(true);
    onExplorePosts?.();
  };

  const handleBackToVideo = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedPostId(null);
    setPostsViewOpen(false);
  };

  const frameDynamicStyle = {
    "--video-ratio": `${videoRatio}`,
  } as React.CSSProperties;

  return (
    <section
      ref={sectionRef}
      id="bmw-m4-competition"
      className="m4-showcase-section"
      style={frameDynamicStyle}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="m4-showcase-container">
        <div className="m4-showcase-header">
          <div className="m4-showcase-meta">
            <span className="m4-showcase-index">05 / AUTOMOTIVE CAMPAIGN</span>
            <h2 className="m4-showcase-title">
              BMW M4 <em>COMPETITION</em>
            </h2>
            <p className="m4-showcase-desc">
              Brooklyn Grey metallic studio showcase, performance callouts, and
              3D assembly sequence.
            </p>
          </div>

          <button
            type="button"
            className="m4-touch-btn"
            onClick={handleTogglePlay}
          >
            {isPlaying ? (
              <>
                <Pause size={12} strokeWidth={2} aria-hidden="true" />
                <span>PAUSE SEQUENCE</span>
              </>
            ) : (
              <>
                <Play size={12} strokeWidth={2} aria-hidden="true" />
                <span>TOUCH SCREEN TO PLAY</span>
              </>
            )}
          </button>
        </div>

        <div className="m4-showcase-stage" onClick={handleTogglePlay}>
          <video
            ref={videoRef}
            key={activeVideo.src}
            className={`m4-showcase-video ${postsViewOpen ? "is-faded" : ""}`}
            poster={activeVideo.poster}
            muted
            playsInline
            controls
            preload={shouldPreload ? "auto" : "metadata"}
            controlsList="nodownload nofullscreen noremoteplayback"
            disablePictureInPicture
          >
            <source src={activeVideo.src} type="video/mp4" />
          </video>

          {videoError && !postsViewOpen && (
            <div className="m4-video-missing">
              <span>
                {activeVideo.label} — {activeVideo.title}
              </span>
              <p>
                Video could not be loaded from <code>{activeVideo.src}</code>.
              </p>
            </div>
          )}
        </div>

        <div className="m4-video-grid" role="tablist" aria-label="BMW M4 videos">
          {VIDEOS.map((video, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={video.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectVideo(index)}
                className={`m4-video-card ${isSelected ? "is-selected" : ""}`}
              >
                <div className="m4-card-top">
                  <span>{video.label}</span>
                  <small>
                    {isSelected ? (isPlaying ? "PLAYING" : "SELECTED") : "OPEN"}
                  </small>
                </div>
                <strong>{video.title}</strong>
                <p>{video.subtitle}</p>
              </button>
            );
          })}
        </div>

        <div className="m4-showcase-footer" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="m4-posts-btn"
            onClick={handleOpenPosts}
          >
            <span className="m4-icon-badge">
              <Film size={15} strokeWidth={1.9} aria-hidden="true" />
            </span>
            <span className="m4-posts-label">EXPLORE THE CAMPAIGN POSTS</span>
            <ArrowUpRight
              size={14}
              strokeWidth={1.9}
              className="m4-posts-arrow"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {postsViewOpen && (
        <div
          className="m4-posts-overlay"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="m4-posts-sheet">
            <div className="m4-posts-top">
              <div className="m4-posts-titles">
                <span className="m4-posts-kicker">
                  05 / {activeVideo.label} — {activeVideo.title}
                </span>
                <h3 className="m4-posts-heading">
                  CAMPAIGN <em>POSTS</em>
                </h3>
              </div>

              <button
                type="button"
                className="m4-back-to-video-btn"
                onClick={handleBackToVideo}
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>BACK TO VIDEO</span>
              </button>
            </div>

            <div className="m4-posts-grid">
              {currentRelatedPosts.map((post) => {
                const isFocused = selectedPostId === post.id;
                return (
                  <article
                    key={post.id}
                    className={`m4-post-card ${isFocused ? "is-focused" : ""}`}
                    onClick={() =>
                      setSelectedPostId((prev) => (prev === post.id ? null : post.id))
                    }
                  >
                    <div className="m4-post-frame">
                      {missingImages[post.id] ? (
                        <div className="m4-post-fallback">
                          Image not found at <code>{post.src}</code>
                        </div>
                      ) : (
                        <img
                          src={post.src}
                          alt={post.title}
                          className={`m4-post-img ${isFocused ? "is-zoomed" : ""}`}
                          onError={() =>
                            setMissingImages((prev) => ({ ...prev, [post.id]: true }))
                          }
                        />
                      )}
                    </div>

                    <div className="m4-post-body">
                      <div className="m4-post-meta">
                        <span className="m4-post-num">{post.indexLabel}</span>
                        <span className="m4-post-hint">
                          {isFocused ? "STANDARD SIZE" : "TAP TO FOCUS"}
                        </span>
                      </div>
                      <h4 className="m4-post-title">{post.title}</h4>
                      <p className="m4-post-caption">{post.caption}</p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="m4-posts-bottom">
              <button
                type="button"
                className="m4-back-to-video-btn"
                onClick={handleBackToVideo}
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>BACK TO VIDEO</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .m4-showcase-section {
          position: relative;
          width: 100%;
          min-height: 100svh;
          padding: 48px 4vw;
          background: radial-gradient(
              circle at 72% 24%,
              rgba(195, 205, 216, 0.1),
              transparent 46%
            ),
            linear-gradient(155deg, #16181c 0%, #202429 52%, #121417 100%);
          color: #e6e8eb;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          touch-action: manipulation;
        }

        .m4-showcase-container {
          position: relative;
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .m4-showcase-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: nowrap;
        }

        .m4-showcase-meta {
          display: flex;
          flex-direction: column;
          gap: 5px;
          max-width: 680px;
          min-width: 0;
        }

        .m4-showcase-index {
          font-size: 11px;
          letter-spacing: 0.22em;
          color: #a9b3be;
          text-transform: uppercase;
        }

        .m4-showcase-title {
          margin: 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(26px, 3vw, 40px);
          line-height: 1.08;
          font-weight: 400;
          text-transform: uppercase;
          color: #f3f5f7;
        }

        .m4-showcase-title em {
          color: #bcc6d1;
          font-style: italic;
        }

        .m4-showcase-desc {
          margin: 0;
          font-size: 13.5px;
          line-height: 1.55;
          color: rgba(230, 232, 235, 0.8);
        }

        .m4-touch-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 10px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #f2f4f7;
          background: rgba(196, 206, 217, 0.08);
          padding: 8px 14px;
          border: 1px solid rgba(196, 206, 217, 0.24);
          border-radius: 999px;
          white-space: nowrap;
          flex-shrink: 0;
          cursor: pointer;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .m4-touch-btn:hover {
          border-color: rgba(196, 206, 217, 0.55);
          background: rgba(196, 206, 217, 0.16);
        }

        .m4-showcase-stage {
          position: relative;
          width: 100%;
          max-width: min(100%, calc(74svh * var(--video-ratio, 1.7778)));
          aspect-ratio: var(--video-ratio, 16 / 9);
          margin: 0 auto;
          background: #0e1013;
          border-radius: 14px;
          border: 1px solid rgba(196, 206, 217, 0.22);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
          overflow: hidden;
          cursor: pointer;
          z-index: 1;
        }

        .m4-showcase-video {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: contain;
          object-position: center;
          transform: translateZ(0);
          backface-visibility: hidden;
          transition: opacity 0.35s ease;
        }

        .m4-showcase-video.is-faded {
          opacity: 0.2;
        }

        .m4-video-missing {
          position: absolute;
          inset: 16px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 6px;
          text-align: center;
          padding: 16px;
          background: rgba(14, 16, 19, 0.92);
          color: #f3f5f7;
          font-size: 13px;
          border-radius: 10px;
        }

        .m4-video-missing span {
          font-size: 10px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #bcc6d1;
        }

        .m4-video-missing p {
          margin: 0;
          font-size: 12.5px;
          color: rgba(230, 232, 235, 0.78);
        }

        .m4-video-grid {
          width: 100%;
          max-width: min(100%, calc(74svh * var(--video-ratio, 1.7778)));
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
        }

        .m4-video-card {
          text-align: left;
          padding: 13px 15px;
          border-radius: 12px;
          border: 1px solid rgba(196, 206, 217, 0.16);
          background: rgba(28, 32, 37, 0.72);
          color: #f3f5f7;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 4px;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .m4-video-card.is-selected {
          border-color: rgba(196, 206, 217, 0.72);
          background: rgba(196, 206, 217, 0.14);
        }

        .m4-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 9.5px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #bcc6d1;
        }

        .m4-card-top small {
          color: rgba(230, 232, 235, 0.7);
          font-size: 9px;
        }

        .m4-video-card strong {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 14px;
          font-weight: 400;
          color: #f3f5f7;
        }

        .m4-video-card p {
          margin: 0;
          font-size: 11.5px;
          color: rgba(230, 232, 235, 0.65);
        }

        .m4-showcase-footer {
          position: relative;
          z-index: 30;
          width: 100%;
          max-width: min(100%, calc(74svh * var(--video-ratio, 1.7778)));
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }

        .m4-posts-btn {
          position: relative;
          z-index: 31;
          display: inline-flex;
          align-items: center;
          gap: 11px;
          padding: 7px 16px 7px 8px;
          border-radius: 999px;
          border: 1px solid rgba(196, 206, 217, 0.42);
          background: rgba(196, 206, 217, 0.14);
          color: #f5f7fa;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.14em;
          cursor: pointer;
          touch-action: manipulation;
          transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
        }

        .m4-posts-btn:hover {
          transform: translateY(-1px);
          border-color: rgba(196, 206, 217, 0.8);
          background: rgba(196, 206, 217, 0.22);
        }

        .m4-icon-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: #c4ced9;
          color: #16181c;
          flex-shrink: 0;
        }

        .m4-posts-label {
          line-height: 1.2;
        }

        .m4-posts-arrow {
          color: #c4ced9;
          flex-shrink: 0;
        }

        .m4-posts-overlay {
          position: fixed;
          inset: 0;
          z-index: 80;
          overflow-y: auto;
          background: radial-gradient(
              circle at 72% 20%,
              rgba(195, 205, 216, 0.1),
              transparent 48%
            ),
            rgba(18, 20, 23, 0.97);
          padding: 32px 24px 56px;
        }

        .m4-posts-sheet {
          max-width: 1080px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .m4-posts-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding-bottom: 16px;
          border-bottom: 1px solid rgba(230, 232, 235, 0.12);
          flex-wrap: wrap;
        }

        .m4-posts-titles {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .m4-posts-kicker {
          font-size: 10px;
          letter-spacing: 0.22em;
          color: #a9b3be;
          text-transform: uppercase;
        }

        .m4-posts-heading {
          margin: 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(24px, 3vw, 36px);
          font-weight: 400;
          color: #f3f5f7;
        }

        .m4-posts-heading em {
          color: #bcc6d1;
          font-style: italic;
        }

        .m4-back-to-video-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 16px;
          border-radius: 999px;
          border: 1px solid rgba(230, 232, 235, 0.24);
          background: rgba(230, 232, 235, 0.08);
          color: #f3f5f7;
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          cursor: pointer;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .m4-back-to-video-btn:hover {
          border-color: rgba(196, 206, 217, 0.75);
          background: rgba(196, 206, 217, 0.18);
        }

        .m4-posts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
        }

        .m4-post-card {
          background: #1c2025;
          border: 1px solid rgba(230, 232, 235, 0.12);
          border-radius: 16px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          cursor: pointer;
          transition: transform 0.2s ease, border-color 0.2s ease;
        }

        .m4-post-card:hover {
          transform: translateY(-2px);
          border-color: rgba(196, 206, 217, 0.42);
        }

        .m4-post-card.is-focused {
          grid-column: 1 / -1;
          border-color: rgba(196, 206, 217, 0.72);
        }

        .m4-post-frame {
          background: #0e1013;
          padding: 12px;
          border-bottom: 1px solid rgba(230, 232, 235, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .m4-post-img {
          width: 100%;
          height: auto;
          display: block;
          border-radius: 10px;
        }

        .m4-post-img.is-zoomed {
          max-height: 72svh;
          width: auto;
          max-width: 100%;
          object-fit: contain;
        }

        .m4-post-fallback {
          padding: 24px;
          font-size: 12px;
          color: rgba(230, 232, 235, 0.7);
          text-align: center;
        }

        .m4-post-body {
          padding: 16px 18px 20px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .m4-post-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .m4-post-num {
          font-size: 10px;
          letter-spacing: 0.2em;
          color: #bcc6d1;
        }

        .m4-post-hint {
          font-size: 10px;
          letter-spacing: 0.14em;
          color: rgba(230, 232, 235, 0.56);
        }

        .m4-post-title {
          margin: 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 18px;
          font-weight: 400;
          line-height: 1.3;
          color: #f3f5f7;
        }

        .m4-post-caption {
          margin: 0;
          font-size: 13px;
          line-height: 1.55;
          color: rgba(230, 232, 235, 0.76);
        }

        .m4-posts-bottom {
          display: flex;
          justify-content: flex-start;
        }

        @media (max-width: 800px) {
          .m4-showcase-section {
            min-height: auto;
            display: block;
            padding: 64px 16px;
            border-top: 1px solid rgba(196, 206, 217, 0.14);
            overflow: visible;
          }

          .m4-showcase-container {
            max-width: 100%;
            gap: 16px;
          }

          .m4-showcase-header {
            flex-direction: column;
            align-items: flex-start;
            flex-wrap: wrap;
            gap: 12px;
          }

          .m4-showcase-title {
            font-size: 28px;
            line-height: 1.05;
          }

          .m4-showcase-desc {
            font-size: 13px;
          }

          .m4-showcase-stage,
          .m4-video-grid,
          .m4-showcase-footer {
            max-width: 100%;
            width: 100%;
          }

          .m4-showcase-stage {
            height: auto;
            aspect-ratio: var(--video-ratio, 16 / 9);
            border-radius: 10px;
          }

          .m4-video-grid {
            grid-template-columns: 1fr;
            gap: 10px;
          }

          .m4-showcase-footer {
            flex-direction: column;
            align-items: stretch;
            gap: 12px;
          }

          .m4-posts-btn {
            width: 100%;
            justify-content: space-between;
            padding: 8px 14px 8px 8px;
          }

          .m4-posts-overlay {
            padding: 20px 14px 48px;
          }

          .m4-posts-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .m4-back-to-video-btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}