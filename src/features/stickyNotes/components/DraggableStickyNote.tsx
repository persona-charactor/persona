import React, { useState, useRef, useEffect } from 'react';
import { Check, Trash2, Edit3, GripHorizontal } from 'lucide-react';
import type { StickyNote, StickyNotePosition } from '../../../core/types/stickyNote';
import type { PersonaDefinition } from '../../../core/types/persona';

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
  const [isDragging, setIsDragging] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(note.title);
  const [editedContent, setEditedContent] = useState(note.content);

  // Local dragged position for immediate 60fps responsiveness during drag
  const [dragPos, setDragPos] = useState<StickyNotePosition | null>(null);

  const dragStartRef = useRef<{ startX: number; startY: number; initialXPercent: number; initialYPercent: number } | null>(null);
  const hasMovedRef = useRef<boolean>(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isEditing) {
      textareaRef.current?.focus();
    }
  }, [isEditing]);

  const currentPos = dragPos ?? note.position ?? { xPercent: 50, yPercent: 50 };
  const rotation = note.rotation ?? 0;
  const accentColor = persona.theme.colors.accent;

  // Pointer Down to initiate dragging
  const handlePointerDown = (e: React.PointerEvent) => {
    // Don't drag if clicking buttons or typing in textarea
    const target = e.target as HTMLElement;
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.closest('button')) {
      return;
    }

    e.preventDefault();
    e.stopPropagation();

    onBringToFront(note.id);

    dragStartRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      initialXPercent: currentPos.xPercent,
      initialYPercent: currentPos.yPercent
    };
    hasMovedRef.current = false;
    setIsDragging(true);

    // Attach global window listeners for smooth drag even outside note bounds
    const handlePointerMove = (moveEvent: PointerEvent) => {
      if (!dragStartRef.current || !containerRef.current) return;

      const deltaX = moveEvent.clientX - dragStartRef.current.startX;
      const deltaY = moveEvent.clientY - dragStartRef.current.startY;

      if (Math.abs(deltaX) > 3 || Math.abs(deltaY) > 3) {
        hasMovedRef.current = true;
      }

      const rect = containerRef.current.getBoundingClientRect();
      const deltaXPercent = (deltaX / rect.width) * 100;
      const deltaYPercent = (deltaY / rect.height) * 100;

      // Clamp percentage so notes stay 100% inside visible bounds
      const nextX = Math.min(88, Math.max(8, dragStartRef.current.initialXPercent + deltaXPercent));
      const nextY = Math.min(86, Math.max(8, dragStartRef.current.initialYPercent + deltaYPercent));

      setDragPos({ xPercent: nextX, yPercent: nextY });
    };

    const handlePointerUp = (upEvent: PointerEvent) => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);

      setIsDragging(false);

      if (hasMovedRef.current && dragStartRef.current && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const deltaX = upEvent.clientX - dragStartRef.current.startX;
        const deltaY = upEvent.clientY - dragStartRef.current.startY;
        const deltaXPercent = (deltaX / rect.width) * 100;
        const deltaYPercent = (deltaY / rect.height) * 100;

        const finalX = Math.min(88, Math.max(8, dragStartRef.current.initialXPercent + deltaXPercent));
        const finalY = Math.min(86, Math.max(8, dragStartRef.current.initialYPercent + deltaYPercent));

        onUpdatePosition(note.id, { xPercent: finalX, yPercent: finalY });
      }

      dragStartRef.current = null;
      setDragPos(null);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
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
      onPointerDown={handlePointerDown}
      className={`
        absolute flex flex-col justify-between
        w-44 sm:w-48 md:w-52 min-h-[125px] p-3
        rounded-sm select-none pointer-events-auto
        touch-none transition-shadow duration-150
        ${isDragging ? 'cursor-grabbing shadow-2xl scale-[1.04]' : 'cursor-grab shadow-lg hover:shadow-xl'}
        ${note.completed ? 'opacity-70' : 'opacity-95'}
      `}
      style={{
        left: `${currentPos.xPercent}%`,
        top: `${currentPos.yPercent}%`,
        transform: `translate(-50%, -50%) rotate(${isDragging ? 0 : rotation}deg)`,
        zIndex: isDragging ? 999 : (note.zIndex ?? 20),
        backgroundColor: 'rgba(28, 25, 23, 0.92)',
        borderTop: `3px solid ${accentColor}`,
        boxShadow: isDragging
          ? `0 20px 40px -8px rgba(0,0,0,0.8), 0 0 20px ${accentColor}40`
          : '0 8px 24px -4px rgba(0, 0, 0, 0.6), 0 2px 6px rgba(0, 0, 0, 0.4)',
        backdropFilter: 'blur(16px)'
      }}
    >
      {/* Tape Strip Handle at Top */}
      <div
        className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-3.5 rounded-xs bg-white/20 shadow-xs pointer-events-none flex items-center justify-center"
        style={{ transform: 'rotate(-0.8deg)' }}
      >
        <GripHorizontal className="w-3 h-3 text-white/40" />
      </div>

      {/* Header: Title & Quick Actions */}
      <div className="flex items-center justify-between gap-1 pb-1 border-b border-white/10">
        <span
          className="text-[10px] font-mono font-bold tracking-wider uppercase truncate"
          style={{ color: accentColor }}
        >
          {note.title}
        </span>

        <div className="flex items-center gap-1">
          {/* Complete Toggle */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleComplete(note.id);
            }}
            title={note.completed ? 'Mark incomplete' : 'Mark complete'}
            className={`
              w-3.5 h-3.5 rounded-xs border flex items-center justify-center transition-colors cursor-pointer
              ${note.completed ? 'bg-[var(--accent)] border-[var(--accent)] text-black' : 'border-white/30 hover:border-white/70 text-transparent'}
            `}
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
            className="p-0.5 text-white/40 hover:text-red-400 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Note Content */}
      <div className="py-1.5 flex-1">
        {isEditing ? (
          <div className="space-y-1" onPointerDown={(e) => e.stopPropagation()}>
            <input
              type="text"
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              className="w-full text-[10px] font-mono font-semibold bg-black/50 text-white border border-white/20 rounded px-1.5 py-0.5 outline-none"
              placeholder="Tag..."
              maxLength={20}
            />
            <textarea
              ref={textareaRef}
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full h-14 text-[11px] bg-black/50 text-white border border-white/20 rounded p-1.5 resize-none outline-none font-sans leading-snug"
              placeholder="Note text..."
            />
            <div className="flex justify-end gap-1 pt-0.5">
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
                className="text-[9px] font-mono px-2 py-0.5 rounded font-bold cursor-pointer"
                style={{ backgroundColor: accentColor, color: '#000' }}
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
              text-[11px] leading-relaxed select-text transition-all
              ${note.completed ? 'line-through text-white/40' : 'text-stone-200 font-medium'}
            `}
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {note.content}
          </p>
        )}
      </div>

      {/* Bottom Tag */}
      <div className="flex items-center justify-between text-[8px] font-mono text-white/30 pt-0.5 border-t border-white/5">
        <span>{note.isDefault ? persona.displayName : 'Personal'}</span>
        {note.completed && <span className="text-emerald-400">DONE</span>}
      </div>
    </div>
  );
};
