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
    <section className="m4-section" aria-label="BMW M4 Competition">
      <div className="m4-card">
        <div className="m4-top">
          <div className="m4-heading">
            <span className="m4-kicker">05 / AUTOMOTIVE CAMPAIGN</span>
            <h3>
              BMW M4 <em>COMPETITION</em>
            </h3>
            <p>
              Brooklyn Grey metallic studio showcase, performance callouts, and
              3D assembly sequence.
            </p>
          </div>

          <button
            type="button"
            className="m4-play-btn"
            onClick={handleTogglePlay}
          >
            {isPlaying ? (
              <>
                <Pause size={11} strokeWidth={2} aria-hidden="true" />
                <span>PAUSE</span>
              </>
            ) : (
              <>
                <Play size={11} strokeWidth={2} aria-hidden="true" />
                <span>TOUCH SCREEN TO PLAY</span>
              </>
            )}
          </button>
        </div>

        <div className="m4-frame" onClick={handleTogglePlay}>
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
              className="m4-video"
            />
          ) : (
            <div className="m4-placeholder">
              <span>{activeVideo.label}</span>
              <strong>{activeVideo.title}</strong>
              <small>{activeVideo.subtitle}</small>
            </div>
          )}
        </div>

        <div className="m4-tabs" role="tablist" aria-label="BMW M4 videos">
          {VIDEOS.map((video, index) => {
            const active = index === activeIndex;
            return (
              <button
                key={video.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectVideo(index)}
                className={`m4-tab ${active ? "is-active" : ""}`}
              >
                <span className="m4-tab-label">{video.label}</span>
                <strong className="m4-tab-name">{video.title}</strong>
              </button>
            );
          })}
        </div>

        <div className="m4-bottom">
          <button
            type="button"
            onClick={onExplorePosts}
            className="m4-archive-btn"
          >
            <Film size={13} strokeWidth={1.9} className="m4-icon" aria-hidden="true" />
            <span>EXPLORE THE CAMPAIGN POSTS</span>
            <ArrowUpRight size={13} strokeWidth={2} className="m4-icon" aria-hidden="true" />
          </button>
        </div>
      </div>

      <style jsx>{`
        .m4-section {
          padding: 64px 24px;
          background: radial-gradient(
              circle at 70% 25%,
              rgba(195, 205, 216, 0.08),
              transparent 50%
            ),
            linear-gradient(155deg, #16181c 0%, #202429 52%, #121417 100%);
          color: #e6e8eb;
          border-top: 1px solid rgba(230, 232, 235, 0.1);
        }

        .m4-card {
          max-width: 680px;
          margin: 0 auto;
        }

        .m4-top {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 14px;
          margin-bottom: 16px;
        }

        .m4-kicker {
          display: block;
          font-size: 9.5px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #a9b3be;
          margin-bottom: 6px;
        }

        .m4-heading h3 {
          margin: 0 0 5px;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(22px, 2.5vw, 30px);
          font-weight: 400;
          letter-spacing: -0.01em;
          text-transform: uppercase;
          color: #f3f5f7;
        }

        .m4-heading h3 em {
          font-style: italic;
          color: #bcc6d1;
        }

        .m4-heading p {
          margin: 0;
          max-width: 480px;
          font-size: 12.5px;
          line-height: 1.5;
          color: rgba(230, 232, 235, 0.72);
        }

        .m4-play-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 8px 14px;
          border-radius: 999px;
          border: 1px solid rgba(230, 232, 235, 0.2);
          background: rgba(34, 38, 43, 0.72);
          color: #e6e8eb;
          font-size: 9.5px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          cursor: pointer;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .m4-play-btn:hover {
          border-color: rgba(196, 206, 217, 0.7);
          background: rgba(196, 206, 217, 0.14);
        }

        .m4-frame {
          width: 100%;
          aspect-ratio: 16 / 9;
          border-radius: 14px;
          overflow: hidden;
          border: 1px solid rgba(230, 232, 235, 0.14);
          background: #101215;
          cursor: pointer;
        }

        .m4-video {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
        }

        .m4-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 5px;
          padding: 16px;
          text-align: center;
          background: radial-gradient(
              circle at 50% 45%,
              rgba(196, 206, 217, 0.1),
              transparent 55%
            ),
            #101215;
        }

        .m4-placeholder span {
          font-size: 9px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #b8c2cd;
        }

        .m4-placeholder strong {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 16px;
          font-weight: 400;
          color: #f3f5f7;
        }

        .m4-placeholder small {
          font-size: 11.5px;
          color: rgba(230, 232, 235, 0.65);
        }

        .m4-tabs {
          margin-top: 10px;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 8px;
        }

        .m4-tab {
          text-align: left;
          padding: 10px 12px;
          border-radius: 10px;
          border: 1px solid rgba(230, 232, 235, 0.14);
          background: rgba(34, 38, 43, 0.68);
          color: #f3f5f7;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 2px;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .m4-tab.is-active {
          border-color: rgba(196, 206, 217, 0.78);
          background: rgba(196, 206, 217, 0.14);
        }

        .m4-tab-label {
          font-size: 8.5px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #b8c2cd;
        }

        .m4-tab-name {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 12.5px;
          font-weight: 400;
          color: #f3f5f7;
        }

        .m4-bottom {
          margin-top: 14px;
        }

        .m4-archive-btn {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 10px 17px;
          border-radius: 999px;
          border: 1px solid rgba(230, 232, 235, 0.2);
          background: rgba(34, 38, 43, 0.8);
          color: #f3f5f7;
          font-size: 10px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          cursor: pointer;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .m4-archive-btn:hover {
          border-color: rgba(196, 206, 217, 0.75);
          background: rgba(196, 206, 217, 0.15);
        }

        .m4-icon {
          color: #c4ced9;
        }

        @media (max-width: 640px) {
          .m4-tabs {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}