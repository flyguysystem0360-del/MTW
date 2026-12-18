import React, { useState, useEffect } from 'react';
import { Clock, Sparkles, Calendar, Bell } from 'lucide-react';
import { downloadCalendarInvite } from '../utils/calendar';

export interface CountdownTimerProps {
  targetDate?: string | Date;
  variant?: 'hero' | 'compact' | 'card';
  className?: string;
  showCalendarAction?: boolean;
}

interface TimeRemaining {
  total: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  targetDate = '2026-12-20T17:00:00Z',
  variant = 'hero',
  className = '',
  showCalendarAction = false,
}) => {
  const targetTimestamp = new Date(targetDate).getTime();

  const calculateTimeRemaining = (): TimeRemaining => {
    const now = new Date().getTime();
    const difference = targetTimestamp - now;

    if (difference <= 0) {
      return {
        total: 0,
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        isComplete: true,
      };
    }

    return {
      total: difference,
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      isComplete: false,
    };
  };

  const [time, setTime] = useState<TimeRemaining>(calculateTimeRemaining());
  const [pulseSeconds, setPulseSeconds] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const remaining = calculateTimeRemaining();
      setTime(remaining);
      setPulseSeconds((prev) => !prev);
    }, 1000);

    return () => clearInterval(interval);
  }, [targetTimestamp]);

  if (time.isComplete) {
    return (
      <div
        className={`p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#009B3A]/30 via-[#FED100]/30 to-[#C8102E]/30 border border-[#FED100] text-center ${className}`}
        role="timer"
        aria-live="polite"
      >
        <div className="flex items-center justify-center gap-2 text-[#FED100] font-headline text-2xl uppercase tracking-wider">
          <Sparkles className="w-5 h-5 animate-spin" />
          <span>SHOWTIME IS HERE! MISA WEST IS LIVE!</span>
        </div>
        <p className="text-xs text-zinc-300 mt-1">
          The Dingle, B45 0BP • Doors open at 5 PM sharp • £10 at the door
        </p>
      </div>
    );
  }

  // Format with leading zeros
  const formattedHours = String(time.hours).padStart(2, '0');
  const formattedMins = String(time.minutes).padStart(2, '0');
  const formattedSecs = String(time.seconds).padStart(2, '0');

  // Hero variant (featured inside Hero section)
  if (variant === 'hero' || variant === 'card') {
    return (
      <div
        className={`p-4 sm:p-5 bg-gradient-to-b from-zinc-900/95 via-zinc-900/90 to-zinc-950 border border-white/10 rounded-2xl space-y-3 shadow-xl backdrop-blur-md ${className}`}
        role="timer"
        aria-label="Concert Countdown Timer"
        aria-live="off"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between text-xs font-semibold text-zinc-400">
          <span className="flex items-center gap-1.5 text-zinc-200">
            <Clock className="w-3.5 h-3.5 text-[#FED100]" />
            <span className="tracking-wider uppercase">COUNTDOWN TO SHOWTIME</span>
          </span>
          <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#009B3A]">
            <span className="w-2 h-2 rounded-full bg-[#009B3A] animate-ping" />
            <span className="font-bold">5:00 PM GMT</span>
          </div>
        </div>

        {/* 4-Digit Timer Grid with 6-Color Intentional Palette */}
        <div className="grid grid-cols-4 gap-2 text-center">
          {/* Days (White & Platinum) */}
          <div className="relative group p-2.5 rounded-xl bg-black/70 border border-white/10 hover:border-white/30 transition-colors shadow-inner">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-headline text-white tracking-wider font-bold">
              {time.days}
            </div>
            <div className="text-[10px] sm:text-[11px] font-bold text-zinc-400 uppercase tracking-wider mt-0.5">
              Days
            </div>
            <div className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-white/40" />
          </div>

          {/* Hours (Jamaican Gold #FED100) */}
          <div className="relative group p-2.5 rounded-xl bg-black/70 border border-[#FED100]/20 hover:border-[#FED100]/50 transition-colors shadow-inner">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-headline text-[#FED100] tracking-wider font-bold drop-shadow-[0_0_12px_rgba(254,209,0,0.35)]">
              {formattedHours}
            </div>
            <div className="text-[10px] sm:text-[11px] font-bold text-yellow-500/80 uppercase tracking-wider mt-0.5">
              Hours
            </div>
            <div className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#FED100]" />
          </div>

          {/* Minutes (Jamaican Green #009B3A) */}
          <div className="relative group p-2.5 rounded-xl bg-black/70 border border-[#009B3A]/20 hover:border-[#009B3A]/50 transition-colors shadow-inner">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-headline text-[#009B3A] tracking-wider font-bold drop-shadow-[0_0_12px_rgba(0,155,58,0.35)]">
              {formattedMins}
            </div>
            <div className="text-[10px] sm:text-[11px] font-bold text-emerald-400/80 uppercase tracking-wider mt-0.5">
              Mins
            </div>
            <div className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#009B3A]" />
          </div>

          {/* Seconds (British Red #C8102E) */}
          <div className="relative group p-2.5 rounded-xl bg-black/70 border border-[#C8102E]/20 hover:border-[#C8102E]/50 transition-colors shadow-inner">
            <div
              className={`text-2xl sm:text-3xl lg:text-4xl font-headline text-[#C8102E] tracking-wider font-bold drop-shadow-[0_0_12px_rgba(200,16,46,0.35)] transition-transform duration-150 ${
                pulseSeconds ? 'scale-[1.03]' : 'scale-100'
              }`}
            >
              {formattedSecs}
            </div>
            <div className="text-[10px] sm:text-[11px] font-bold text-red-400/80 uppercase tracking-wider mt-0.5">
              Secs
            </div>
            <div className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#C8102E]" />
          </div>
        </div>

        {/* Footer Guarantee Bar */}
        <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-1 border-t border-white/5">
          <span className="flex items-center gap-1.5 text-zinc-300">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FED100]" />
            <span>DJ Jah Macka Sound System</span>
          </span>
          <span className="text-[#FED100] font-medium font-mono">
            Sunday Dec 20, 2026
          </span>
        </div>

        {/* Optional Calendar Trigger Button */}
        {showCalendarAction && (
          <button
            type="button"
            onClick={downloadCalendarInvite}
            className="w-full mt-2 py-2 px-3 rounded-xl bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold flex items-center justify-center gap-2 border border-white/10 transition-colors"
          >
            <Calendar className="w-3.5 h-3.5 text-[#009B3A]" />
            <span>Add Event to Calendar (.ICS)</span>
          </button>
        )}
      </div>
    );
  }

  // Compact badge variant (for banners or headers)
  return (
    <div
      className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-black/80 border border-white/15 text-xs text-zinc-300 font-mono shadow-md ${className}`}
      role="timer"
    >
      <Clock className="w-3.5 h-3.5 text-[#FED100] shrink-0" />
      <span className="text-white font-bold">{time.days}d</span>
      <span className="text-zinc-500">:</span>
      <span className="text-[#FED100] font-bold">{formattedHours}h</span>
      <span className="text-zinc-500">:</span>
      <span className="text-[#009B3A] font-bold">{formattedMins}m</span>
      <span className="text-zinc-500">:</span>
      <span className="text-[#C8102E] font-bold">{formattedSecs}s</span>
    </div>
  );
};
