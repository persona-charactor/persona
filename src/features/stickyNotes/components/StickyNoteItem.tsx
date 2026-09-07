import React, { useState, useRef, useEffect } from 'react';
import { Check, Trash2, Edit3 } from 'lucide-react';
import type { StickyNote } from '../../../core/types/stickyNote';
import type { PersonaDefinition } from '../../../core/types/persona';

interface StickyNoteItemProps {
  note: StickyNote;
  persona: PersonaDefinition;
  onUpdate: (id: string, updates: Partial<StickyNote>) => void;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

export const StickyNoteItem: React.FC<StickyNoteItemProps> = ({
  note,
  persona,
  onUpdate,
  onToggleComplete,
  onDelete
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(note.title);
  const [editedContent, setEditedContent] = useState(note.content);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isEditing) {
      textareaRef.current?.focus();
    }
  }, [isEditing]);

  const handleSave = () => {
    if (!editedContent.trim()) {
      setIsEditing(false);
      return;
    }
    onUpdate(note.id, {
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

  const rotation = note.rotation ?? 0;
  const accentColor = persona.theme.colors.accent;

  return (
    <div
      className={`
        group relative flex flex-col justify-between
        w-44 sm:w-48 md:w-52 min-h-[130px] p-3.5
        rounded-sm cursor-pointer select-none
        transition-all duration-200 ease-out
        ${note.completed ? 'opacity-65' : 'opacity-95 hover:opacity-100'}
        hover:-translate-y-1.5 hover:rotate-0 hover:z-20
      `}
      style={{
        transform: `rotate(${rotation}deg)`,
        backgroundColor: 'rgba(28, 25, 23, 0.88)',
        borderTop: `3px solid ${accentColor}`,
        boxShadow: '0 8px 24px -4px rgba(0, 0, 0, 0.6), 0 2px 6px rgba(0, 0, 0, 0.4)',
        backdropFilter: 'blur(12px)'
      }}
    >
      {/* Translucent Frosted Tape Strip at Top */}
      <div
        className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-3.5 rounded-xs bg-white/20 shadow-xs pointer-events-none"
        style={{ transform: 'rotate(-1deg)' }}
      />

      {/* Header: Type / Title & Actions */}
      <div className="flex items-center justify-between gap-1 pb-1.5 border-b border-white/10">
        <span
          className="text-[10px] font-mono font-bold tracking-wider uppercase text-[var(--accent)] truncate"
          style={{ color: accentColor }}
        >
          {note.title}
        </span>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          {/* Complete Toggle */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleComplete(note.id);
            }}
            title={note.completed ? 'Mark incomplete' : 'Mark complete'}
            className={`
              w-4 h-4 rounded-xs border flex items-center justify-center transition-colors cursor-pointer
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

      {/* Note Body Content */}
      <div className="py-2 flex-1">
        {isEditing ? (
          <div className="space-y-1.5" onClick={(e) => e.stopPropagation()}>
            <input
              type="text"
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              className="w-full text-[11px] font-mono font-semibold bg-black/40 text-white/90 border border-white/20 rounded px-1.5 py-0.5 outline-none"
              placeholder="Tag..."
              maxLength={24}
            />
            <textarea
              ref={textareaRef}
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full h-16 text-[12px] bg-black/40 text-white/90 border border-white/20 rounded p-1.5 resize-none outline-none font-sans leading-snug"
              placeholder="Note..."
            />
            <div className="flex justify-end gap-1.5 pt-0.5">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="text-[10px] font-mono text-white/60 hover:text-white px-1.5 py-0.5"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="text-[10px] font-mono px-2 py-0.5 rounded font-bold"
                style={{ backgroundColor: accentColor, color: '#000' }}
              >
                Save
              </button>
            </div>
          </div>
        ) : (
          <p
            onClick={() => setIsEditing(true)}
            className={`
              text-[12px] leading-relaxed select-text transition-all
              ${note.completed ? 'line-through text-white/40' : 'text-stone-200 font-medium'}
            `}
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {note.content}
          </p>
        )}
      </div>

      {/* Bottom Corner Paper Fold / Shadow Effect */}
      <div className="flex items-center justify-between text-[9px] font-mono text-white/30 pt-1 border-t border-white/5">
        <span>{note.isDefault ? persona.displayName : 'Personal'}</span>
        {note.completed && <span className="text-emerald-400">DONE</span>}
      </div>
    </div>
  );
};
