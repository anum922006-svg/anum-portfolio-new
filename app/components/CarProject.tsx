"use client";

import { useState } from "react";
import { Play, Pause, ArrowUpRight, Film } from "lucide-react";

export interface CarVideoItem {
  id: "callouts" | "showcase" | "assembly";
  label: string;
  title: string;
  subtitle: string;
  src: string;
  poster?: string;
}

const VIDEOS: CarVideoItem[] = [
  {
    id: "callouts",
    label: "VIDEO 01",
    title: "Performance & Spec Callouts",
    subtitle: "Technical Highlights & Motion Annotations",
    src: "/videos/m4-callouts.mp4",
  },
  {
    id: "showcase",
    label: "VIDEO 02",
    title: "BMW M4 Studio Showcase",
    subtitle: "Brooklyn Grey Metallic Lighting & Form",
    src: "/videos/m4-showcase.mp4",
  },
  {
    id: "assembly",
    label: "VIDEO 03",
    title: "3D Assembly & Engineering",
    subtitle: "Exploded Structural & Component Sequence",
    src: "/videos/m4-assembly.mp4",
  },
];

interface CarProjectProps {
  onExplorePosts?: () => void;
}

export default function CarProject({ onExplorePosts }: CarProjectProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const activeVideo = VIDEOS[activeIndex] ?? VIDEOS[0];

  const handleSelectVideo = (index: number) => {
    setActiveIndex(index);
    setIsPlaying(true);
  };

  const handleStageClick = (e: React.MouseEvent<HTMLVideoElement>) => {
    const videoEl = e.currentTarget;
    if (videoEl.paused) {
      videoEl.play().catch(() => {});
      setIsPlaying(true);
    } else {
      videoEl.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section className="car-project-section" aria-label="BMW M4 CGI Showcase">
      <div className="car-project-inner">
        <div className="car-project-header">
          <span className="car-project-kicker">05 / AUTOMOTIVE CGI CAMPAIGN</span>
          <h3 className="car-project-title">
            BMW M4 <em>COMPETITION</em>
          </h3>
          <p className="car-project-desc">
            Select a sequence below to switch views, or click directly on the
            showcase screen to play or pause motion playback.
          </p>
        </div>

        {/* Main Video Stage */}
        <div className="car-video-stage">
          <video
            key={activeVideo.src}
            src={activeVideo.src}
            poster={activeVideo.poster}
            controls
            playsInline
            preload="metadata"
            onClick={handleStageClick}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="car-video-player"
          />
        </div>

        {/* 3 Video Selector Cards */}
        <div className="car-video-grid" role="tablist" aria-label="BMW M4 videos">
          {VIDEOS.map((video, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={video.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectVideo(index)}
                className={`car-video-card ${isSelected ? "is-active" : ""}`}
              >
                <div className="car-video-card-top">
                  <span className="car-video-num">{video.label}</span>
                  <span className="car-video-action">
                    {isSelected && isPlaying ? (
                      <>
                        <Pause size={11} strokeWidth={2.2} aria-hidden="true" />
                        <span>PLAYING</span>
                      </>
                    ) : (
                      <>
                        <Play size={11} strokeWidth={2.2} aria-hidden="true" />
                        <span>{isSelected ? "SELECTED" : "OPEN"}</span>
                      </>
                    )}
                  </span>
                </div>
                <strong className="car-video-name">{video.title}</strong>
                <span className="car-video-sub">{video.subtitle}</span>
              </button>
            );
          })}
        </div>

        {/* Campaign Posts Archive Button */}
        <div className="car-archive-row">
          <button
            type="button"
            onClick={onExplorePosts}
            className="car-archive-btn"
          >
            <Film size={15} strokeWidth={1.9} className="car-archive-icon" aria-hidden="true" />
            <span>EXPLORE THE CAMPAIGN POSTS</span>
            <ArrowUpRight size={15} strokeWidth={2} className="car-archive-arrow" aria-hidden="true" />
          </button>
        </div>
      </div>

      <style jsx>{`
        .car-project-section {
          position: relative;
          background: radial-gradient(
              circle at 70% 25%,
              rgba(158, 134, 81, 0.09),
              transparent 45%
            ),
            linear-gradient(180deg, #121714 0%, #0e1310 100%);
          color: #e5ded5;
          padding: 90px 7vw 105px;
          border-top: 1px solid rgba(229, 222, 213, 0.1);
        }

        .car-project-inner {
          max-width: 1120px;
          margin: 0 auto;
        }

        .car-project-header {
          margin-bottom: 32px;
        }

        .car-project-kicker {
          display: block;
          font-size: 10px;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: #9e8651;
          margin-bottom: 10px;
        }

        .car-project-title {
          margin: 0 0 10px;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(30px, 4vw, 48px);
          line-height: 1.02;
          letter-spacing: -0.02em;
          font-weight: 400;
          color: #f4efe6;
        }

        .car-project-title em {
          font-style: italic;
          color: #d6b36a;
        }

        .car-project-desc {
          margin: 0;
          max-width: 680px;
          font-size: 14.5px;
          line-height: 1.6;
          color: rgba(229, 222, 213, 0.72);
        }

        .car-video-stage {
          width: 100%;
          border-radius: 18px;
          overflow: hidden;
          border: 1px solid rgba(229, 222, 213, 0.14);
          background: #070908;
          aspect-ratio: 16 / 9;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
        }

        .car-video-player {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          cursor: pointer;
          background: #070908;
        }

        .car-video-grid {
          margin-top: 20px;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .car-video-card {
          text-align: left;
          padding: 18px 20px;
          border-radius: 14px;
          border: 1px solid rgba(229, 222, 213, 0.14);
          background: rgba(22, 30, 27, 0.72);
          color: #f4efe6;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 6px;
          transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;
        }

        .car-video-card:hover,
        .car-video-card:focus-visible {
          transform: translateY(-2px);
          border-color: rgba(214, 179, 106, 0.55);
        }

        .car-video-card.is-active {
          border-color: rgba(214, 179, 106, 0.85);
          background: rgba(214, 179, 106, 0.12);
        }

        .car-video-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 2px;
        }

        .car-video-num {
          font-size: 10px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #d6b36a;
          font-weight: 700;
        }

        .car-video-action {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 10px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(229, 222, 213, 0.78);
        }

        .car-video-name {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 16px;
          font-weight: 400;
          color: #f5efe6;
          line-height: 1.25;
        }

        .car-video-sub {
          font-size: 12px;
          color: rgba(229, 222, 213, 0.62);
          line-height: 1.4;
        }

        .car-archive-row {
          margin-top: 22px;
          display: flex;
          justify-content: flex-start;
        }

        .car-archive-btn {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 13px 22px;
          border-radius: 999px;
          border: 1px solid rgba(229, 222, 213, 0.22);
          background: rgba(22, 30, 27, 0.85);
          color: #f4efe6;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          cursor: pointer;
          transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;
        }

        .car-archive-btn:hover,
        .car-archive-btn:focus-visible {
          transform: translateY(-1px);
          border-color: rgba(214, 179, 106, 0.85);
          background: rgba(214, 179, 106, 0.14);
        }

        .car-archive-icon,
        .car-archive-arrow {
          color: #d6b36a;
          flex-shrink: 0;
        }

        @media (max-width: 820px) {
          .car-video-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}