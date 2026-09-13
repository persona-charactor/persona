import React, { useState, useMemo } from 'react';
import { Plus } from 'lucide-react';
import type { PersonaDefinition } from '../../../core/types/persona';
import { useStickyNotes } from '../hooks/useStickyNotes';
import { DraggableStickyNote } from './DraggableStickyNote';
import { deriveNoteTheme } from '../utils/noteThemeDeriver';

interface StickyNotesWorkspaceProps {
  persona: PersonaDefinition;
  containerRef: React.RefObject<HTMLElement | null>;
}

export const StickyNotesWorkspace: React.FC<StickyNotesWorkspaceProps> = ({ persona, containerRef }) => {
  const {
    notes,
    addNote,
    updateNote,
    updatePosition,
    toggleComplete,
    deleteNote,
    bringToFront,
    isLoading
  } = useStickyNotes({ currentPersona: persona });

  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('NOTE');
  const [newContent, setNewContent] = useState('');

  const noteTheme = useMemo(() => deriveNoteTheme(persona), [persona]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) return;
    addNote(newTitle, newContent);
    setNewContent('');
    setIsAdding(false);
  };

  if (isLoading && notes.length === 0) {
    return null;
  }

  return (
    <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden select-none">
      {/* All Free-Draggable Sticky Notes */}
      {notes.map((note) => (
        <DraggableStickyNote
          key={note.id}
          note={note}
          persona={persona}
          containerRef={containerRef}
          onUpdatePosition={updatePosition}
          onUpdateContent={updateNote}
          onToggleComplete={toggleComplete}
          onDelete={deleteNote}
          onBringToFront={bringToFront}
        />
      ))}

      {/* Floating Add Note Quick-Trigger (placed safely at lower center) */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 pointer-events-auto z-30">
        {isAdding ? (
          <form
            onSubmit={handleCreate}
            className="w-52 p-3 rounded-sm border shadow-2xl backdrop-blur-md flex flex-col gap-2 transition-all duration-300"
            style={{
              backgroundColor: noteTheme.bgBase,
              border: noteTheme.border,
              borderTop: `2px solid ${noteTheme.accent}`,
              boxShadow: noteTheme.ambientShadow
            }}
          >
            <div className="space-y-1">
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Tag (e.g. MISSION)..."
                className="w-full text-[10px] font-bold bg-transparent outline-none uppercase tracking-wider"
                style={{ color: noteTheme.accent, fontFamily: noteTheme.titleFont }}
                maxLength={20}
                autoFocus
              />
              <textarea
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="Write your note..."
                className="w-full h-14 text-[11px] bg-black/50 text-white/90 p-1.5 rounded outline-none resize-none placeholder:text-white/30 leading-snug"
                style={{ fontFamily: noteTheme.bodyFont }}
              />
            </div>
            <div className="flex items-center justify-end gap-1.5 pt-1 border-t border-white/10">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="text-[9px] font-mono text-white/50 hover:text-white px-2 py-0.5 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="text-[9px] font-mono px-2.5 py-0.5 rounded font-bold cursor-pointer text-black transition-transform active:scale-95"
                style={{ backgroundColor: noteTheme.accent }}
              >
                Stick
              </button>
            </div>
          </form>
        ) : (
          <button
            type="button"
            onClick={() => setIsAdding(true)}
            className="
              flex items-center gap-1.5 px-3 py-1 rounded-full
              bg-black/60 hover:bg-black/80 text-white/70 hover:text-white
              border border-white/15
              text-[10px] font-mono tracking-wider uppercase
              shadow-lg backdrop-blur-md transition-all duration-200 cursor-pointer
            "
            style={{
              borderColor: `${noteTheme.accent}30`
            }}
            title="Create a draggable sticky note"
            aria-label="Create a draggable sticky note"
          >
            <Plus className="w-3 h-3" style={{ color: noteTheme.accent }} />
            <span>+ Note</span>
          </button>
        )}
      </div>
    </div>
  );
};
