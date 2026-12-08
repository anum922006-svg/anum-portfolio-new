"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, ArrowUpRight, ArrowDownRight } from "lucide-react";
import ElevateProject from "./components/ElevateProject";
import SignatureCoffeeProject from "./components/SignatureCoffeeProject";
import BrewCoProject from "./components/BrewCoProject";
import LumineStudioProject from "./components/LumineStudioProject";
import CarProject from "./components/CarProject";

gsap.registerPlugin(ScrollTrigger);

const HERO_SERVICES = [
  "Social Media Campaigns",
  "3D Product Visuals",
  "Automotive Campaigns",
  "Promotional Videos",
  "Interactive Digital Presentations",
];

/* =========================================================
   3D PARTICLE FIELD
   ========================================================= */

function ParticleField({ isMobile }: { isMobile: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 2600;
    const array = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const radius = 2.4 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      array[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      array[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      array[i * 3 + 2] = radius * Math.cos(phi);
    }

    return array;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;

    const time = state.clock.elapsedTime;
    const baseY = time * 0.055;
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;

    const targetY = baseY + pointerX * 0.22;
    const targetX = Math.sin(time * 0.18) * 0.08 + pointerY * 0.16;

    pointsRef.current.rotation.y = THREE.MathUtils.lerp(
      pointsRef.current.rotation.y,
      targetY,
      0.045
    );
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      targetX,
      0.045
    );

    const targetZ = pointerX * 0.035;
    pointsRef.current.rotation.z = THREE.MathUtils.lerp(
      pointsRef.current.rotation.z,
      targetZ,
      0.035
    );
  });

  return (
    <points
      ref={pointsRef}
      position={isMobile ? [0.1, -1.8, -1.2] : [1.2, 0.1, -1]}
      scale={isMobile ? 0.65 : 1}
    >
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>

      <pointsMaterial
        color="#D6B36A"
        size={0.026}
        transparent
        opacity={0.78}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

/* =========================================================
   3D FLOATING GEOMETRY
   ========================================================= */

function FloatingGeometry({ isMobile }: { isMobile: boolean }) {
  const group = useRef<THREE.Group>(null);
  const baseYPos = isMobile ? -2.35 : 0;
  const baseXPos = isMobile ? 0.15 : 2.1;

  useFrame((state) => {
    if (!group.current) return;

    const time = state.clock.elapsedTime;
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;

    const targetRotationY = time * 0.18 + pointerX * 0.18;
    const targetRotationX = Math.sin(time * 0.35) * 0.12 + pointerY * 0.12;

    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      targetRotationY,
      0.035
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      targetRotationX,
      0.035
    );

    const targetY = baseYPos + Math.sin(time * 0.45) * 0.1 + pointerY * 0.06;
    group.current.position.y = THREE.MathUtils.lerp(
      group.current.position.y,
      targetY,
      0.04
    );

    const targetZ = -0.5 + pointerX * 0.08;
    group.current.position.z = THREE.MathUtils.lerp(
      group.current.position.z,
      targetZ,
      0.035
    );
  });

  return (
    <group
      ref={group}
      position={[baseXPos, baseYPos, -0.5]}
      scale={isMobile ? 0.62 : 1}
    >
      <mesh>
        <icosahedronGeometry args={[1.25, 2]} />

        <meshBasicMaterial
          color="#D6B36A"
          wireframe
          transparent
          opacity={0.22}
        />
      </mesh>

      <mesh scale={0.72}>
        <icosahedronGeometry args={[1.25, 2]} />

        <meshBasicMaterial
          color="#E5DED5"
          wireframe
          transparent
          opacity={0.16}
        />
      </mesh>
    </group>
  );
}

/* =========================================================
   CAMERA
   ========================================================= */

function CameraMotion({ isMobile }: { isMobile: boolean }) {
  const { camera } = useThree();

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;

    const targetX = Math.sin(time * 0.15) * 0.15 + pointerX * 0.08;
    const targetY = Math.cos(time * 0.12) * 0.08 + pointerY * 0.05;
    const targetZ = isMobile ? 8.2 : 7;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.025);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.025);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.05);

    camera.lookAt(0, 0, 0);
  });

  return null;
}

/* =========================================================
   3D SCENE
   ========================================================= */

function Scene({ isMobile }: { isMobile: boolean }) {
  return (
    <>
      <CameraMotion isMobile={isMobile} />

      <ambientLight intensity={0.8} />

      <ParticleField isMobile={isMobile} />

      <FloatingGeometry isMobile={isMobile} />
    </>
  );
}

/* =========================================================
   MAIN PAGE
   ========================================================= */

export default function Home() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  const scrollToSelectedWork = () => {
    const target = document.getElementById("selected-work");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth <= 800);
    };
    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  useEffect(() => {
    if (!pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-word",
        {
          opacity: 0,
          y: 120,
          rotateX: 55,
          filter: "blur(12px)",
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          filter: "blur(0px)",
          duration: 1.5,
          stagger: 0.12,
          ease: "power4.out",
        }
      );

      gsap.fromTo(
        ".hero-small",
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.7,
          stagger: 0.15,
          ease: "power3.out",
        }
      );

      gsap.to(".hero-content", {
        yPercent: -32,
        scale: 0.86,
        opacity: 0.25,
        ease: "none",

        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 0.12,
          invalidateOnRefresh: true,
        },
      });

      gsap.to(".hero-visual", {
        scale: 1.35,
        rotateY: 18,
        yPercent: 14,
        opacity: 1,
        ease: "none",

        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 0.08,
          invalidateOnRefresh: true,
        },
      });

      gsap.fromTo(
        ".about-reveal",
        {
          opacity: 0,
          y: 100,
          rotateX: 20,
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          stagger: 0.12,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".about-section",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".approach-card",
        {
          opacity: 0,
          y: 120,
          rotateY: -18,
        },
        {
          opacity: 1,
          y: 0,
          rotateY: 0,
          duration: 1.3,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".approach-section",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".flow-step",
        {
          opacity: 0,
          y: 50,
          rotateX: 20,
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.9,
          stagger: 0.18,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".approach-card",
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".flow-arrow",
        {
          opacity: 0,
          scale: 0.6,
          y: -10,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.18,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: ".approach-card",
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".bring-item",
        {
          opacity: 0,
          x: -80,
          rotateX: 20,
        },
        {
          opacity: 1,
          x: 0,
          rotateX: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".bring-section",
            start: "top 72%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".closing-reveal",
        {
          opacity: 0,
          y: 44,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".closing-section",
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        }
      );

      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }, pageRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <main ref={pageRef} className="portfolio-page">
      <section className="hero-section">
        <div className="ambient ambient-one" />

        <div className="ambient ambient-two" />

        <div className="hero-visual">
          <Canvas
            camera={{
              position: [0, 0, isMobile ? 8.2 : 7],
              fov: 48,
            }}
            dpr={[1, 1.5]}
            gl={{
              antialias: true,
              powerPreference: "high-performance",
            }}
          >
            <Scene isMobile={isMobile} />
          </Canvas>
        </div>

        <nav className="top-nav">
          <div className="brand">ANUM FARID</div>

          <div className="nav-label">PORTFOLIO / 2026</div>

          <div className="nav-status">
            <span />
            DESIGN WITH PURPOSE
          </div>
        </nav>

        <div className="hero-content">
          <div className="hero-index hero-small">01 / INTRODUCTION</div>

          <h1>
            <span className="hero-word">VISUALS</span>

            <span className="hero-word gold-word">WITH</span>

            <span className="hero-word">PURPOSE.</span>
          </h1>

          <div className="hero-services hero-small" aria-label="Services offered">
            <span className="hero-services-label">WHAT I DELIVER — SELECT TO EXPLORE</span>

            <ul className="hero-services-list">
              {HERO_SERVICES.map((service) => (
                <li key={service}>
                  <button
                    type="button"
                    className="hero-service-pill"
                    onClick={scrollToSelectedWork}
                  >
                    <span className="hero-service-bullet" aria-hidden="true" />
                    <span>{service}</span>
                    <ArrowDownRight
                      size={13}
                      strokeWidth={1.9}
                      className="hero-service-arrow"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-contacts hero-small" aria-label="Contact links">
            <span className="hero-contact-prompt">Let&apos;s work — Contact me</span>

            <div className="hero-contact-actions">
              <a
                href="mailto:anum922006@gmail.com"
                className="hero-contact-link"
                aria-label="Email Anum Farid"
              >
                <span className="hero-contact-badge">
                  <Mail size={15} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span>anum922006@gmail.com</span>
              </a>

              <a
                href="https://www.linkedin.com/in/anumfaridcreative/"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-contact-link"
                aria-label="Anum Farid on LinkedIn"
              >
                <span className="hero-contact-badge">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.67H6.12V17.34H8.34ZM7.23 9.76C7.98 9.76 8.45 9.26 8.45 8.64C8.44 8 7.98 7.52 7.25 7.52C6.51 7.52 6.03 8 6.03 8.64C6.03 9.26 6.5 9.76 7.21 9.76H7.23ZM18 17.34V13.59C18 11.58 16.93 10.64 15.5 10.64C14.35 10.64 13.84 11.27 13.55 11.72V10.67H11.33C11.36 11.27 11.33 17.34 11.33 17.34H13.55V13.62C13.55 13.42 13.57 13.22 13.62 13.08C13.77 12.71 14.11 12.33 14.68 12.33C15.42 12.33 15.78 12.89 15.78 13.71V17.34H18Z" />
                  </svg>
                </span>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="hero-bottom hero-small">
            <span>SCROLL TO EXPLORE</span>

            <div className="scroll-line">
              <span />
            </div>
          </div>
        </div>
      </section>

      <section className="about-section section-light">
        <div className="section-number about-reveal">02</div>

        <div className="section-grid">
          <div className="section-label about-reveal">ABOUT ME</div>

          <div className="about-copy">
            <h2 className="about-reveal">
              I’m Anum Farid.
              <br />
              <em>An analytical perspective,</em>
              <br />
              shaped by creativity
              <br />
              and visual storytelling.
            </h2>

            <p className="about-reveal">
              I approach design as a problem-solving process — understanding the
              idea first, then shaping the visual language around it.
            </p>

            <p className="about-reveal about-create">
              <span className="create-lead">What I create:</span> I create visual
              content and digital experiences that help businesses present their
              products, communicate their ideas and connect with their
              audiences. My work explores{" "}
              <em className="create-emphasis">social media campaigns</em>,{" "}
              <em className="create-emphasis">3D product visuals</em>,{" "}
              <em className="create-emphasis">automotive campaigns</em>,{" "}
              <em className="create-emphasis">promotional videos</em> and{" "}
              <em className="create-emphasis">interactive digital presentations</em>{" "}
              — bringing ideas to life through thoughtful design and visual
              storytelling.
            </p>
          </div>
        </div>
      </section>

      <section className="approach-section section-dark">
        <div className="section-number">03</div>

        <div className="section-grid">
          <div className="section-label">APPROACH</div>

          <div className="approach-card">
            <div className="approach-top">
              <span>HOW I THINK</span>
            </div>

            <div className="approach-flow">
              <div className="flow-step">THINK</div>

              <div className="flow-arrow">↓</div>

              <div className="flow-step">STRUCTURE</div>

              <div className="flow-arrow">↓</div>

              <div className="flow-step">CREATE</div>
            </div>

            <div className="approach-text">
              <p>
                I begin with the purpose behind the project — its audience,
                message and desired response.
              </p>

              <p>
                From there, I build a visual system that balances clarity,
                personality and detail.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bring-section section-light">
        <div className="section-number">04</div>

        <div className="section-grid">
          <div className="section-label">WHAT I BRING</div>

          <div className="bring-content">
            <h2 className="bring-intro">
              A combination of strategic thinking and visual execution.
            </h2>

            <div className="bring-list">
              <div className="bring-item">
                <span>01</span>

                <strong>CLARITY</strong>

                <p>Turning complex ideas into clear visual communication.</p>
              </div>

              <div className="bring-item">
                <span>02</span>

                <strong>STRATEGY</strong>

                <p>Designing with the objective and audience in mind.</p>
              </div>

              <div className="bring-item">
                <span>03</span>

                <strong>VISUAL STORYTELLING</strong>

                <p>Creating visuals that guide, communicate and connect.</p>
              </div>

              <div className="bring-item">
                <span>04</span>

                <strong>DETAIL</strong>

                <p>Refining typography, composition, hierarchy and interaction.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="selected-work" className="work-transition">
        <div className="transition-number">05</div>

        <div className="selected-work-column">
          <div className="selected-work-header">
            <div className="transition-title">
              <span>SELECTED</span>

              <em>WORK.</em>
            </div>

            <div className="selected-work-meta">
              <div className="transition-line" />

              <p>
                Scroll down to explore each project showcase — tap any screen to play
                its motion sequence, or open the campaign posts archive beneath each
                piece.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ElevateProject />

      <SignatureCoffeeProject />

      <BrewCoProject />

      <LumineStudioProject />

      <CarProject />

      <footer className="closing-section" id="contact">
        <div className="closing-inner">
          <div className="closing-top closing-reveal">
            <span className="closing-kicker">06 / CLOSING NOTE</span>
            <span className="closing-availability">
              <span className="closing-dot" />
              CRAFTED WITH PURPOSE
            </span>
          </div>

          <h2 className="closing-title closing-reveal">
            <span>THANK YOU FOR</span>
            <em>BEING HERE.</em>
          </h2>

          <div className="closing-divider closing-reveal" />

          <div className="closing-grid">
            <div className="closing-story closing-reveal">
              <p className="closing-lead">
                Thank you for taking the time to explore my work.
              </p>

              <p>
                Every creative journey is shaped by new ideas, different
                perspectives and the willingness to keep exploring what&apos;s
                possible. My work reflects an ongoing interest in bringing ideas
                to life through thoughtful design, visual storytelling and
                attention to detail.
              </p>

              <p>
                I&apos;m always open to new perspectives, creative
                collaborations and opportunities to turn ideas into something
                meaningful.
              </p>
            </div>

            <div className="closing-cta-card closing-reveal">
              <h3 className="closing-cta-heading">
                LET&apos;S CREATE SOMETHING <em>MEANINGFUL.</em>
              </h3>

              <p className="closing-cta-sub">
                Have a project in mind or an idea you&apos;d like to explore?
                I&apos;d love to hear about it.
              </p>

              <span className="closing-touch-label">GET IN TOUCH</span>

              <div className="closing-actions">
                <a
                  href="mailto:anum922006@gmail.com"
                  className="closing-action-btn primary"
                  aria-label="Email Anum Farid"
                >
                  <span className="closing-action-icon">
                    <Mail size={16} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <span className="closing-action-text">
                    <strong>Email</strong>
                    <small>anum922006@gmail.com</small>
                  </span>
                  <ArrowUpRight size={15} strokeWidth={1.9} className="closing-arrow" />
                </a>

                <a
                  href="https://www.linkedin.com/in/anumfaridcreative/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="closing-action-btn"
                  aria-label="Connect with Anum Farid on LinkedIn"
                >
                  <span className="closing-action-icon">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.67H6.12V17.34H8.34ZM7.23 9.76C7.98 9.76 8.45 9.26 8.45 8.64C8.44 8 7.98 7.52 7.25 7.52C6.51 7.52 6.03 8 6.03 8.64C6.03 9.26 6.5 9.76 7.21 9.76H7.23ZM18 17.34V13.59C18 11.58 16.93 10.64 15.5 10.64C14.35 10.64 13.84 11.27 13.55 11.72V10.67H11.33C11.36 11.27 11.33 17.34 11.33 17.34H13.55V13.62C13.55 13.42 13.57 13.22 13.62 13.08C13.77 12.71 14.11 12.33 14.68 12.33C15.42 12.33 15.78 12.89 15.78 13.71V17.34H18Z" />
                    </svg>
                  </span>
                  <span className="closing-action-text">
                    <strong>LinkedIn</strong>
                    <small>/in/anumfaridcreative</small>
                  </span>
                  <ArrowUpRight size={15} strokeWidth={1.9} className="closing-arrow" />
                </a>
              </div>

              <div className="closing-signature">
                <span>ANUM FARID</span>
                <small>PORTFOLIO / 2026</small>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        *,
        *::before,
        *::after {
          box-sizing: border-box;
        }

        html {
          color-scheme: light;
          forced-color-adjust: none;
          scroll-behavior: auto;
          background: #111815;
        }

        body {
          color-scheme: light;
          forced-color-adjust: none;
          margin: 0;
          background: #111815;
          color: #e5ded5;
          font-family: Arial, Helvetica, sans-serif;
          -webkit-text-size-adjust: 100%;
        }

        ::selection {
          background: #9e8651;
          color: #111815;
        }

        .portfolio-page {
          color-scheme: light;
          width: 100%;
          overflow-x: clip;
          background: #111815;
        }

        .hero-section {
          position: relative;
          height: 100vh;
          min-height: 760px;
          overflow: hidden;
          background: radial-gradient(
              circle at 70% 48%,
              rgba(158, 134, 81, 0.16),
              transparent 32%
            ),
            linear-gradient(145deg, #111815 0%, #1c2d27 52%, #101613 100%);
          perspective: 1400px;
        }

        .top-nav {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 20;
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          align-items: center;
          padding: 28px 42px;
          border-bottom: 1px solid rgba(229, 222, 213, 0.12);
          font-size: 10px;
          letter-spacing: 0.18em;
          color: #e5ded5;
        }

        .brand {
          font-weight: 700;
        }

        .nav-label {
          text-align: center;
          opacity: 0.55;
        }

        .nav-status {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          gap: 8px;
        }

        .nav-status span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #9e8651;
          box-shadow: 0 0 12px #9e8651;
        }

        .hero-visual {
          position: absolute;
          inset: 0;
          z-index: 1;
          transform-style: preserve-3d;
          will-change: transform, opacity;
          pointer-events: auto;
        }

        .hero-content {
          position: absolute;
          z-index: 10;
          left: 7vw;
          top: 52%;
          transform: translateY(-50%);
          width: min(760px, 78vw);
          transform-style: preserve-3d;
          will-change: transform, opacity;
          color: #e5ded5;
        }

        .hero-index {
          margin-bottom: 22px;
          color: #9e8651;
          font-size: 10px;
          letter-spacing: 0.25em;
        }

        .hero-content h1 {
          margin: 0;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(64px, 8.6vw, 136px);
          line-height: 0.88;
          letter-spacing: -0.02em;
          word-spacing: 0.08em;
          text-transform: uppercase;
          transform-style: preserve-3d;
          color: #e5ded5;
        }

        .hero-word {
          display: block;
          transform-style: preserve-3d;
          will-change: transform, opacity, filter;
        }

        .gold-word {
          margin-left: 8vw;
          color: #9e8651;
          font-style: italic;
        }

        .hero-services {
          margin-top: 38px;
          margin-left: 7vw;
          max-width: 540px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .hero-services-label {
          font-size: 9.5px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: rgba(229, 222, 213, 0.58);
        }

        .hero-services-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
        }

        .hero-service-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 7px 13px;
          border-radius: 999px;
          border: 1px solid rgba(229, 222, 213, 0.22);
          background: rgba(17, 24, 21, 0.62);
          color: #f2ece2;
          font-size: 11.5px;
          letter-spacing: 0.04em;
          cursor: pointer;
          transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
        }

        .hero-service-pill:hover,
        .hero-service-pill:focus-visible {
          transform: translateY(-1px);
          border-color: rgba(214, 179, 106, 0.85);
          background: rgba(214, 179, 106, 0.16);
        }

        .hero-service-bullet {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #d6b36a;
          flex-shrink: 0;
        }

        .hero-service-arrow {
          color: #d6b36a;
          opacity: 0.85;
          flex-shrink: 0;
        }

        .hero-contacts {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 10px;
          margin-top: 24px;
          margin-left: 7vw;
        }

        .hero-contact-prompt {
          font-size: 10px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #e3c278;
          font-weight: 700;
        }

        .hero-contact-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
        }

        .hero-contact-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 7px 14px 7px 7px;
          border-radius: 999px;
          border: 1px solid rgba(227, 194, 120, 0.55);
          background: rgba(227, 194, 120, 0.14);
          color: #f7f1e6;
          text-decoration: none;
          font-size: 11.5px;
          font-weight: 500;
          letter-spacing: 0.05em;
          transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
        }

        .hero-contact-link:hover,
        .hero-contact-link:focus-visible {
          transform: translateY(-1px);
          border-color: rgba(227, 194, 120, 0.9);
          background: rgba(227, 194, 120, 0.24);
        }

        .hero-contact-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: #d6b36a;
          color: #111815;
          flex-shrink: 0;
        }

        .hero-bottom {
          margin-top: 34px;
          margin-left: 7vw;
          display: flex;
          align-items: center;
          gap: 16px;
          font-size: 10px;
          letter-spacing: 0.22em;
          color: rgba(229, 222, 213, 0.55);
        }

        .scroll-line {
          width: 72px;
          height: 1px;
          background: rgba(229, 222, 213, 0.2);
          overflow: hidden;
        }

        .scroll-line span {
          display: block;
          width: 100%;
          height: 100%;
          background: #d6b36a;
          animation: scrollPulse 2s ease-in-out infinite;
        }

        @keyframes scrollPulse {
          0% {
            transform: translateX(-100%);
          }
          50% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        .section-light {
          position: relative;
          background: #e5ded5;
          color: #1a2822;
          padding: 115px 7vw;
          border-top: 1px solid rgba(26, 40, 34, 0.12);
        }

        .section-dark {
          position: relative;
          background: radial-gradient(
              circle at 68% 36%,
              rgba(158, 134, 81, 0.11),
              transparent 42%
            ),
            linear-gradient(155deg, #131815 0%, #1b2420 55%, #111513 100%);
          color: #e5ded5;
          padding: 115px 7vw;
          border-top: 1px solid rgba(229, 222, 213, 0.1);
        }

        .section-number {
          position: absolute;
          top: 36px;
          right: 7vw;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 10.5px;
          font-weight: 700;
          line-height: 1;
          color: rgba(158, 134, 81, 0.72);
          letter-spacing: 0.24em;
          margin-bottom: 0;
        }

        .section-grid {
          display: grid;
          grid-template-columns: 240px 1fr;
          gap: 40px;
          align-items: start;
        }

        .section-label {
          font-size: 10.5px;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: #9e8651;
          font-weight: 700;
          padding-top: 8px;
        }

        .about-copy {
          color: #1a2822;
        }

        .about-copy h2 {
          margin: 0 0 28px;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(36px, 4.6vw, 68px);
          line-height: 1.04;
          letter-spacing: -0.02em;
          color: #1a2822;
        }

        .about-copy h2 em {
          font-style: italic;
          color: #8a703d;
        }

        .about-copy p {
          margin: 0 0 20px;
          font-size: 17px;
          line-height: 1.7;
          max-width: 720px;
          color: #22342c;
        }

        .about-create {
          border-left: 2px solid #9e8651;
          padding-left: 18px;
          background: transparent;
          border-top: 0;
          border-right: 0;
          border-bottom: 0;
          border-radius: 0;
          box-shadow: none;
        }

        .create-lead {
          font-style: italic;
          font-weight: 600;
          color: #8a703d;
          background: transparent;
          padding: 0;
          border-radius: 0;
          margin-right: 0;
        }

        .create-emphasis {
          font-style: italic;
          font-weight: 400;
          color: #182b24;
          text-decoration: underline;
          text-decoration-color: rgba(138, 112, 61, 0.55);
          text-underline-offset: 3px;
          background: transparent;
          padding: 0;
          border-radius: 0;
        }

        .approach-card {
          border-radius: 22px;
          border: 1px solid rgba(229, 222, 213, 0.14);
          background: rgba(24, 34, 30, 0.72);
          padding: 36px;
          max-width: 820px;
        }

        .approach-top {
          font-size: 10px;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: #d6b36a;
          margin-bottom: 28px;
        }

        .approach-flow {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 10px;
          margin-bottom: 28px;
        }

        .flow-step {
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(28px, 3.6vw, 48px);
          letter-spacing: 0.04em;
          color: #f4efe6;
        }

        .flow-arrow {
          color: #d6b36a;
          font-size: 20px;
        }

        .approach-text p {
          margin: 0 0 14px;
          font-size: 15.5px;
          line-height: 1.65;
          color: rgba(229, 222, 213, 0.82);
        }

        .approach-text p:last-child {
          margin-bottom: 0;
        }

        .bring-content {
          color: #1a2822;
          max-width: 820px;
        }

        .bring-intro {
          margin: 0 0 40px;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(30px, 3.8vw, 52px);
          line-height: 1.12;
          letter-spacing: -0.02em;
          font-weight: 400;
          color: #1a2822;
          max-width: 720px;
        }

        .bring-list {
          display: flex;
          flex-direction: column;
          gap: 0;
          border-top: 1px solid rgba(26, 40, 34, 0.15);
        }

        .bring-item {
          display: grid;
          grid-template-columns: 56px 240px 1fr;
          align-items: baseline;
          gap: 20px;
          padding: 28px 0;
          border-bottom: 1px solid rgba(26, 40, 34, 0.15);
          background: transparent;
          border-radius: 0;
          box-shadow: none;
        }

        .bring-item span {
          font-size: 12px;
          letter-spacing: 0.18em;
          font-weight: 600;
          color: #8a703d;
        }

        .bring-item strong {
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(20px, 2.2vw, 28px);
          font-weight: 400;
          letter-spacing: 0.02em;
          color: #1a2822;
        }

        .bring-item p {
          margin: 0;
          font-size: 15px;
          line-height: 1.6;
          color: #2b3e35;
        }

        .work-transition {
          position: relative !important;
          width: 100% !important;
          max-width: 100% !important;
          min-height: 360px;
          background: radial-gradient(
              circle at 72% 40%,
              rgba(158, 134, 81, 0.12),
              transparent 42%
            ),
            linear-gradient(155deg, #131815 0%, #1a231f 55%, #101412 100%);
          color: #e5ded5;
          padding: 145px 7vw 120px !important;
          border-top: 1px solid rgba(229, 222, 213, 0.1);
        }

        .transition-number {
          position: absolute;
          top: 36px;
          right: 7vw;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 10.5px;
          font-weight: 700;
          color: rgba(158, 134, 81, 0.72);
          line-height: 1;
          letter-spacing: 0.24em;
          margin-bottom: 0;
        }

        .selected-work-column {
          width: 100% !important;
          max-width: 100% !important;
        }

        .selected-work-header {
          width: 100% !important;
          max-width: 100% !important;
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 48px 72px;
        }

        .selected-work-meta {
          flex: 1 1 460px;
          max-width: 960px !important;
          padding-bottom: 8px;
        }

        .transition-title {
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(58px, 8.2vw, 128px) !important;
          line-height: 0.94 !important;
          letter-spacing: -0.02em;
          text-transform: uppercase;
          color: #f4efe6;
        }

        .transition-title span,
        .transition-title em {
          display: block;
        }

        .transition-title em {
          color: #d6b36a;
          font-style: italic;
        }

        .transition-line {
          width: 150px;
          height: 1px;
          background: #d6b36a;
          margin: 0 0 28px;
        }

        .work-transition p {
          margin: 0;
          width: 100% !important;
          max-width: 100% !important;
          font-size: 17.5px !important;
          line-height: 1.75 !important;
          color: rgba(229, 222, 213, 0.82);
        }

        .closing-section {
          position: relative;
          background: linear-gradient(180deg, #101613 0%, #0b0f0d 100%);
          color: #e5ded5;
          padding: 110px 7vw 90px;
          border-top: 1px solid rgba(229, 222, 213, 0.12);
        }

        .closing-inner {
          max-width: 1220px;
          margin: 0 auto;
        }

        .closing-top {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          font-size: 10.5px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #9e8651;
        }

        .closing-availability {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: rgba(229, 222, 213, 0.72);
        }

        .closing-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #d6b36a;
        }

        .closing-title {
          margin: 28px 0 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(44px, 6.8vw, 96px);
          line-height: 0.94;
          letter-spacing: -0.02em;
          text-transform: uppercase;
          color: #f4efe6;
        }

        .closing-title span,
        .closing-title em {
          display: block;
        }

        .closing-title em {
          color: #d6b36a;
          font-style: italic;
        }

        .closing-divider {
          height: 1px;
          width: 100%;
          margin: 44px 0;
          background: rgba(229, 222, 213, 0.14);
        }

        .closing-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 44px;
          align-items: start;
        }

        .closing-story {
          display: flex;
          flex-direction: column;
          gap: 18px;
          font-size: 15px;
          line-height: 1.7;
          color: rgba(229, 222, 213, 0.82);
        }

        .closing-lead {
          font-size: 18px;
          color: #f5efe6;
          margin: 0;
        }

        .closing-story p {
          margin: 0;
        }

        .closing-cta-card {
          border-radius: 20px;
          border: 1px solid rgba(214, 179, 106, 0.28);
          background: rgba(20, 29, 25, 0.72);
          padding: 32px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .closing-cta-heading {
          margin: 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(24px, 2.8vw, 36px);
          line-height: 1.08;
          text-transform: uppercase;
          color: #f5efe6;
        }

        .closing-cta-heading em {
          color: #d6b36a;
          font-style: italic;
        }

        .closing-cta-sub {
          margin: 0;
          font-size: 14px;
          line-height: 1.6;
          color: rgba(229, 222, 213, 0.75);
        }

        .closing-touch-label {
          font-size: 10px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #d6b36a;
          margin-top: 4px;
        }

        .closing-actions {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .closing-action-btn {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 14px 18px;
          border-radius: 14px;
          border: 1px solid rgba(229, 222, 213, 0.16);
          background: rgba(16, 22, 19, 0.85);
          color: #f5efe6;
          text-decoration: none;
          transition: border-color 0.2s ease, transform 0.2s ease, background 0.2s ease;
        }

        .closing-action-btn.primary {
          border-color: rgba(214, 179, 106, 0.5);
          background: rgba(214, 179, 106, 0.12);
        }

        .closing-action-btn:hover {
          transform: translateY(-2px);
          border-color: rgba(214, 179, 106, 0.85);
        }

        .closing-action-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: #d6b36a;
          color: #111815;
          flex-shrink: 0;
        }

        .closing-action-text {
          display: flex;
          flex-direction: column;
          flex: 1;
          min-width: 0;
        }

        .closing-action-text strong {
          font-size: 13.5px;
          color: #f5efe6;
        }

        .closing-action-text small {
          font-size: 11.5px;
          color: rgba(229, 222, 213, 0.65);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .closing-arrow {
          color: #d6b36a;
          flex-shrink: 0;
        }

        .closing-signature {
          margin-top: 8px;
          padding-top: 16px;
          border-top: 1px solid rgba(229, 222, 213, 0.12);
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 10px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(229, 222, 213, 0.55);
        }

        @media (max-width: 900px) {
          .section-grid,
          .closing-grid {
            grid-template-columns: 1fr;
          }

          .bring-item {
            grid-template-columns: 1fr;
            gap: 8px;
          }
        }
      `}</style>
    </main>
  );
}