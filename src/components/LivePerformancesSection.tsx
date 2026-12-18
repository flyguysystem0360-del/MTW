import React from 'react';
import { Video, ExternalLink, Film } from 'lucide-react';
import { HeritageBar } from './HeritageBar';

interface DrivePerformanceVideo {
  id: string;
  fileId: string;
  title: string;
  label: string;
  description: string;
  previewUrl: string;
  viewUrl: string;
  accentColor: string;
}

const LIVE_PERFORMANCE_VIDEOS: DrivePerformanceVideo[] = [
  {
    id: 'performance-1',
    fileId: '1ZbqULrklxZO2uXLzsOHTndkKiOuQTLGh',
    title: 'Misa West — Live Performance 1',
    label: 'Performance 1',
    description:
      'Live stage performance recording by Misa West, showcasing authentic roots reggae vocals and live crowd energy.',
    previewUrl: 'https://drive.google.com/file/d/1ZbqULrklxZO2uXLzsOHTndkKiOuQTLGh/preview',
    viewUrl: 'https://drive.google.com/file/d/1ZbqULrklxZO2uXLzsOHTndkKiOuQTLGh/view',
    accentColor: 'text-[#009B3A]',
  },
  {
    id: 'performance-2',
    fileId: '14lifddMu8Oo-dD6vkNSFYmEjj3gUnpqP',
    title: 'Misa West — Live Performance 2',
    label: 'Performance 2',
    description:
      'Live performance showcase featuring Misa West’s dynamic vocal presence and roots reggae stagecraft.',
    previewUrl: 'https://drive.google.com/file/d/14lifddMu8Oo-dD6vkNSFYmEjj3gUnpqP/preview',
    viewUrl: 'https://drive.google.com/file/d/14lifddMu8Oo-dD6vkNSFYmEjj3gUnpqP/view',
    accentColor: 'text-[#FED100]',
  },
];

export const LivePerformancesSection: React.FC = () => {
  return (
    <section
      id="live-performances"
      className="relative py-16 md:py-24 bg-[#0c0d10] border-t border-white/5 overflow-hidden"
    >
      {/* Subtle Jamaican & British stage wash */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-[#009B3A]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-[#C8102E]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="space-y-2 text-left">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FED100]">
              <Video className="w-3.5 h-3.5" />
              <span>ON-STAGE LIVE RECORDINGS</span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-headline tracking-tight text-white uppercase text-balance">
              MISA WEST{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#009B3A] via-[#FED100] to-[#C8102E]">
                LIVE PERFORMANCES
              </span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 max-w-2xl leading-relaxed">
              Watch Misa West live on stage. Use the player controls below to start playback whenever you are ready.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-zinc-400 font-medium shrink-0">
            <Film className="w-4 h-4 text-[#009B3A]" />
            <span>2 Live Performance Videos</span>
            <span aria-hidden="true">·</span>
            <span>Controls Enabled</span>
          </div>
        </div>

        {/* Dedicated 2-Video Responsive Showcase */}
        <div className="rounded-3xl bg-zinc-950 border border-white/15 shadow-2xl overflow-hidden">
          <HeritageBar height="h-2" />

          <div className="p-4 sm:p-6 lg:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              {LIVE_PERFORMANCE_VIDEOS.map((video) => (
                <article
                  key={video.id}
                  className="rounded-2xl bg-zinc-900/80 border border-white/10 overflow-hidden flex flex-col justify-between shadow-xl hover:border-white/25 transition-colors"
                >
                  {/* Responsive 16:9 Google Drive Preview Player (Autoplay Disabled, Controls Enabled) */}
                  <div className="relative aspect-video w-full bg-black border-b border-white/10">
                    <iframe
                      src={video.previewUrl}
                      title={video.title}
                      allow="fullscreen; encrypted-media; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>

                  {/* Metadata & Direct Fallback */}
                  <div className="p-4 sm:p-5 space-y-3 text-left flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400">
                        <span className={`${video.accentColor} font-bold uppercase tracking-wider`}>
                          {video.label}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Click Play to Watch</span>
                      </div>
                      <h3 className="text-2xl font-headline uppercase tracking-wide text-white">
                        {video.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                        {video.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                      <span className="text-[11px] text-zinc-400">
                        Original video · Fullscreen &amp; volume controls inside player
                      </span>
                      <a
                        href={video.viewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#012169] hover:bg-[#022c8a] text-white border border-blue-400/30 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
                      >
                        <span>Open Video</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#FED100]" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
