import React, { useState } from 'react';
import { ExternalLink, Clock, Sparkles, User, Star } from 'lucide-react';
import type { ExploreStory } from '../types/explore';

interface ExploreFeaturedCardProps {
  story: ExploreStory;
}

export const ExploreFeaturedCard: React.FC<ExploreFeaturedCardProps> = ({ story }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleCardClick = () => {
    if (story.sourceUrl) {
      window.open(story.sourceUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div
      onClick={handleCardClick}
      className="group relative w-full rounded-2xl border border-[var(--border-subtle)] bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-300 overflow-hidden shadow-lg hover:shadow-xl hover:border-white/20 cursor-pointer text-left select-none"
      style={{ backdropFilter: 'blur(16px)' }}
    >
      <div className="flex flex-col md:flex-row items-stretch min-h-[220px]">
        {/* Left/Top Media Hero */}
        {story.imageUrl && (
          <div className="relative w-full md:w-[45%] h-48 md:h-auto overflow-hidden bg-black/30 flex-shrink-0">
            {!imageLoaded && (
              <div className="absolute inset-0 bg-white/5 animate-pulse" />
            )}
            <img
              referrerPolicy="no-referrer" src={story.imageUrl}
              alt={story.title}
              loading="lazy"
              onLoad={() => setImageLoaded(true)}
              className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/70 via-black/20 to-transparent" />

            {/* Featured Badge */}
            <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono uppercase tracking-wider font-semibold border shadow-md bg-black/70 border-white/10 text-[var(--accent)]">
              <Sparkles className="w-3 h-3" />
              <span>TOP STORY</span>
            </div>
          </div>
        )}

        {/* Right Content Area */}
        <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-3">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[10px] font-mono">
              <span
                className="px-2 py-0.5 rounded uppercase font-semibold tracking-wider border"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--accent)'
                }}
              >
                {story.categoryId.replace('-', ' ')}
              </span>

              {story.isCached && (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-mono uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Cached
                </span>
              )}

              {story.author && (
                <span className="flex items-center gap-1 text-[var(--text-muted)] truncate max-w-[200px]">
                  <User className="w-3 h-3 opacity-60 flex-shrink-0" />
                  <span className="truncate">{story.author}</span>
                </span>
              )}
            </div>

            <h3
              className="text-base sm:text-lg md:text-xl font-semibold leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors"
              style={{ fontFamily: 'var(--font-heading, inherit)' }}
            >
              {story.title}
            </h3>

            <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed line-clamp-3">
              {story.summary}
            </p>

            {/* Metrics */}
            {story.metrics && (
              <div className="flex items-center gap-2 pt-1 text-[10px] font-mono text-[var(--text-muted)]">
                {typeof story.metrics.stars === 'number' && (
                  <span className="flex items-center gap-1 text-amber-300/80">
                    <Star className="w-2.5 h-2.5 fill-amber-300/80" />
                    <span>{story.metrics.stars.toLocaleString()} stars</span>
                  </span>
                )}
                {story.metrics.language && (
                  <span className="px-1.5 py-0.2 rounded bg-white/5 border border-white/10 text-[var(--text-secondary)]">
                    {story.metrics.language}
                  </span>
                )}
                {typeof story.metrics.points === 'number' && (
                  <span>{story.metrics.points} points</span>
                )}
                {typeof story.metrics.year === 'number' && (
                  <span className="text-[var(--accent)]">Year {story.metrics.year}</span>
                )}
              </div>
            )}
          </div>

          {/* Footer CTA & Metadata */}
          <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-[var(--text-primary)]">{story.source}</span>
              <span className="opacity-40">•</span>
              <span title={story.publishedAt ? new Date(story.publishedAt).toLocaleString() : undefined}>{story.publishedRelative}</span>
              <span className="opacity-40">•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 opacity-60" />
                <span>{story.readingTimeMinutes} min read</span>
              </span>
            </div>

            <a
              href={story.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-medium text-xs text-[var(--text-primary)] hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all cursor-pointer shadow-sm hover:border-[var(--accent)]"
            >
              <span>Read Original</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
