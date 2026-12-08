"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Play,
  Volume2,
  VolumeX,
  ArrowUpRight,
  Film,
  ArrowLeft,
} from "lucide-react";

export interface CarVideoItem {
  id: "callouts" | "showcase" | "assembly";
  label: string;
  title: string;
  subtitle: string;
  src: string;
  poster?: string;
}

export interface CarCampaignPost {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  src: string;
}

const CAR_POSTS: CarCampaignPost[] = [
  {
    id: "m4-post-1",
    indexLabel: "POST 01",
    title: "BMW M4 Competition Campaign & Spec Visual",
    subtitle: "Performance positioning, engineering callouts, and launch creative.",
    src: "/projects/Car%20campaign/car%20images/image%201.jpeg",
  },
  {
    id: "m4-post-2",
    indexLabel: "POST 02",
    title: "BMW M4 Brooklyn Grey Studio Presentation",
    subtitle: "Structured visual showcase highlighting form, finish, and presence.",
    src: "/projects/Car%20campaign/car%20images/image%202.jpeg",
  },
];

const VIDEOS: CarVideoItem[] = [
  {
    id: "callouts",
    label: "VIDEO 01",
    title: "Performance & Spec Callouts",
    subtitle: "Technical highlights & motion callouts",
    src: "/projects/Car%20campaign/car%20videos/bmw%20showcase%20with%20callouts.mp4",
    poster: CAR_POSTS[0].src,
  },
  {
    id: "showcase",
    label: "VIDEO 02",
    title: "BMW M4 Studio Showcase",
    subtitle: "Brooklyn Grey metallic studio presentation",
    src: "/projects/Car%20campaign/car%20videos/BMW%20M4%20Studio%20Showcase.mp4",
    poster: CAR_POSTS[1].src,
  },
  {
    id: "assembly",
    label: "VIDEO 03",
    title: "3D Assembly & Engineering",
    subtitle: "Exploded structural & component sequence",
    src: "/projects/Car%20campaign/car%20videos/Car%20assembly%203d%20visual.mp4",
    poster: CAR_POSTS[0].src,
  },
];

interface CarProjectProps {
  onExplorePosts?: () => void;
}

export default function CarProject({ onExplorePosts }: CarProjectProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [videoError, setVideoError] = useState<boolean>(false);
  const [videoRatio, setVideoRatio] = useState<number>(16 / 9);
  const [shouldPreload, setShouldPreload] = useState<boolean>(false);
  const [postsViewOpen, setPostsViewOpen] = useState<boolean>(false);
  const [expandedPostId, setExpandedPostId] = useState<string | null>(null);
  const [missingImages, setMissingImages] = useState<Record<string, boolean>>({});

  const activeVideo = VIDEOS[activeIndex] ?? VIDEOS[0];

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
    setHasStarted(false);
    video.muted = isMuted;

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
      setHasStarted(false);
    };

    const handlePlay = () => {
      setHasStarted(true);
    };

    video.addEventListener("loadedmetadata", handleMetadata);
    video.addEventListener("loadeddata", lockFirstFrame);
    video.addEventListener("error", handleError);
    video.addEventListener("play", handlePlay);

    video.load();

    return () => {
      video.removeEventListener("loadedmetadata", handleMetadata);
      video.removeEventListener("loadeddata", lockFirstFrame);
      video.removeEventListener("error", handleError);
      video.removeEventListener("play", handlePlay);
    };
  }, [activeIndex, activeVideo.src]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMuted;
  }, [isMuted]);

  const startOnce = () => {
    const video = videoRef.current;
    if (!video || videoError || postsViewOpen) return;
    if (hasStarted && !video.paused) return;

    video.muted = isMuted;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        setHasStarted(false);
      });
    }
    setHasStarted(true);
  };

  const handleToggleMute = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const handleSelectVideo = (index: number) => {
    setActiveIndex(index);
  };

  const handleOpenPosts = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setExpandedPostId(null);
    setPostsViewOpen(true);
    onExplorePosts?.();
  };

  const handleBackToVideo = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setExpandedPostId(null);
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

          <div className="m4-header-actions" onClick={(e) => e.stopPropagation()}>
            {!hasStarted && (
              <button
                type="button"
                className="m4-action-pill"
                onClick={startOnce}
              >
                <Play size={12} strokeWidth={2} aria-hidden="true" />
                <span>CLICK TO PLAY</span>
              </button>
            )}

            <button
              type="button"
              className="m4-action-pill"
              onClick={handleToggleMute}
              aria-label={isMuted ? "Unmute volume" : "Mute volume"}
            >
              {isMuted ? (
                <>
                  <VolumeX size={13} strokeWidth={2} aria-hidden="true" />
                  <span>VOICE OFF</span>
                </>
              ) : (
                <>
                  <Volume2 size={13} strokeWidth={2} aria-hidden="true" />
                  <span>VOICE ON</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="m4-showcase-stage" onClick={startOnce}>
          <video
            ref={videoRef}
            key={activeVideo.src}
            className={`m4-showcase-video ${postsViewOpen ? "is-faded" : ""}`}
            poster={activeVideo.poster}
            muted={isMuted}
            playsInline
            preload={shouldPreload ? "auto" : "metadata"}
          >
            <source src={activeVideo.src} type="video/mp4" />
          </video>

          {!hasStarted && !videoError && !postsViewOpen && (
            <div className="m4-stage-prompt">
              <span className="m4-stage-prompt-badge">
                <Play size={13} strokeWidth={2} aria-hidden="true" />
                <span>CLICK ONCE TO INTERACT</span>
              </span>
            </div>
          )}

          <button
            type="button"
            className="m4-stage-volume-btn"
            onClick={handleToggleMute}
            aria-label={isMuted ? "Unmute volume" : "Mute volume"}
          >
            {isMuted ? (
              <VolumeX size={15} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Volume2 size={15} strokeWidth={2} aria-hidden="true" />
            )}
          </button>

          {videoError && !postsViewOpen && (
            <div className="m4-video-missing">
              <span>
                {activeVideo.label} — {activeVideo.title}
              </span>
              <p>
                Media could not be loaded from <code>{activeVideo.src}</code>.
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
                    {isSelected ? (hasStarted ? "ACTIVE" : "SELECTED") : "OPEN"}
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
          className="m4-creatives-overlay"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="m4-creatives-sheet">
            <div className="m4-creatives-top">
              <div className="m4-creatives-titles">
                <span className="m4-creatives-kicker">
                  05 / AUTOMOTIVE CAMPAIGN ARCHIVE
                </span>
                <h3 className="m4-creatives-heading">
                  CAMPAIGN <em>CREATIVES</em>
                </h3>
              </div>

              <button
                type="button"
                className="m4-back-btn"
                onClick={handleBackToVideo}
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>BACK TO VIDEO</span>
              </button>
            </div>

            <div className="m4-creatives-grid">
              {CAR_POSTS.map((post) => {
                const isExpanded = expandedPostId === post.id;
                return (
                  <article
                    key={post.id}
                    className={`m4-creative-card ${isExpanded ? "is-expanded" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setExpandedPostId((prev) => (prev === post.id ? null : post.id));
                    }}
                  >
                    <div className="m4-creative-frame">
                      {missingImages[post.id] ? (
                        <div className="m4-creative-fallback">
                          Image not found at <code>{post.src}</code>
                        </div>
                      ) : (
                        <img
                          src={post.src}
                          alt={post.title}
                          className={`m4-creative-img ${isExpanded ? "is-expanded" : ""}`}
                          onError={() =>
                            setMissingImages((prev) => ({ ...prev, [post.id]: true }))
                          }
                        />
                      )}
                    </div>

                    <div className="m4-creative-body">
                      <div className="m4-creative-meta">
                        <span className="m4-creative-num">{post.indexLabel}</span>
                        <span className="m4-creative-hint">
                          {isExpanded ? "STANDARD VIEW" : "TAP TO EXPAND"}
                        </span>
                      </div>
                      <h4 className="m4-creative-title">{post.title}</h4>
                      <p className="m4-creative-subtitle">{post.subtitle}</p>
                    </div>
                  </article>
                );
              })}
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

        .m4-header-actions {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }

        .m4-action-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 10px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #f2f4f7;
          background: rgba(196, 206, 217, 0.08);
          padding: 8px 14px;
          border: 1px solid rgba(196, 206, 217, 0.24);
          border-radius: 999px;
          white-space: nowrap;
          cursor: pointer;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .m4-action-pill:hover {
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

        .m4-stage-prompt {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(14, 16, 19, 0.22);
          pointer-events: none;
        }

        .m4-stage-prompt-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 16px;
          border-radius: 999px;
          background: rgba(20, 23, 28, 0.86);
          border: 1px solid rgba(196, 206, 217, 0.45);
          color: #f3f5f7;
          font-size: 10px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        .m4-stage-volume-btn {
          position: absolute;
          right: 14px;
          bottom: 14px;
          z-index: 5;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid rgba(196, 206, 217, 0.36);
          background: rgba(18, 20, 24, 0.82);
          color: #f3f5f7;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;
        }

        .m4-stage-volume-btn:hover {
          border-color: rgba(196, 206, 217, 0.75);
          background: rgba(32, 36, 42, 0.94);
          transform: scale(1.04);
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

        .m4-creatives-overlay {
          position: fixed;
          inset: 0;
          z-index: 80;
          overflow-y: auto;
          background: radial-gradient(
              circle at 72% 20%,
              rgba(195, 205, 216, 0.1),
              transparent 48%
            ),
            rgba(18, 20, 23, 0.96);
          padding: 28px 24px 56px;
        }

        .m4-creatives-sheet {
          max-width: 1140px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .m4-creatives-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding-bottom: 16px;
          border-bottom: 1px solid rgba(230, 232, 235, 0.12);
          flex-wrap: wrap;
        }

        .m4-creatives-titles {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .m4-creatives-kicker {
          font-size: 10px;
          letter-spacing: 0.22em;
          color: #a9b3be;
          text-transform: uppercase;
        }

        .m4-creatives-heading {
          margin: 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(24px, 3vw, 36px);
          font-weight: 400;
          text-transform: uppercase;
          color: #f3f5f7;
        }

        .m4-creatives-heading em {
          color: #bcc6d1;
          font-style: italic;
        }

        .m4-back-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 16px;
          border-radius: 999px;
          border: 1px solid rgba(230, 232, 235, 0.22);
          background: rgba(230, 232, 235, 0.06);
          color: #f3f5f7;
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          cursor: pointer;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .m4-back-btn:hover {
          border-color: rgba(196, 206, 217, 0.72);
          background: rgba(196, 206, 217, 0.16);
        }

        .m4-creatives-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 22px;
        }

        .m4-creative-card {
          background: #1c2025;
          border: 1px solid rgba(230, 232, 235, 0.12);
          border-radius: 16px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          cursor: pointer;
          transition: transform 0.2s ease, border-color 0.2s ease;
        }

        .m4-creative-card:hover {
          transform: translateY(-2px);
          border-color: rgba(196, 206, 217, 0.42);
        }

        .m4-creative-card.is-expanded {
          grid-column: 1 / -1;
          border-color: rgba(196, 206, 217, 0.72);
        }

        .m4-creative-frame {
          background: #0e1013;
          padding: 14px;
          border-bottom: 1px solid rgba(230, 232, 235, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .m4-creative-img {
          width: 100%;
          height: auto;
          display: block;
          border-radius: 10px;
        }

        .m4-creative-img.is-expanded {
          max-height: 75svh;
          width: auto;
          max-width: 100%;
          object-fit: contain;
        }

        .m4-creative-fallback {
          padding: 28px;
          font-size: 12px;
          color: rgba(230, 232, 235, 0.7);
          text-align: center;
        }

        .m4-creative-body {
          padding: 16px 18px 20px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .m4-creative-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .m4-creative-num {
          font-size: 10px;
          letter-spacing: 0.2em;
          color: #bcc6d1;
          text-transform: uppercase;
        }

        .m4-creative-hint {
          font-size: 10px;
          letter-spacing: 0.14em;
          color: rgba(230, 232, 235, 0.56);
          text-transform: uppercase;
        }

        .m4-creative-title {
          margin: 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 18px;
          font-weight: 400;
          line-height: 1.3;
          color: #f3f5f7;
        }

        .m4-creative-subtitle {
          margin: 0;
          font-size: 13px;
          line-height: 1.5;
          color: rgba(230, 232, 235, 0.72);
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

          .m4-header-actions {
            flex-wrap: wrap;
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

          .m4-creatives-overlay {
            padding: 20px 14px 48px;
          }

          .m4-creatives-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .m4-back-btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}