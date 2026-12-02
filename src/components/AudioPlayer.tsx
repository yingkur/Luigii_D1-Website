'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Lock,
  Sparkles,
} from 'lucide-react';
import { Release } from '@/lib/types';

interface AudioPlayerProps {
  release: Release;
  currentTrackIndex: number;
  onTrackChange: (index: number) => void;
  hasEntitlement: boolean;
  onLockedAttempt?: (trackTitle: string) => void;
}

export function AudioPlayer({
  release,
  currentTrackIndex,
  onTrackChange,
  hasEntitlement,
  onLockedAttempt,
}: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(42);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const tracks = release.tracks;
  const theme = release.theme;
  const currentTrack = tracks[currentTrackIndex] || tracks[0];
  const duration = currentTrack.durationSeconds || 210;

  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            const nextIdx = currentTrackIndex < tracks.length - 1 ? currentTrackIndex + 1 : 0;
            onTrackChange(nextIdx);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, duration, currentTrackIndex, tracks.length, onTrackChange]);

  useEffect(() => {
    return () => {
      if (oscRef.current) {
        try {
          oscRef.current.stop();
          oscRef.current.disconnect();
        } catch {
          // ignore cleanup
        }
      }
    };
  }, []);

  const startAmbientTone = () => {
    try {
      if (!audioCtxRef.current) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }

      if (oscRef.current) {
        oscRef.current.stop();
        oscRef.current.disconnect();
      }

      const frequencies = [146.83, 185.0, 220.0, 277.18, 329.63, 370.0];
      const baseFreq = frequencies[currentTrackIndex % frequencies.length];

      const osc = audioCtxRef.current.createOscillator();
      const gain = audioCtxRef.current.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, audioCtxRef.current.currentTime);

      gain.gain.setValueAtTime(0.001, audioCtxRef.current.currentTime);
      gain.gain.exponentialRampToValueAtTime(
        isMuted ? 0.0001 : volume * 0.14,
        audioCtxRef.current.currentTime + 1.0
      );

      osc.connect(gain);
      gain.connect(audioCtxRef.current.destination);

      osc.start();
      oscRef.current = osc;
      gainRef.current = gain;
    } catch {
      // Graceful fallback
    }
  };

  const stopAmbientTone = () => {
    try {
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.exponentialRampToValueAtTime(
          0.0001,
          audioCtxRef.current.currentTime + 0.35
        );
        setTimeout(() => {
          if (oscRef.current) {
            oscRef.current.stop();
            oscRef.current.disconnect();
            oscRef.current = null;
          }
        }, 350);
      }
    } catch {
      // ignore cleanup
    }
  };

  const togglePlay = () => {
    if (currentTrack.requiresEntitlement && !hasEntitlement) {
      onLockedAttempt?.(currentTrack.title);
      return;
    }

    if (isPlaying) {
      stopAmbientTone();
      setIsPlaying(false);
    } else {
      startAmbientTone();
      setIsPlaying(true);
    }
  };

  const handlePrev = () => {
    const nextIdx = currentTrackIndex > 0 ? currentTrackIndex - 1 : tracks.length - 1;
    setCurrentTime(0);
    onTrackChange(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = currentTrackIndex < tracks.length - 1 ? currentTrackIndex + 1 : 0;
    setCurrentTime(0);
    onTrackChange(nextIdx);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTime(Number(e.target.value));
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = Number(e.target.value);
    setVolume(newVol);
    if (isMuted && newVol > 0) setIsMuted(false);
    if (gainRef.current && audioCtxRef.current) {
      gainRef.current.gain.setValueAtTime(newVol * 0.14, audioCtxRef.current.currentTime);
    }
  };

  const toggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.setValueAtTime(volume * 0.14, audioCtxRef.current.currentTime);
      }
    } else {
      setIsMuted(true);
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.setValueAtTime(0.0001, audioCtxRef.current.currentTime);
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 transition-all duration-300 backdrop-blur-xl border-t shadow-[0_-15px_40px_rgba(0,0,0,0.85)] ${
        isExpanded ? 'py-6 sm:py-8' : 'py-3 sm:py-4'
      }`}
      style={{
        backgroundColor: `${theme.surface}f2`,
        borderColor: theme.border,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Left: Track Info & Cover Art */}
          <div className="flex items-center gap-3.5 w-full sm:w-auto justify-between sm:justify-start">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-lg overflow-hidden border flex-shrink-0 relative"
                style={{ borderColor: theme.borderStrong }}
              >
                <img
                  src={release.coverImageUrl}
                  alt={release.title}
                  className="w-full h-full object-cover"
                />
                {isPlaying && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center gap-0.5">
                    <span className="w-0.5 animate-soundwave-1" style={{ backgroundColor: theme.accent }} />
                    <span className="w-0.5 animate-soundwave-2" style={{ backgroundColor: theme.accent }} />
                    <span className="w-0.5 animate-soundwave-3" style={{ backgroundColor: theme.accent }} />
                  </div>
                )}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h4
                    className={`text-sm font-medium leading-tight ${
                      theme.headingStyle === 'geometric' ? 'font-display' : 'font-serif'
                    }`}
                    style={{ color: theme.textPrimary }}
                  >
                    {currentTrack.title}
                  </h4>
                  {currentTrack.requiresEntitlement && !hasEntitlement && (
                    <span
                      className="text-[10px] font-mono flex items-center gap-1 px-1.5 py-0.5 rounded border"
                      style={{
                        color: theme.accent,
                        borderColor: `${theme.accent}40`,
                        backgroundColor: `${theme.accent}15`,
                      }}
                    >
                      <Lock className="w-2.5 h-2.5" />
                      Locked
                    </span>
                  )}
                </div>
                <p className="text-xs font-mono tracking-wider" style={{ color: theme.textMuted }}>
                  {release.artistName} · {release.title} · {currentTrack.trackNumber}/{tracks.length}
                </p>
              </div>
            </div>

            {/* Mobile Play */}
            <div className="flex sm:hidden items-center gap-2">
              <button
                onClick={togglePlay}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
                style={{ backgroundColor: theme.accent, color: theme.accentText }}
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
              </button>
            </div>
          </div>

          {/* Center: Controls & Scrubber */}
          <div className="flex-1 max-w-2xl w-full flex flex-col items-center gap-1.5">
            <div className="flex items-center gap-6">
              <button
                onClick={handlePrev}
                aria-label="Previous Track"
                className="transition-opacity hover:opacity-100 opacity-75 p-1"
                style={{ color: theme.textPrimary }}
              >
                <SkipBack className="w-4 h-4" />
              </button>

              <button
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
                style={{
                  backgroundColor: theme.accent,
                  color: theme.accentText,
                }}
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                )}
              </button>

              <button
                onClick={handleNext}
                aria-label="Next Track"
                className="transition-opacity hover:opacity-100 opacity-75 p-1"
                style={{ color: theme.textPrimary }}
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            <div className="w-full flex items-center gap-3">
              <span className="text-[11px] font-mono w-9 text-right" style={{ color: theme.textMuted }}>
                {formatTime(currentTime)}
              </span>

              <div className="relative flex-1 group py-1">
                <input
                  type="range"
                  min="0"
                  max={duration}
                  value={currentTime}
                  onChange={handleSeek}
                  className="w-full h-1 rounded-lg appearance-none cursor-pointer focus:outline-none"
                  style={{
                    backgroundColor: theme.borderStrong,
                    accentColor: theme.accent,
                  }}
                />
              </div>

              <span className="text-[11px] font-mono w-9" style={{ color: theme.textMuted }}>
                {formatTime(duration)}
              </span>
            </div>
          </div>

          {/* Right: Volume & Expand */}
          <div className="hidden sm:flex items-center gap-4 w-auto justify-end">
            <div className="flex items-center gap-2">
              <button
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute' : 'Mute'}
                className="transition-opacity hover:opacity-100 opacity-75"
                style={{ color: theme.textPrimary }}
              >
                {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>

              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-16 h-1 rounded-lg appearance-none cursor-pointer focus:outline-none"
                style={{
                  backgroundColor: theme.borderStrong,
                  accentColor: theme.accent,
                }}
              />
            </div>

            <button
              onClick={() => setIsExpanded(!isExpanded)}
              aria-label="Toggle Player Height"
              className="transition-opacity hover:opacity-100 opacity-75 p-1"
              style={{ color: theme.textPrimary }}
            >
              {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {isPlaying && (
          <div className="pt-2 text-center">
            <span
              className="text-[10px] font-mono uppercase tracking-widest flex items-center justify-center gap-1.5"
              style={{ color: theme.textSecondary }}
            >
              <Sparkles className="w-3 h-3" style={{ color: theme.accent }} />
              Playing: {currentTrack.title} · Studio Preview Stream
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
