"use client";

import { useRef, useState } from "react";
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
    subtitle: "Technical highlights and motion callouts",
    src: "/videos/m4-callouts.mp4",
  },
  {
    id: "showcase",
    label: "VIDEO 02",
    title: "BMW M4 Studio Showcase",
    subtitle: "Brooklyn Grey metallic studio presentation",
    src: "/videos/m4-showcase.mp4",
  },
  {
    id: "assembly",
    label: "VIDEO 03",
    title: "3D Assembly & Engineering",
    subtitle: "Exploded structural and component sequence",
    src: "/videos/m4-assembly.mp4",
  },
];

interface CarProjectProps {
  onExplorePosts?: () => void;
}

export default function CarProject({ onExplorePosts }: CarProjectProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [hasMediaError, setHasMediaError] = useState<boolean>(false);

  const activeVideo = VIDEOS[activeIndex] ?? VIDEOS[0];

  const handleSelectVideo = (index: number) => {
    setHasMediaError(false);
    setActiveIndex(index);
    setIsPlaying(true);
  };

  const handleTogglePlay = () => {
    const el = videoRef.current;
    if (!el || hasMediaError) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section className="car-project-block" aria-label="BMW M4 Competition">
      <div className="car-project-container">
        <div className="car-project-bar">
          <div className="car-project-meta">
            <span className="car-project-kicker">05 / AUTOMOTIVE CAMPAIGN</span>
            <h3>BMW M4 COMPETITION</h3>
            <p>
              Brooklyn Grey metallic studio showcase, performance callouts, and
              3D assembly sequence.
            </p>
          </div>

          <button
            type="button"
            className="car-touch-btn"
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

        <div className="car-screen-box" onClick={handleTogglePlay}>
          {!hasMediaError ? (
            <video
              ref={videoRef}
              key={activeVideo.src}
              src={activeVideo.src}
              poster={activeVideo.poster}
              controls
              playsInline
              preload="metadata"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onError={() => {
                setHasMediaError(true);
                setIsPlaying(false);
              }}
              className="car-screen-video"
            />
          ) : (
            <div className="car-screen-fallback">
              <span>{activeVideo.label}</span>
              <strong>{activeVideo.title}</strong>
              <small>{activeVideo.subtitle}</small>
            </div>
          )}
        </div>

        <div className="car-video-row" role="tablist" aria-label="BMW M4 videos">
          {VIDEOS.map((video, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={video.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectVideo(index)}
                className={`car-video-pill ${isSelected ? "active" : ""}`}
              >
                <div className="car-pill-top">
                  <span>{video.label}</span>
                  <small>{isSelected ? (isPlaying ? "PLAYING" : "SELECTED") : "OPEN"}</small>
                </div>
                <strong>{video.title}</strong>
                <p>{video.subtitle}</p>
              </button>
            );
          })}
        </div>

        <div className="car-archive-actions">
          <button
            type="button"
            onClick={onExplorePosts}
            className="car-archive-link"
          >
            <Film size={14} strokeWidth={1.9} className="car-archive-ic" aria-hidden="true" />
            <span>EXPLORE THE CAMPAIGN POSTS</span>
            <ArrowUpRight size={14} strokeWidth={2} className="car-archive-ic" aria-hidden="true" />
          </button>
        </div>
      </div>

      <style jsx>{`
        .car-project-block {
          background: linear-gradient(180deg, #141916 0%, #0f1411 100%);
          color: #e5ded5;
          padding: 72px 7vw;
          border-top: 1px solid rgba(229, 222, 213, 0.1);
        }

        .car-project-container {
          max-width: 960px;
          margin: 0 auto;
        }

        .car-project-bar {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-start;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 20px;
        }

        .car-project-kicker {
          display: block;
          font-size: 9.5px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #9e8651;
          margin-bottom: 6px;
        }

        .car-project-meta h3 {
          margin: 0 0 6px;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(24px, 3vw, 34px);
          font-weight: 400;
          letter-spacing: -0.02em;
          color: #f4efe6;
        }

        .car-project-meta p {
          margin: 0;
          max-width: 580px;
          font-size: 13.5px;
          line-height: 1.55;
          color: rgba(229, 222, 213, 0.72);
        }

        .car-touch-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 8px 14px;
          border-radius: 999px;
          border: 1px solid rgba(229, 222, 213, 0.2);
          background: rgba(22, 30, 27, 0.75);
          color: #e5ded5;
          font-size: 9.5px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          cursor: pointer;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .car-touch-btn:hover {
          border-color: rgba(214, 179, 106, 0.8);
          background: rgba(214, 179, 106, 0.14);
        }

        .car-screen-box {
          width: 100%;
          aspect-ratio: 16 / 9;
          border-radius: 14px;
          overflow: hidden;
          border: 1px solid rgba(229, 222, 213, 0.14);
          background: #080b09;
          cursor: pointer;
        }

        .car-screen-video {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
        }

        .car-screen-fallback {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 20px;
          text-align: center;
          background: radial-gradient(
              circle at 50% 45%,
              rgba(214, 179, 106, 0.1),
              transparent 55%
            ),
            #090c0a;
        }

        .car-screen-fallback span {
          font-size: 9.5px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #d6b36a;
        }

        .car-screen-fallback strong {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 19px;
          font-weight: 400;
          color: #f4efe6;
        }

        .car-screen-fallback small {
          font-size: 12px;
          color: rgba(229, 222, 213, 0.65);
        }

        .car-video-row {
          margin-top: 14px;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
        }

        .car-video-pill {
          text-align: left;
          padding: 13px 15px;
          border-radius: 11px;
          border: 1px solid rgba(229, 222, 213, 0.14);
          background: rgba(22, 30, 27, 0.68);
          color: #f4efe6;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 4px;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .car-video-pill.active {
          border-color: rgba(214, 179, 106, 0.85);
          background: rgba(214, 179, 106, 0.12);
        }

        .car-pill-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 9.5px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #d6b36a;
        }

        .car-pill-top small {
          color: rgba(229, 222, 213, 0.72);
          font-size: 9px;
        }

        .car-video-pill strong {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 14px;
          font-weight: 400;
          color: #f5efe6;
        }

        .car-video-pill p {
          margin: 0;
          font-size: 11.5px;
          color: rgba(229, 222, 213, 0.62);
        }

        .car-archive-actions {
          margin-top: 16px;
        }

        .car-archive-link {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 10px 18px;
          border-radius: 999px;
          border: 1px solid rgba(229, 222, 213, 0.2);
          background: rgba(22, 30, 27, 0.8);
          color: #f4efe6;
          font-size: 10px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          cursor: pointer;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .car-archive-link:hover {
          border-color: rgba(214, 179, 106, 0.85);
          background: rgba(214, 179, 106, 0.14);
        }

        .car-archive-ic {
          color: #d6b36a;
        }

        @media (max-width: 820px) {
          .car-video-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}