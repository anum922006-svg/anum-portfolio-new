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
    subtitle: "Technical highlights & motion callouts",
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
    subtitle: "Exploded structural & component sequence",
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
    <section className="m4-post-section" aria-label="BMW M4 Competition">
      <div className="m4-post-card">
        <div className="m4-post-header">
          <div className="m4-post-titles">
            <h3>BMW M4 COMPETITION</h3>
            <p>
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
                <span>PAUSE</span>
              </>
            ) : (
              <>
                <Play size={12} strokeWidth={2} aria-hidden="true" />
                <span>TOUCH SCREEN TO PLAY</span>
              </>
            )}
          </button>
        </div>

        <div className="m4-media-box" onClick={handleTogglePlay}>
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
              className="m4-video-el"
            />
          ) : (
            <div className="m4-media-fallback">
              <span>{activeVideo.label}</span>
              <strong>{activeVideo.title}</strong>
              <small>{activeVideo.subtitle}</small>
            </div>
          )}
        </div>

        <div className="m4-switcher-row" role="tablist" aria-label="BMW M4 videos">
          {VIDEOS.map((video, index) => {
            const active = index === activeIndex;
            return (
              <button
                key={video.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectVideo(index)}
                className={`m4-switcher-btn ${active ? "is-active" : ""}`}
              >
                <span className="m4-switcher-num">{video.label}</span>
                <strong className="m4-switcher-title">{video.title}</strong>
              </button>
            );
          })}
        </div>

        <div className="m4-archive-bar">
          <button
            type="button"
            onClick={onExplorePosts}
            className="m4-archive-btn"
          >
            <Film size={14} strokeWidth={1.9} className="m4-archive-ic" aria-hidden="true" />
            <span>EXPLORE THE CAMPAIGN POSTS</span>
            <ArrowUpRight size={14} strokeWidth={2} className="m4-archive-ic" aria-hidden="true" />
          </button>
        </div>
      </div>

      <style jsx>{`
        .m4-post-section {
          padding: 40px 24px 72px;
          background: transparent;
          color: #e5ded5;
        }

        .m4-post-card {
          max-width: 780px;
          margin: 0 auto;
        }

        .m4-post-header {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          margin-bottom: 18px;
        }

        .m4-post-titles h3 {
          margin: 0 0 4px;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(22px, 2.6vw, 30px);
          font-weight: 400;
          letter-spacing: 0.02em;
          text-transform: uppercase;
          color: #f4efe6;
        }

        .m4-post-titles p {
          margin: 0;
          font-size: 13px;
          line-height: 1.5;
          color: rgba(229, 222, 213, 0.72);
        }

        .m4-touch-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 8px 14px;
          border-radius: 999px;
          border: 1px solid rgba(229, 222, 213, 0.22);
          background: rgba(22, 30, 27, 0.75);
          color: #e5ded5;
          font-size: 9.5px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          cursor: pointer;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .m4-touch-btn:hover {
          border-color: rgba(214, 179, 106, 0.8);
          background: rgba(214, 179, 106, 0.14);
        }

        .m4-media-box {
          width: 100%;
          aspect-ratio: 16 / 9;
          border-radius: 14px;
          overflow: hidden;
          border: 1px solid rgba(229, 222, 213, 0.14);
          background: #141916;
          cursor: pointer;
        }

        .m4-video-el {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
        }

        .m4-media-fallback {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 20px;
          text-align: center;
          background: #141916;
        }

        .m4-media-fallback span {
          font-size: 9.5px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #d6b36a;
        }

        .m4-media-fallback strong {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 18px;
          font-weight: 400;
          color: #f4efe6;
        }

        .m4-media-fallback small {
          font-size: 12px;
          color: rgba(229, 222, 213, 0.65);
        }

        .m4-switcher-row {
          margin-top: 12px;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 10px;
        }

        .m4-switcher-btn {
          text-align: left;
          padding: 10px 12px;
          border-radius: 10px;
          border: 1px solid rgba(229, 222, 213, 0.14);
          background: rgba(22, 30, 27, 0.68);
          color: #f4efe6;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 3px;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .m4-switcher-btn.is-active {
          border-color: rgba(214, 179, 106, 0.85);
          background: rgba(214, 179, 106, 0.12);
        }

        .m4-switcher-num {
          font-size: 9px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #d6b36a;
        }

        .m4-switcher-title {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 13px;
          font-weight: 400;
          color: #f5efe6;
        }

        .m4-archive-bar {
          margin-top: 16px;
        }

        .m4-archive-btn {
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

        .m4-archive-btn:hover {
          border-color: rgba(214, 179, 106, 0.85);
          background: rgba(214, 179, 106, 0.14);
        }

        .m4-archive-ic {
          color: #d6b36a;
        }

        @media (max-width: 720px) {
          .m4-switcher-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}