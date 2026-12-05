"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ForestSoundscape } from "@/lib/audio/forest-soundscape";

const PREF_KEY = "forest_sound_choice"; // "sound" | "quiet"
const VOL_KEY = "forest_sound_volume";

export function SoundscapeController() {
  const engineRef = useRef<ForestSoundscape | null>(null);
  const [choice, setChoice] = useState<"unset" | "sound" | "quiet">("unset");
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(0.45);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    engineRef.current = new ForestSoundscape();
    const rafId = window.requestAnimationFrame(() => {
      try {
        const savedChoice = window.localStorage.getItem(PREF_KEY);
        const savedVol = Number(window.localStorage.getItem(VOL_KEY));
        if (!Number.isNaN(savedVol) && savedVol >= 0 && savedVol <= 1) {
          setVolume(savedVol);
        }
        if (savedChoice === "sound") {
          setChoice("sound");
          // Browsers still require a user gesture to resume AudioContext if fresh load;
          // keep muted until interaction.
          setMuted(true);
        } else if (savedChoice === "quiet") {
          setChoice("quiet");
          setMuted(true);
        }
      } catch {
        // Ignore storage errors in strict privacy modes
      }
      setHydrated(true);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, []);

  // Pause audio gently when tab is hidden; resume only if user had sound active
  useEffect(() => {
    function handleVisibility() {
      const engine = engineRef.current;
      if (!engine) return;
      if (document.hidden) {
        if (engine.playing) {
          void engine.fadeOut(true);
        }
      } else if (choice === "sound" && !muted) {
        void engine.fadeIn(volume);
      }
    }
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [choice, muted, volume]);

  async function enterWithSound() {
    setChoice("sound");
    setMuted(false);
    try {
      window.localStorage.setItem(PREF_KEY, "sound");
      window.localStorage.setItem(VOL_KEY, String(volume));
    } catch {}
    await engineRef.current?.fadeIn(volume);
  }

  function enterQuietly() {
    setChoice("quiet");
    setMuted(true);
    try {
      window.localStorage.setItem(PREF_KEY, "quiet");
    } catch {}
    void engineRef.current?.fadeOut(true);
  }

  async function toggleMute() {
    if (muted) {
      setChoice("sound");
      setMuted(false);
      try {
        window.localStorage.setItem(PREF_KEY, "sound");
      } catch {}
      await engineRef.current?.fadeIn(volume);
    } else {
      setMuted(true);
      try {
        window.localStorage.setItem(PREF_KEY, "quiet");
      } catch {}
      await engineRef.current?.fadeOut(true);
    }
  }

  function handleVolumeChange(nextVol: number) {
    setVolume(nextVol);
    try {
      window.localStorage.setItem(VOL_KEY, String(nextVol));
    } catch {}
    engineRef.current?.setVolume(nextVol);
    if (muted && nextVol > 0) {
      setChoice("sound");
      setMuted(false);
      void engineRef.current?.fadeIn(nextVol);
    }
  }

  return (
    <>
      {/* First-visit gentle sound invitation (non-blocking, bottom-left on desktop) */}
      {hydrated && choice === "unset" ? (
        <aside
          aria-label="Ambient forest sound preference"
          className="fixed bottom-20 left-4 right-4 z-40 max-w-sm rounded-3xl border border-moss/20 bg-mist-bright/96 p-5 shadow-lg sm:bottom-5 sm:left-6 sm:right-auto"
        >
          <p className="font-serif text-lg text-moss">
            Would you like gentle forest ambience?
          </p>
          <p className="mt-1 text-xs leading-relaxed text-canopy/80">
            Soft morning breeze, distant water, and birdsong—fades gently and
            pauses if you switch tabs.
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={() => void enterWithSound()}
            >
              Enter with sound
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="md"
              onClick={enterQuietly}
            >
              Enter quietly
            </Button>
          </div>
        </aside>
      ) : null}

      {/* Always-visible mute & volume control */}
      <div
        aria-label="Ambient sound controls"
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5 rounded-full border border-moss/20 bg-mist-bright/95 px-3.5 py-2 shadow-md sm:bottom-5 sm:right-6"
      >
        <button
          type="button"
          onClick={() => void toggleMute()}
          aria-label={muted ? "Unmute ambient forest sound" : "Mute ambient forest sound"}
          aria-pressed={!muted}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sand/70 text-moss transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss"
        >
          {muted ? (
            <VolumeX className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        <label htmlFor="ambient-volume" className="sr-only">
          Ambient sound volume
        </label>
        <input
          id="ambient-volume"
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={muted ? 0 : volume}
          onChange={(e) => handleVolumeChange(Number(e.target.value))}
          aria-label="Ambient sound volume"
          className="h-1.5 w-20 cursor-pointer accent-moss sm:w-24"
        />
        <span className="hidden text-xs font-medium text-moss/85 sm:inline">
          {muted ? "Muted" : "Forest"}
        </span>
      </div>
    </>
  );
}
