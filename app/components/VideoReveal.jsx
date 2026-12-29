"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { VIEWPORT } from "./motion";

export default function VideoReveal() {
  const videoRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [soundBlocked, setSoundBlocked] = useState(false);
  const [hintVisible, setHintVisible] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  /* Try autoplay WITH sound; if the browser blocks it, fall back to muted
     autoplay and surface a brief "tap for sound" hint. */
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = false;
    const attempt = v.play();
    if (attempt?.catch) {
      attempt.catch(() => {
        v.muted = true;
        v.play().catch(() => {});
        setSoundBlocked(true);
        setHintVisible(true);
        setTimeout(() => setHintVisible(false), 3000);
      });
    }
  }, []);

  const enableSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = false;
    v.play().catch(() => {});
    setSoundBlocked(false);
    setHintVisible(false);
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted) {
      setSoundBlocked(false);
      setHintVisible(false);
    }
  };

  const togglePlay = (e) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <section className="metal-sheen grain relative overflow-hidden py-16 sm:py-24">
      <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="relative"
        >
          {/* Ambient glow around the frame */}
          <div
            aria-hidden
            className="absolute -inset-6 rounded-[40px] bg-gradient-to-r from-gold-400/25 via-electric-400/15 to-teal-400/25 blur-3xl"
          />

          {/* Gradient border frame: gold → teal */}
          <div className="relative rounded-[28px] bg-gradient-to-br from-gold-300 via-gold-500/60 to-teal-400 p-[2px] shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
            {/* Native 1896x1080 aspect so the in-video watermark is never cropped */}
            <div
              className="relative aspect-[1896/1080] cursor-pointer overflow-hidden rounded-[26px] bg-pewter-950"
              onClick={soundBlocked ? enableSound : undefined}
            >
              {/* Premium placeholder until the video is ready */}
              {!loaded && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-5 bg-[radial-gradient(70%_90%_at_50%_20%,#333b49,#191d25)]">
                  <button
                    aria-label="Play video"
                    onClick={() => videoRef.current?.play()}
                    className="group flex h-20 w-20 items-center justify-center rounded-full border border-gold-300/50 bg-gradient-to-br from-gold-300/20 to-gold-500/10 backdrop-blur transition-transform hover:scale-110"
                  >
                    <span className="ml-1 border-y-[13px] border-l-[22px] border-y-transparent border-l-gold-300 transition-colors group-hover:border-l-gold-200" />
                  </button>
                  <p className="font-display text-sm font-bold tracking-[0.25em] text-white/50 uppercase">
                    {failed ? "Watch the film" : "Loading the experience…"}
                  </p>
                </div>
              )}

              {!failed && (
                <video
                  ref={videoRef}
                  src="https://creditbro-videos.b-cdn.net/video.mov"
                  loop
                  playsInline
                  preload="auto"
                  onCanPlay={() => setLoaded(true)}
                  onError={() => setFailed(true)}
                  onPlay={() => setIsPaused(false)}
                  onPause={() => setIsPaused(true)}
                  onVolumeChange={() => setIsMuted(videoRef.current?.muted ?? false)}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}

              {/* Floating mute / pause controls */}
              {loaded && (
                <div
                  className="absolute right-4 bottom-4 z-20 flex items-center opacity-55 transition-opacity duration-300 hover:opacity-75"
                  style={{
                    background: "rgba(0,0,0,0.5)",
                    borderRadius: "999px",
                    backdropFilter: "blur(8px)",
                    WebkitBackdropFilter: "blur(8px)",
                    padding: "8px 16px",
                    gap: "12px",
                  }}
                >
                  <button
                    onClick={toggleMute}
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                    className="cursor-pointer border-none bg-transparent text-[16px] leading-none text-white"
                  >
                    {isMuted ? "🔇" : "🔊"}
                  </button>
                  <button
                    onClick={togglePlay}
                    aria-label={isPaused ? "Play video" : "Pause video"}
                    className="cursor-pointer border-none bg-transparent text-[16px] leading-none text-white"
                  >
                    {isPaused ? "▶" : "⏸"}
                  </button>
                </div>
              )}

              {/* Sound-blocked hint — fades out after 3s */}
              <AnimatePresence>
                {soundBlocked && hintVisible && (
                  <motion.button
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.8 } }}
                    onClick={enableSound}
                    className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 rounded-full border border-white/25 bg-pewter-950/80 px-5 py-2.5 font-display text-sm font-bold text-white backdrop-blur-md"
                  >
                    🔊 Tap for sound
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-6 text-center font-display text-xs font-bold tracking-[0.3em] text-white/40 uppercase"
          >
            Fix. Build. Bank. — This is the Credit Ecosystem
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
