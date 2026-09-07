import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import type { PersonaDefinition } from '../../../core/types/persona';
import { useStickyNotes } from '../hooks/useStickyNotes';
import { StickyNoteItem } from './StickyNoteItem';

interface StickyNotesContainerProps {
  persona: PersonaDefinition;
}

export const StickyNotesContainer: React.FC<StickyNotesContainerProps> = ({ persona }) => {
  const { notes, addNote, updateNote, toggleComplete, deleteNote, isLoading } = useStickyNotes({
    currentPersona: persona
  });

  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('NOTE');
  const [newContent, setNewContent] = useState('');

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
    <div className="relative z-10 w-full select-none">
      {/* Floating Notes Cluster */}
      <div className="flex flex-wrap items-start justify-center md:justify-start gap-4 sm:gap-6 py-2">
        {notes.map((note) => (
          <StickyNoteItem
            key={note.id}
            note={note}
            persona={persona}
            onUpdate={updateNote}
            onToggleComplete={toggleComplete}
            onDelete={deleteNote}
          />
        ))}

        {/* Add Note Button / Inline Form */}
        {isAdding ? (
          <form
            onSubmit={handleCreate}
            className="w-44 sm:w-48 md:w-52 p-3.5 rounded-sm border-2 border-dashed border-white/20 bg-stone-900/80 backdrop-blur-md flex flex-col justify-between min-h-[130px]"
            style={{ transform: 'rotate(1deg)' }}
          >
            <div className="space-y-1.5">
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Tag (e.g. MISSION)..."
                className="w-full text-[11px] font-mono font-bold bg-transparent text-[var(--accent)] outline-none uppercase"
                style={{ color: persona.theme.colors.accent }}
                maxLength={20}
                autoFocus
              />
              <textarea
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="Write your note..."
                className="w-full h-14 text-[12px] bg-transparent text-white/90 outline-none resize-none placeholder:text-white/30"
              />
            </div>
            <div className="flex items-center justify-end gap-1.5 pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="text-[10px] font-mono text-white/50 hover:text-white px-2 py-0.5 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="text-[10px] font-mono px-2 py-0.5 rounded font-bold cursor-pointer"
                style={{ backgroundColor: persona.theme.colors.accent, color: '#000' }}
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
              flex flex-col items-center justify-center gap-1.5
              w-24 h-24 sm:w-28 sm:h-28 rounded-sm
              border border-dashed border-white/15 hover:border-[var(--accent)]
              text-white/40 hover:text-[var(--accent)] hover:bg-white/5
              transition-all duration-200 cursor-pointer group
            "
            style={{ transform: 'rotate(-1.5deg)' }}
            title="Add sticky note"
          >
            <Plus className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="text-[10px] font-mono uppercase tracking-wider">Add Note</span>
          </button>
        )}
      </div>
    </div>
  );
};
