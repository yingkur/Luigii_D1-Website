'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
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
  Download
} from 'lucide-react';
import { Track } from '@/lib/types';

interface AudioPlayerProps {
  tracks: Track[];
  currentTrackIndex: number;
  onTrackChange: (index: number) => void;
  hasEntitlement: boolean;
}

export function AudioPlayer({
  tracks,
  currentTrackIndex,
  onTrackChange,
  hasEntitlement,
}: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(84); // 1:24 default as in UI reference
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const currentTrack = tracks[currentTrackIndex] || tracks[0];
  const duration = currentTrack.durationSeconds || 236;

  // Synthesizer audio context for genuine ambient demo soundscape without external files
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  // Playback timer ticker
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            handleNext();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, duration, currentTrackIndex]);

  // Audio synthesis helper for organic ambient tone
  const startAmbientTone = () => {
    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }

      if (oscRef.current) {
        oscRef.current.stop();
        oscRef.current.disconnect();
      }

      // Notes corresponding to a warm ethereal chord: D3, F#3, A3, C#4
      const frequencies = [146.83, 185.0, 220.0, 277.18, 329.63, 370.0];
      const baseFreq = frequencies[currentTrackIndex % frequencies.length];

      const osc = audioCtxRef.current.createOscillator();
      const gain = audioCtxRef.current.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, audioCtxRef.current.currentTime);

      gain.gain.setValueAtTime(0.001, audioCtxRef.current.currentTime);
      gain.gain.exponentialRampToValueAtTime(isMuted ? 0.0001 : volume * 0.15, audioCtxRef.current.currentTime + 1.2);

      osc.connect(gain);
      gain.connect(audioCtxRef.current.destination);

      osc.start();
      oscRef.current = osc;
      gainRef.current = gain;
    } catch {
      // Graceful fallback for non-audio environments
    }
  };

  const stopAmbientTone = () => {
    try {
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.exponentialRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + 0.4);
        setTimeout(() => {
          if (oscRef.current) {
            oscRef.current.stop();
            oscRef.current.disconnect();
            oscRef.current = null;
          }
        }, 400);
      }
    } catch {
      // Ignore audio cleanup errors
    }
  };

  const togglePlay = () => {
    // If track is locked and user doesn't have entitlement
    if (currentTrack.requiresEntitlement && !hasEntitlement) {
      alert('This exclusive master track requires an Album Card or RELIC activation code. Please redeem your physical copy.');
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
    const newTime = Number(e.target.value);
    setCurrentTime(newTime);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = Number(e.target.value);
    setVolume(newVol);
    if (isMuted && newVol > 0) setIsMuted(false);
    if (gainRef.current && audioCtxRef.current) {
      gainRef.current.gain.setValueAtTime(newVol * 0.15, audioCtxRef.current.currentTime);
    }
  };

  const toggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.setValueAtTime(volume * 0.15, audioCtxRef.current.currentTime);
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
      className={`fixed bottom-0 left-0 right-0 z-40 transition-all duration-300 bg-[#0d0c0e]/95 backdrop-blur-xl border-t border-[#26211a] shadow-[0_-15px_40px_rgba(0,0,0,0.85)] ${
        isExpanded ? 'py-6 sm:py-8' : 'py-3 sm:py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Left: Track Info & Artwork */}
          <div className="flex items-center gap-3.5 w-full sm:w-auto justify-between sm:justify-start">
            <div className="flex items-center gap-3">
              {/* Thumbnail matching reference */}
              <div
                className="w-11 h-11 rounded-lg overflow-hidden border border-[#332b21] bg-[#1a1715] flex-shrink-0 relative group"
                style={{
                  backgroundImage: `url('/images/ui-reference.jpg')`,
                  backgroundPosition: '54% 20%',
                  backgroundSize: '360%',
                }}
              >
                {isPlaying && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-0.5">
                    <span className="w-0.5 bg-[#c8a97e] animate-soundwave-1"></span>
                    <span className="w-0.5 bg-[#c8a97e] animate-soundwave-2"></span>
                    <span className="w-0.5 bg-[#c8a97e] animate-soundwave-3"></span>
                  </div>
                )}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-serif font-medium text-[#f5f0e8] leading-tight">
                    {currentTrack.title}
                  </h4>
                  {currentTrack.requiresEntitlement && !hasEntitlement && (
                    <span className="text-[10px] font-mono text-amber-400 flex items-center gap-1 bg-amber-400/10 px-1.5 py-0.5 rounded border border-amber-400/20">
                      <Lock className="w-2.5 h-2.5" />
                      Locked
                    </span>
                  )}
                </div>
                <p className="text-xs font-mono text-[#8a8275] tracking-wider">
                  The Atlas • Track {currentTrack.trackNumber} of {tracks.length}
                </p>
              </div>
            </div>

            {/* Mobile Play Button */}
            <div className="flex sm:hidden items-center gap-2">
              <button
                onClick={togglePlay}
                className="w-9 h-9 rounded-full bg-[#f5f0e8] text-[#0a0a0a] flex items-center justify-center hover:bg-[#c8a97e] transition-colors"
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
              </button>
            </div>
          </div>

          {/* Center: Controls, Scrubber & Time (Desktop & Tablet) */}
          <div className="flex-1 max-w-2xl w-full flex flex-col items-center gap-1.5">
            <div className="flex items-center gap-6">
              <button
                onClick={handlePrev}
                aria-label="Previous Track"
                className="text-[#9c9588] hover:text-[#f5f0e8] transition-colors p-1"
              >
                <SkipBack className="w-4 h-4" />
              </button>

              <button
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="w-10 h-10 rounded-full bg-[#f5f0e8] hover:bg-[#c8a97e] text-[#0a0a0a] flex items-center justify-center transition-all duration-200 transform hover:scale-105 shadow-[0_0_15px_rgba(200,169,126,0.3)] cursor-pointer"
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
                className="text-[#9c9588] hover:text-[#f5f0e8] transition-colors p-1"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            {/* Progress scrubber bar */}
            <div className="w-full flex items-center gap-3">
              <span className="text-[11px] font-mono text-[#787165] w-9 text-right">
                {formatTime(currentTime)}
              </span>

              <div className="relative flex-1 group py-1">
                <input
                  type="range"
                  min="0"
                  max={duration}
                  value={currentTime}
                  onChange={handleSeek}
                  className="w-full h-1 bg-[#26211a] rounded-lg appearance-none cursor-pointer accent-[#c8a97e] focus:outline-none"
                />
              </div>

              <span className="text-[11px] font-mono text-[#787165] w-9">
                {formatTime(duration)}
              </span>
            </div>
          </div>

          {/* Right: Volume, Expand & Download */}
          <div className="hidden sm:flex items-center gap-4 w-auto justify-end">
            {/* Volume control */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute' : 'Mute'}
                className="text-[#8a8275] hover:text-[#f5f0e8] transition-colors"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>

              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-16 h-1 bg-[#26211a] rounded-lg appearance-none cursor-pointer accent-[#c8a97e] focus:outline-none"
              />
            </div>

            {/* Expand / Minimize */}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              aria-label="Toggle Player Height"
              className="text-[#8a8275] hover:text-[#f5f0e8] transition-colors p-1"
            >
              {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>

        </div>

        {/* Ambient Mode notice when active */}
        {isPlaying && (
          <div className="pt-2 text-center">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#c8a97e]/80 flex items-center justify-center gap-1.5">
              <Sparkles className="w-3 h-3 text-[#c8a97e]" />
              Playing: {currentTrack.title} • 24-bit Atmospheric Audio Stream
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
