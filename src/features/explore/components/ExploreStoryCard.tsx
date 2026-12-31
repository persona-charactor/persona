import React, { useState } from 'react';
import { Clock, ExternalLink, Star, MessageSquare } from 'lucide-react';
import type { ExploreStory } from '../types/explore';

interface ExploreStoryCardProps {
  story: ExploreStory;
}

export const ExploreStoryCard: React.FC<ExploreStoryCardProps> = ({ story }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleCardClick = () => {
    if (story.sourceUrl) {
      window.open(story.sourceUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <article
      onClick={handleCardClick}
      className="group relative flex flex-col rounded-2xl border border-[var(--border-subtle)] bg-white/[0.02] hover:bg-white/[0.06] transition-all duration-200 overflow-hidden shadow-sm hover:shadow-md hover:border-white/20 cursor-pointer text-left select-none"
      style={{ backdropFilter: 'blur(12px)' }}
    >
      {/* Thumbnail Image Container */}
      {story.imageUrl && !imageError && (
        <div className="relative w-full h-36 sm:h-40 overflow-hidden bg-black/20">
          {!imageLoaded && (
            <div className="absolute inset-0 bg-white/5 animate-pulse" />
          )}
          <img
            referrerPolicy="no-referrer" src={story.imageUrl}
            alt={story.title}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70" />

          {/* Category Tag overlay on image */}
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
            <span
              className="px-2 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-wider font-semibold shadow-sm border"
              style={{
                backgroundColor: 'rgba(11, 12, 16, 0.75)',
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
          </div>
        </div>
      )}

      {/* Card Content */}
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-2.5">
        <div className="space-y-1.5">
          {(!story.imageUrl || imageError) && (
            <div className="flex items-center gap-1.5 mb-1">
              <span
                className="inline-block px-2 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-wider font-semibold border"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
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
            </div>
          )}

          <h4
            className="text-[13px] sm:text-sm font-medium leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors line-clamp-2"
            style={{ fontFamily: 'var(--font-heading, inherit)' }}
          >
            {story.title}
          </h4>

          <p className="text-[11px] sm:text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2">
            {story.summary}
          </p>

          {/* Metrics telemetry (GitHub stars, language, HN points, Wikipedia Year) */}
          {story.metrics && (
            <div className="flex items-center gap-2 pt-1 text-[10px] font-mono text-[var(--text-muted)]">
              {typeof story.metrics.stars === 'number' && (
                <span className="flex items-center gap-1 text-amber-300/80">
                  <Star className="w-2.5 h-2.5 fill-amber-300/80" />
                  <span>{story.metrics.stars.toLocaleString()}</span>
                </span>
              )}
              {story.metrics.language && (
                <span className="px-1.5 py-0.2 rounded bg-white/5 border border-white/10 text-[var(--text-secondary)]">
                  {story.metrics.language}
                </span>
              )}
              {typeof story.metrics.points === 'number' && (
                <span>{story.metrics.points} pts</span>
              )}
              {typeof story.metrics.comments === 'number' && (
                <span className="flex items-center gap-0.5">
                  <MessageSquare className="w-2.5 h-2.5 opacity-60" />
                  <span>{story.metrics.comments}</span>
                </span>
              )}
              {typeof story.metrics.year === 'number' && (
                <span className="text-[var(--accent)]">Year {story.metrics.year}</span>
              )}
            </div>
          )}
        </div>

        {/* Card Footer: Metadata (Source, relative time, read time) */}
        <div className="pt-2 border-t border-[var(--border-subtle)]/60 flex items-center justify-between text-[10px] font-mono text-[var(--text-muted)]">
          <div className="flex items-center gap-1.5 truncate max-w-[65%]">
            <span className="truncate font-semibold text-[var(--text-secondary)] group-hover:text-white transition-colors">
              {story.source}
            </span>
            <span className="opacity-40">•</span>
            <span title={story.publishedAt ? new Date(story.publishedAt).toLocaleString() : undefined}>{story.publishedRelative}</span>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 opacity-60" />
              <span>{story.readingTimeMinutes}m</span>
            </span>

            <a
              href={story.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`Open original article on ${story.source}`}
              className="w-5 h-5 rounded flex items-center justify-center text-[var(--text-muted)] hover:text-white hover:bg-white/10 transition-colors"
            >
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};
