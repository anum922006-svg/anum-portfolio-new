"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  LayoutGrid,
  RotateCcw,
  ArrowLeft,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Play,
} from "lucide-react";

type Stage = "idle" | "playing" | "ended" | "posts_view";

type VideoItem = {
  id: string;
  label: string;
  title: string;
  src: string;
};

type PostItem = {
  id: string;
  indexLabel: string;
  title: string;
  caption: string;
  offering: string;
  src: string;
};

const CAR_VIDEOS: VideoItem[] = [
  {
    id: "bmw-video-1",
    label: "VIDEO 01",
    title: "BMW M4 Studio Showcase",
    src: encodeURI("/projects/Car campaign/car videos/BMW M4 Studio Showcase.mp4"),
  },
  {
    id: "bmw-video-2",
    label: "VIDEO 02",
    title: "Performance & Spec Callouts",
    src: encodeURI(
      "/projects/Car campaign/car videos/bmw showcase with callouts.mp4"
    ),
  },
  {
    id: "bmw-video-3",
    label: "VIDEO 03",
    title: "3D Assembly & Engineering",
    src: encodeURI(
      "/projects/Car campaign/car videos/Car assembly 3d visual.mp4"
    ),
  },
];

const CAR_POSTS: PostItem[] = [
  {
    id: "car-post-1",
    indexLabel: "POST 01",
    title: "Showroom Presence & Precision Framing",
    caption: "Hero automotive campaign visual framing the 2025 M4 Competition.",
    offering:
      "Designed for automotive brands and dealerships that want launch visuals to command instant authority, clean composition, and high-converting buyer attention.",
    src: encodeURI("/projects/Car campaign/car images/image 1.jpeg"),
  },
  {
    id: "car-post-2",
    indexLabel: "POST 02",
    title: "Performance Callouts & Spec Storytelling",
    caption: "3.0L TwinPower Turbo inline-six, 523 HP, and 479 lb-ft callout visual.",
    offering:
      "Turns technical engineering specs into sharp, persuasive visual highlights so audiences grasp performance value at a glance and engage with confidence.",
    src: encodeURI("/projects/Car campaign/car images/image 2.jpeg"),
  },
];

export default function CarProject() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const stageRef = useRef<Stage>("idle");

  const [stage, setStage] = useState<Stage>("idle");
  const [activeVideoIndex, setActiveVideoIndex] = useState<number>(0);
  const [videoError, setVideoError] = useState<Record<string, boolean>>({});
  const [videoRatio, setVideoRatio] = useState<number>(16 / 9);
  const [shouldPreload, setShouldPreload] = useState(false);
  const [activePostIndex, setActivePostIndex] = useState<number | null>(null);
  const [missingImages, setMissingImages] = useState<Record<string, boolean>>({});

  const currentVideo = CAR_VIDEOS[activeVideoIndex] ?? CAR_VIDEOS[0];

  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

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

    const handleMetadata = () => {
      if (video.videoWidth > 0 && video.videoHeight > 0) {
        setVideoRatio(video.videoWidth / video.videoHeight);
      }
    };

    const handleLoadedData = () => {
      setVideoError((prev) => ({ ...prev, [currentVideo.id]: false }));
      handleMetadata();
    };

    const handleError = () => {
      setVideoError((prev) => ({ ...prev, [currentVideo.id]: true }));
    };

    const handleEnded = () => {
      if (stageRef.current === "posts_view") return;
      video.pause();
      setStage("ended");
    };

    video.addEventListener("loadedmetadata", handleMetadata);
    video.addEventListener("loadeddata", handleLoadedData);
    video.addEventListener("error", handleError);
    video.addEventListener("ended", handleEnded);

    video.load();

    if (video.readyState >= 1) {
      handleMetadata();
    }

    return () => {
      video.removeEventListener("loadedmetadata", handleMetadata);
      video.removeEventListener("loadeddata", handleLoadedData);
      video.removeEventListener("error", handleError);
      video.removeEventListener("ended", handleEnded);
    };
  }, [currentVideo.id, currentVideo.src]);

  const playSelectedVideo = (videoEl: HTMLVideoElement | null) => {
    if (!videoEl) return;
    setVideoError((prev) => ({ ...prev, [currentVideo.id]: false }));
    setStage("playing");
    videoEl.muted = true;
    try {
      videoEl.currentTime = 0;
    } catch {
      // Ignore if metadata not yet seekable
    }
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        setStage("idle");
      });
    }
  };

  const handleStageTap = () => {
    if (stageRef.current === "posts_view") return;
    const video = videoRef.current;
    if (!video) return;

    if (stageRef.current === "playing") {
      video.pause();
      setStage("idle");
    } else {
      playSelectedVideo(video);
    }
  };

  const handleSelectVideoBox = (
    e: React.MouseEvent<HTMLButtonElement>,
    index: number
  ) => {
    e.stopPropagation();
    const targetVideo = CAR_VIDEOS[index];
    if (!targetVideo) return;

    setVideoError((prev) => ({ ...prev, [targetVideo.id]: false }));

    if (index === activeVideoIndex) {
      playSelectedVideo(videoRef.current);
      return;
    }

    setActiveVideoIndex(index);
    setStage("playing");

    setTimeout(() => {
      const video = videoRef.current;
      if (!video) return;
      video.src = targetVideo.src;
      video.muted = true;
      video.load();
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          setStage("idle");
        });
      }
    }, 0);
  };

  const handleReplay = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    setVideoError((prev) => ({ ...prev, [currentVideo.id]: false }));
    setActivePostIndex(null);
    playSelectedVideo(video);
  };

  const handleOpenPosts = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const video = videoRef.current;
    if (video && !video.paused) {
      video.pause();
    }
    setStage("posts_view");
  };

  const handleBackToScene = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setActivePostIndex(null);
    const video = videoRef.current;
    if (video && video.ended) {
      setStage("ended");
    } else {
      setStage("idle");
    }
  };

  const handlePrevPost = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (activePostIndex === null) return;
    setActivePostIndex((activePostIndex - 1 + CAR_POSTS.length) % CAR_POSTS.length);
  };

  const handleNextPost = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (activePostIndex === null) return;
    setActivePostIndex((activePostIndex + 1) % CAR_POSTS.length);
  };

  const isPostsVisible = stage === "posts_view";
  const showStartInfo = stage === "idle";
  const showReplay = stage === "ended";

  const frameDynamicStyle = {
    "--video-ratio": `${videoRatio}`,
  } as React.CSSProperties;

  return (
    <section
      ref={sectionRef}
      id="bmw-m4-project"
      className="showcase-section"
      style={frameDynamicStyle}
      onClick={handleStageTap}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="showcase-container">
        {showStartInfo && (
          <div className="showcase-header">
            <div className="showcase-meta">
              <span className="showcase-index">05 / BMW M4 COMPETITION</span>
              <h2 className="showcase-title">
                BMW M4 <em>COMPETITION.</em>
              </h2>
              <p className="showcase-desc">
                Automotive CGI showcase, performance callout visuals, and campaign post series.
              </p>
            </div>
            <span className="showcase-status">TOUCH SCREEN TO PLAY</span>
          </div>
        )}

        <div className="showcase-stage">
          <video
            key={currentVideo.id}
            ref={videoRef}
            src={currentVideo.src}
            className={`showcase-video ${isPostsVisible ? "is-faded" : ""}`}
            muted
            playsInline
            preload={shouldPreload ? "auto" : "metadata"}
            controlsList="nodownload nofullscreen noremoteplayback"
            disablePictureInPicture
            onPlay={() => setStage("playing")}
            onPause={() => {
              if (stageRef.current === "playing" && videoRef.current && !videoRef.current.ended) {
                setStage("idle");
              }
            }}
          />

          {videoError[currentVideo.id] && !isPostsVisible && (
            <div className="video-missing-note">
              Video not found at <code>{currentVideo.src}</code>. Check{" "}
              <code>public/projects/Car campaign/car videos/</code>.
            </div>
          )}
        </div>

        <div className="video-boxes-grid" onClick={(e) => e.stopPropagation()}>
          {CAR_VIDEOS.map((item, idx) => {
            const isSelected = idx === activeVideoIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={(e) => handleSelectVideoBox(e, idx)}
                className={`video-box-card ${isSelected ? "is-active" : ""}`}
                aria-pressed={isSelected}
              >
                <div className="video-box-top">
                  <span className="video-box-tag">{item.label}</span>
                  <span className="video-box-play">
                    <Play size={12} fill="currentColor" aria-hidden="true" />
                    <span>{isSelected && stage === "playing" ? "PLAYING" : "OPEN"}</span>
                  </span>
                </div>
                <span className="video-box-title">{item.title}</span>
              </button>
            );
          })}
        </div>

        <div className="showcase-footer" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="showcase-posts-btn"
            onClick={handleOpenPosts}
          >
            <span className="showcase-icon-badge">
              <LayoutGrid size={15} strokeWidth={1.9} />
            </span>
            <span className="showcase-posts-label">EXPLORE THE CAMPAIGN POSTS</span>
            <ArrowUpRight size={14} strokeWidth={1.9} className="showcase-posts-arrow" />
          </button>

          {showReplay && (
            <div className="showcase-ended-group">
              <span className="showcase-ended-note">Sequence complete</span>
              <button
                type="button"
                className="showcase-replay-btn"
                onClick={handleReplay}
              >
                <RotateCcw size={13} strokeWidth={1.8} />
                <span>REPLAY SEQUENCE</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {isPostsVisible && (
        <div
          className="posts-modal-backdrop"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="posts-sheet">
            <div className="posts-sheet-top">
              <div className="posts-sheet-titles">
                <span className="posts-sheet-kicker">05 / BMW M4 ARCHIVE</span>
                <h3 className="posts-sheet-heading">
                  CAMPAIGN &amp; AUTOMOTIVE <em>POSTS</em>
                </h3>
              </div>
              <button
                type="button"
                className="posts-sheet-back"
                onClick={handleBackToScene}
              >
                <ArrowLeft size={14} />
                <span>BACK TO VIDEO</span>
              </button>
            </div>

            <div className="posts-cards-list">
              {CAR_POSTS.map((post, idx) => (
                <article
                  key={post.id}
                  className="editorial-post-card"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActivePostIndex(idx);
                  }}
                >
                  <div className="editorial-post-frame">
                    {missingImages[post.id] ? (
                      <div className="post-fallback">
                        Image not found at <code>{post.src}</code>
                      </div>
                    ) : (
                      <img
                        src={post.src}
                        alt={post.title}
                        className="editorial-post-img"
                        onError={() =>
                          setMissingImages((prev) => ({ ...prev, [post.id]: true }))
                        }
                      />
                    )}
                  </div>
                  <div className="editorial-post-body">
                    <div className="editorial-post-top">
                      <span className="editorial-post-num">{post.indexLabel}</span>
                      <span className="editorial-post-hint">TAP TO EXPAND</span>
                    </div>
                    <h4 className="editorial-post-title">{post.title}</h4>
                    <p className="editorial-post-caption">{post.caption}</p>
                    <p className="editorial-post-offering">{post.offering}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {activePostIndex !== null && (
            <div
              className="post-lightbox"
              onClick={(e) => {
                e.stopPropagation();
                setActivePostIndex(null);
              }}
              role="dialog"
              aria-modal="true"
            >
              <button
                type="button"
                className="lightbox-close"
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePostIndex(null);
                }}
                aria-label="Close preview"
              >
                <X size={20} />
              </button>

              <button
                type="button"
                className="lightbox-nav prev"
                onClick={handlePrevPost}
                aria-label="Previous post"
              >
                <ChevronLeft size={24} />
              </button>

              <div
                className="lightbox-content"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={CAR_POSTS[activePostIndex].src}
                  alt={CAR_POSTS[activePostIndex].title}
                  className="lightbox-img"
                />
                <div className="lightbox-caption">
                  <span>{CAR_POSTS[activePostIndex].indexLabel}</span>
                  <p>{CAR_POSTS[activePostIndex].title}</p>
                  <small>{CAR_POSTS[activePostIndex].offering}</small>
                </div>
              </div>

              <button
                type="button"
                className="lightbox-nav next"
                onClick={handleNextPost}
                aria-label="Next post"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          )}
        </div>
      )}

      <style jsx>{`
        .showcase-section {
          position: relative;
          width: 100%;
          min-height: 100svh;
          padding: 48px 4vw;
          background: radial-gradient(
              circle at 76% 28%,
              rgba(197, 164, 103, 0.16),
              transparent 44%
            ),
            linear-gradient(155deg, #121619 0%, #192024 54%, #0e1214 100%);
          color: #f2ece2;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          touch-action: manipulation;
        }

        .showcase-container {
          position: relative;
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .showcase-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }

        .showcase-meta {
          display: flex;
          flex-direction: column;
          gap: 5px;
          max-width: 680px;
        }

        .showcase-index {
          font-size: 11px;
          letter-spacing: 0.22em;
          color: #c5a467;
          text-transform: uppercase;
        }

        .showcase-title {
          margin: 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(26px, 3vw, 40px);
          line-height: 1.08;
          font-weight: 400;
          color: #f2ece2;
        }

        .showcase-title em {
          color: #d6b36a;
          font-style: italic;
        }

        .showcase-desc {
          margin: 0;
          font-size: 13.5px;
          line-height: 1.55;
          color: rgba(242, 236, 226, 0.82);
        }

        .showcase-status {
          font-size: 10px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #efe7da;
          background: rgba(197, 164, 103, 0.08);
          padding: 8px 14px;
          border: 1px solid rgba(197, 164, 103, 0.24);
          border-radius: 999px;
          white-space: nowrap;
        }

        .showcase-stage {
          position: relative;
          width: 100%;
          max-width: min(100%, calc(74svh * var(--video-ratio, 1.7778)));
          aspect-ratio: var(--video-ratio, 16 / 9);
          margin: 0 auto;
          background: #0b0e10;
          border-radius: 14px;
          border: 1px solid rgba(197, 164, 103, 0.22);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
          overflow: hidden;
          cursor: pointer;
          z-index: 1;
        }

        .showcase-video {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: center;
          transform: translateZ(0);
          backface-visibility: hidden;
          transition: opacity 0.35s ease;
        }

        .showcase-video.is-faded {
          opacity: 0.2;
        }

        .video-missing-note {
          position: absolute;
          inset: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 16px;
          background: rgba(11, 14, 16, 0.9);
          color: #f2ece2;
          font-size: 13px;
          border-radius: 10px;
        }

        .video-boxes-grid {
          position: relative;
          z-index: 25;
          width: 100%;
          max-width: min(100%, calc(74svh * var(--video-ratio, 1.7778)));
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
        }

        .video-box-card {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 6px;
          padding: 12px 14px;
          border-radius: 12px;
          border: 1px solid rgba(242, 236, 226, 0.14);
          background: rgba(24, 30, 34, 0.88);
          color: #f2ece2;
          text-align: left;
          cursor: pointer;
          touch-action: manipulation;
          transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
        }

        .video-box-card:hover {
          transform: translateY(-1px);
          border-color: rgba(197, 164, 103, 0.55);
        }

        .video-box-card.is-active {
          border-color: rgba(197, 164, 103, 0.85);
          background: rgba(197, 164, 103, 0.16);
        }

        .video-box-top {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .video-box-tag {
          font-size: 10px;
          letter-spacing: 0.2em;
          color: #c5a467;
          font-weight: 600;
        }

        .video-box-play {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 9.5px;
          letter-spacing: 0.14em;
          color: #f5efe6;
        }

        .video-box-title {
          font-size: 12px;
          line-height: 1.35;
          color: rgba(242, 236, 226, 0.9);
        }

        .showcase-footer {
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

        .showcase-posts-btn {
          position: relative;
          z-index: 31;
          display: inline-flex;
          align-items: center;
          gap: 11px;
          padding: 7px 16px 7px 8px;
          border-radius: 999px;
          border: 1px solid rgba(197, 164, 103, 0.48);
          background: rgba(197, 164, 103, 0.14);
          color: #f5efe6;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.14em;
          cursor: pointer;
          touch-action: manipulation;
          transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
        }

        .showcase-posts-btn:hover {
          transform: translateY(-1px);
          border-color: rgba(197, 164, 103, 0.85);
          background: rgba(197, 164, 103, 0.22);
        }

        .showcase-posts-btn:active {
          transform: scale(0.98);
        }

        .showcase-icon-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: #c5a467;
          color: #121619;
          flex-shrink: 0;
        }

        .showcase-posts-label {
          line-height: 1.2;
        }

        .showcase-posts-arrow {
          color: #c5a467;
          flex-shrink: 0;
        }

        .showcase-ended-group {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .showcase-ended-note {
          font-size: 12px;
          color: rgba(242, 236, 226, 0.8);
        }

        .showcase-replay-btn {
          position: relative;
          z-index: 31;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 15px;
          border-radius: 999px;
          border: 1px solid rgba(197, 164, 103, 0.28);
          background: transparent;
          color: #f2ece2;
          font-size: 11px;
          letter-spacing: 0.14em;
          cursor: pointer;
          touch-action: manipulation;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .showcase-replay-btn:hover {
          border-color: rgba(197, 164, 103, 0.55);
          background: rgba(197, 164, 103, 0.1);
        }

        .posts-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 80;
          overflow-y: auto;
          background: rgba(11, 14, 16, 0.96);
          padding: 28px 20px 56px;
        }

        .posts-sheet {
          max-width: 1080px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .posts-sheet-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding-bottom: 16px;
          border-bottom: 1px solid rgba(242, 236, 226, 0.12);
          flex-wrap: wrap;
        }

        .posts-sheet-titles {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .posts-sheet-kicker {
          font-size: 10px;
          letter-spacing: 0.22em;
          color: #c5a467;
          text-transform: uppercase;
        }

        .posts-sheet-heading {
          margin: 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(24px, 3vw, 36px);
          font-weight: 400;
          color: #f2ece2;
        }

        .posts-sheet-heading em {
          color: #d6b36a;
          font-style: italic;
        }

        .posts-sheet-back {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 15px;
          border-radius: 999px;
          border: 1px solid rgba(242, 236, 226, 0.22);
          background: rgba(242, 236, 226, 0.06);
          color: #f2ece2;
          font-size: 11px;
          letter-spacing: 0.14em;
          cursor: pointer;
        }

        .posts-cards-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
        }

        .editorial-post-card {
          background: #181e22;
          border: 1px solid rgba(242, 236, 226, 0.12);
          border-radius: 16px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          cursor: pointer;
          transition: transform 0.2s ease, border-color 0.2s ease;
        }

        .editorial-post-card:hover {
          transform: translateY(-2px);
          border-color: rgba(197, 164, 103, 0.42);
        }

        .editorial-post-frame {
          background: #0e1215;
          padding: 12px;
          border-bottom: 1px solid rgba(242, 236, 226, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .editorial-post-img {
          width: 100%;
          height: auto;
          display: block;
          border-radius: 10px;
        }

        .post-fallback {
          padding: 24px;
          font-size: 12px;
          color: rgba(242, 236, 226, 0.7);
          text-align: center;
        }

        .editorial-post-body {
          padding: 16px 18px 20px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .editorial-post-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .editorial-post-num {
          font-size: 10px;
          letter-spacing: 0.2em;
          color: #c5a467;
        }

        .editorial-post-hint {
          font-size: 10px;
          letter-spacing: 0.14em;
          color: rgba(242, 236, 226, 0.56);
        }

        .editorial-post-title {
          margin: 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 18px;
          font-weight: 400;
          line-height: 1.3;
          color: #f2ece2;
        }

        .editorial-post-caption {
          margin: 0;
          font-size: 13px;
          line-height: 1.55;
          color: rgba(242, 236, 226, 0.78);
        }

        .editorial-post-offering {
          margin: 2px 0 0;
          padding-top: 8px;
          border-top: 1px solid rgba(242, 236, 226, 0.08);
          font-size: 12.5px;
          line-height: 1.55;
          color: #d6b36a;
        }

        .post-lightbox {
          position: fixed;
          inset: 0;
          z-index: 100;
          background: rgba(8, 10, 12, 0.94);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }

        .lightbox-close {
          position: fixed;
          top: 20px;
          right: 20px;
          z-index: 105;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid rgba(242, 236, 226, 0.25);
          background: rgba(24, 30, 34, 0.85);
          color: #f2ece2;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .lightbox-nav {
          position: fixed;
          top: 50%;
          transform: translateY(-50%);
          z-index: 105;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 1px solid rgba(242, 236, 226, 0.25);
          background: rgba(24, 30, 34, 0.85);
          color: #f2ece2;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .lightbox-nav.prev {
          left: 18px;
        }

        .lightbox-nav.next {
          right: 18px;
        }

        .lightbox-content {
          max-width: min(860px, 88vw);
          max-height: 86svh;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
        }

        .lightbox-img {
          max-width: 100%;
          max-height: calc(86svh - 74px);
          width: auto;
          height: auto;
          object-fit: contain;
          border-radius: 12px;
        }

        .lightbox-caption {
          text-align: center;
          max-width: 680px;
        }

        .lightbox-caption span {
          font-size: 10px;
          letter-spacing: 0.2em;
          color: #c5a467;
        }

        .lightbox-caption p {
          margin: 4px 0 0;
          font-size: 14px;
          color: #f2ece2;
        }

        .lightbox-caption small {
          display: block;
          margin-top: 6px;
          font-size: 12px;
          line-height: 1.5;
          color: rgba(242, 236, 226, 0.78);
        }

        @media (max-width: 800px) {
          .showcase-section {
            min-height: auto;
            display: block;
            padding: 64px 16px;
            border-top: 1px solid rgba(197, 164, 103, 0.14);
            overflow: visible;
          }

          .showcase-container {
            max-width: 100%;
            gap: 16px;
          }

          .showcase-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }

          .showcase-title {
            font-size: 28px;
            line-height: 1.05;
          }

          .showcase-desc {
            font-size: 13px;
          }

          .showcase-stage {
            max-width: 100%;
            width: 100%;
            height: auto;
            aspect-ratio: var(--video-ratio, 16 / 9);
            border-radius: 10px;
          }

          .video-boxes-grid {
            max-width: 100%;
            grid-template-columns: 1fr;
            gap: 8px;
          }

          .showcase-footer {
            max-width: 100%;
            flex-direction: column;
            align-items: stretch;
            gap: 12px;
          }

          .showcase-posts-btn {
            width: 100%;
            justify-content: space-between;
            padding: 8px 14px 8px 8px;
          }

          .showcase-ended-group {
            flex-direction: column;
            align-items: stretch;
            gap: 8px;
          }

          .showcase-replay-btn {
            width: 100%;
            justify-content: center;
          }

          .posts-modal-backdrop {
            padding: 20px 14px 48px;
          }

          .posts-cards-list {
            grid-template-columns: 1fr;
            gap: 18px;
          }
        }
      `}</style>
    </section>
  );
}