import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { Check, Trash2, Edit3 } from 'lucide-react';
import type { StickyNote, StickyNotePosition } from '../../../core/types/stickyNote';
import type { PersonaDefinition } from '../../../core/types/persona';
import { deriveNoteTheme } from '../utils/noteThemeDeriver';
import { NoteFastener } from './NoteFastener';
import { NoteWatermark } from './NoteWatermark';

interface DraggableStickyNoteProps {
  note: StickyNote;
  persona: PersonaDefinition;
  containerRef: React.RefObject<HTMLElement | null>;
  onUpdatePosition: (id: string, newPos: StickyNotePosition) => void;
  onUpdateContent: (id: string, updates: Partial<StickyNote>) => void;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onBringToFront: (id: string) => void;
}

const SAFE_MARGIN = 12;

export const DraggableStickyNote: React.FC<DraggableStickyNoteProps> = ({
  note,
  persona,
  containerRef,
  onUpdatePosition,
  onUpdateContent,
  onToggleComplete,
  onDelete,
  onBringToFront
}) => {
  const noteRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(note.title);
  const [editedContent, setEditedContent] = useState(note.content);

  // Synchronize local title and content when props change externally (e.g. character switch)
  useEffect(() => {
    if (!isEditing) {
      setEditedTitle(note.title);
      setEditedContent(note.content);
    }
  }, [note.title, note.content, isEditing]);

  // Local drag coordinates for butter-smooth 60fps movement without storage thrash
  const [dragPos, setDragPos] = useState<StickyNotePosition | null>(null);

  // Drag tracking refs
  const isPointerDownRef = useRef<boolean>(false);
  const pointerOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const hasMovedRef = useRef<boolean>(false);
  const lastClampedPosRef = useRef<StickyNotePosition | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Dynamically derive the character-specific note theme
  const noteTheme = useMemo(() => deriveNoteTheme(persona), [persona]);

  useEffect(() => {
    if (isEditing) {
      textareaRef.current?.focus();
    }
  }, [isEditing]);

  const currentPos = dragPos ?? note.position ?? { xPercent: 4, yPercent: 42 };
  const rotation = note.rotation ?? -1.5;

  // Responsive correction on viewport resize: ensure note never gets pushed outside bounds
  const checkAndClampPosition = useCallback(() => {
    if (!noteRef.current || !containerRef.current) return;
    const noteRect = noteRef.current.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();

    const maxLeftPx = Math.max(SAFE_MARGIN, containerRect.width - noteRect.width - SAFE_MARGIN);
    const maxTopPx = Math.max(SAFE_MARGIN, containerRect.height - noteRect.height - SAFE_MARGIN);

    const currentLeftPx = (currentPos.xPercent / 100) * containerRect.width;
    const currentTopPx = (currentPos.yPercent / 100) * containerRect.height;

    let needsAdjustment = false;
    let clampedX = currentPos.xPercent;
    let clampedY = currentPos.yPercent;

    if (currentLeftPx > maxLeftPx) {
      clampedX = (maxLeftPx / containerRect.width) * 100;
      needsAdjustment = true;
    }
    if (currentTopPx > maxTopPx) {
      clampedY = (maxTopPx / containerRect.height) * 100;
      needsAdjustment = true;
    }

    if (needsAdjustment) {
      onUpdatePosition(note.id, { xPercent: clampedX, yPercent: clampedY });
    }
  }, [containerRef, currentPos, note.id, onUpdatePosition]);

  useEffect(() => {
    window.addEventListener('resize', checkAndClampPosition);
    return () => window.removeEventListener('resize', checkAndClampPosition);
  }, [checkAndClampPosition]);

  // Pointer Down: calculate exact cursor offset from note top-left corner
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (
      target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      target.closest('button') ||
      target.closest('input') ||
      target.closest('textarea')
    ) {
      return;
    }

    if (!noteRef.current || !containerRef.current) return;

    e.preventDefault();
    e.stopPropagation();

    // Bring note to front visually and in stacking context
    onBringToFront(note.id);

    const noteRect = noteRef.current.getBoundingClientRect();

    // Preserve the pointer's relative position inside the note to prevent any jumping
    pointerOffsetRef.current = {
      x: e.clientX - noteRect.left,
      y: e.clientY - noteRect.top
    };

    isPointerDownRef.current = true;
    hasMovedRef.current = false;
    setIsDragging(true);

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Fallback if browser doesn't support capture on this element
    }
  };

  // Pointer Move: smooth 60fps tracking with boundary clamping
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDownRef.current || !noteRef.current || !containerRef.current) return;

    const noteRect = noteRef.current.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();

    // Calculate candidate top-left position in pixels
    const targetLeftPx = e.clientX - pointerOffsetRef.current.x - containerRect.left;
    const targetTopPx = e.clientY - pointerOffsetRef.current.y - containerRect.top;

    // Enforce safe drag boundaries: note stays fully visible inside container
    const minLeftPx = SAFE_MARGIN;
    const maxLeftPx = Math.max(minLeftPx, containerRect.width - noteRect.width - SAFE_MARGIN);
    const minTopPx = SAFE_MARGIN;
    const maxTopPx = Math.max(minTopPx, containerRect.height - noteRect.height - SAFE_MARGIN);

    const clampedLeftPx = Math.max(minLeftPx, Math.min(maxLeftPx, targetLeftPx));
    const clampedTopPx = Math.max(minTopPx, Math.min(maxTopPx, targetTopPx));

    const xPercent = (clampedLeftPx / containerRect.width) * 100;
    const yPercent = (clampedTopPx / containerRect.height) * 100;

    hasMovedRef.current = true;
    const newPos = { xPercent, yPercent };
    lastClampedPosRef.current = newPos;
    setDragPos(newPos);
  };

  // Pointer Up: end drag and persist position to Chrome storage
  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDownRef.current) return;

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release capture errors
    }

    isPointerDownRef.current = false;
    setIsDragging(false);

    if (hasMovedRef.current && lastClampedPosRef.current) {
      onUpdatePosition(note.id, lastClampedPosRef.current);
    }

    setDragPos(null);
    lastClampedPosRef.current = null;
  };

  const handlePointerCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    handlePointerUp(e);
  };

  const handleSave = () => {
    if (!editedContent.trim()) {
      setIsEditing(false);
      return;
    }
    onUpdateContent(note.id, {
      title: editedTitle.trim() || note.title,
      content: editedContent.trim()
    });
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleSave();
    } else if (e.key === 'Escape') {
      setEditedTitle(note.title);
      setEditedContent(note.content);
      setIsEditing(false);
    }
  };

  return (
    <div
      ref={noteRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      className={`
        group absolute flex flex-col justify-between
        w-48 sm:w-52 md:w-56 min-h-[135px] p-3.5
        rounded-sm pointer-events-auto
        touch-none overflow-hidden
        ${isDragging ? 'cursor-grabbing scale-[1.015]' : 'cursor-grab'}
        ${note.completed ? 'opacity-80' : 'opacity-95'}
        ${isDragging ? 'select-none' : ''}
      `}
      style={{
        left: `${currentPos.xPercent}%`,
        top: `${currentPos.yPercent}%`,
        transform: `rotate(${rotation}deg)`,
        zIndex: isDragging ? 999 : (note.zIndex ?? 30),
        backgroundColor: noteTheme.bgBase,
        backgroundImage: noteTheme.bgGradient,
        border: noteTheme.border,
        borderTop: `2.5px solid ${noteTheme.accent}`,
        boxShadow: isDragging
          ? noteTheme.dragShadow
          : `${noteTheme.ambientShadow}, inset 0 1px 0 0 rgba(255, 255, 255, 0.08)`,
        backdropFilter: 'blur(16px)',
        transition: isDragging
          ? 'box-shadow 150ms ease, transform 150ms ease'
          : 'background-color 300ms ease, border-color 300ms ease, box-shadow 300ms ease, transform 150ms ease'
      }}
    >
      {/* Tactile Fastener / Clip at Top */}
      <NoteFastener type={noteTheme.fastenerType} accentColor={noteTheme.accent} />

      {/* Subtle Character Motif Watermark in Background */}
      <NoteWatermark
        type={noteTheme.watermarkType}
        accentColor={noteTheme.accent}
        initial={persona.displayName}
      />

      {/* Header: Title Tag & Controls */}
      <div className="relative z-10 flex items-center justify-between gap-1 pb-1.5 border-b border-white/10">
        <div className="flex items-center gap-1.5 min-w-0 pr-1">
          <span
            className={`text-[10px] font-bold uppercase truncate ${noteTheme.titleTracking}`}
            style={{ color: noteTheme.accent, fontFamily: noteTheme.titleFont }}
          >
            {note.title}
          </span>
          <span
            className="hidden sm:inline-block text-[7.5px] font-mono tracking-wider px-1 py-0.2 rounded-xs bg-white/5 border border-white/10 text-white/40 uppercase truncate"
            title={noteTheme.name}
          >
            {noteTheme.badgeLabel}
          </span>
        </div>

        {/* Minimal Controls */}
        <div className="flex items-center gap-1 opacity-70 group-hover:opacity-100 transition-opacity duration-150">
          {/* Complete Toggle */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleComplete(note.id);
            }}
            title={note.completed ? 'Mark incomplete' : 'Mark complete'}
            aria-label={note.completed ? 'Mark incomplete' : 'Mark complete'}
            className={`
              w-3.5 h-3.5 rounded-xs border flex items-center justify-center transition-colors cursor-pointer
              ${note.completed ? 'text-black' : 'border-white/30 hover:border-white/70 text-transparent'}
            `}
            style={
              note.completed
                ? { backgroundColor: noteTheme.accent, borderColor: noteTheme.accent }
                : undefined
            }
          >
            <Check className="w-2.5 h-2.5" strokeWidth={3} />
          </button>

          {/* Edit Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsEditing(true);
            }}
            title="Edit note"
            aria-label="Edit note"
            className="p-0.5 text-white/50 hover:text-white transition-colors cursor-pointer"
          >
            <Edit3 className="w-3 h-3" />
          </button>

          {/* Delete Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(note.id);
            }}
            title="Delete note"
            aria-label="Delete note"
            className="p-0.5 text-white/40 hover:text-red-400 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Note Content Area */}
      <div className="relative z-10 py-2 flex-1">
        {isEditing ? (
          <div className="space-y-1.5" onPointerDown={(e) => e.stopPropagation()}>
            <input
              type="text"
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              className="w-full text-[10px] font-mono font-semibold bg-black/60 text-white border border-white/20 rounded px-1.5 py-0.5 outline-none"
              placeholder="Tag (e.g. MISSION)..."
              maxLength={20}
            />
            <textarea
              ref={textareaRef}
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full h-16 text-[11px] bg-black/60 text-white border border-white/20 rounded p-1.5 resize-none outline-none leading-snug"
              style={{ fontFamily: noteTheme.bodyFont }}
              placeholder="Note text..."
            />
            <div className="flex justify-end gap-1.5 pt-0.5">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="text-[9px] font-mono text-white/50 hover:text-white px-1.5 py-0.5 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="text-[9px] font-mono px-2 py-0.5 rounded font-bold cursor-pointer text-black"
                style={{ backgroundColor: noteTheme.accent }}
              >
                Save
              </button>
            </div>
          </div>
        ) : (
          <p
            onClick={() => {
              if (!hasMovedRef.current) setIsEditing(true);
            }}
            className={`
              text-[11px] sm:text-[12px] leading-relaxed select-text transition-all
              ${note.completed ? 'line-through text-white/40' : 'font-medium'}
            `}
            style={{
              fontFamily: noteTheme.bodyFont,
              color: note.completed ? undefined : noteTheme.textColor,
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.6)'
            }}
          >
            {note.content}
          </p>
        )}
      </div>

      {/* Footer Tag */}
      <div className="relative z-10 flex items-center justify-between text-[8px] font-mono text-white/35 pt-1 border-t border-white/5">
        <span className="truncate max-w-[110px]" style={{ color: noteTheme.textMutedColor }}>
          {note.isDefault ? persona.displayName : 'Personal'}
        </span>
        {note.completed ? (
          <span className="text-emerald-400 font-semibold tracking-wider">DONE</span>
        ) : (
          <span className="text-white/20 tracking-wider">NOTE</span>
        )}
      </div>
    </div>
  );
};
