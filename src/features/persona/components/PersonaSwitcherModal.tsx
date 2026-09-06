import React, { useEffect } from 'react';
import { X, Compass } from 'lucide-react';
import { usePersona } from '../context/PersonaContext';
import { PersonaCard } from './PersonaCard';

interface PersonaSwitcherModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PersonaSwitcherModal: React.FC<PersonaSwitcherModalProps> = ({
  isOpen,
  onClose
}) => {
  const { currentPersona, availablePersonas, setPersonaId } = usePersona();

  // Keyboard accessibility: Close on Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSelectPersona = async (id: string) => {
    await setPersonaId(id);
    // Smooth transition before closing
    setTimeout(() => {
      onClose();
    }, 180);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 animate-in fade-in duration-200">
      {/* Backdrop Scrim */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Window */}
      <div
        className="relative z-10 max-w-5xl w-full max-h-[90vh] overflow-y-auto rounded-3xl p-6 md:p-8 space-y-6 transition-all duration-300 shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-primary)',
          borderColor: 'var(--border-subtle)',
          borderWidth: '1px',
          borderStyle: 'solid',
          boxShadow: '0 25px 60px -15px var(--accent-glow)'
        }}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between border-b border-[var(--border-subtle)] pb-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent)] uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5" /> Mindset Selection
            </div>
            <h2 className="text-2xl font-light tracking-tight text-[var(--text-primary)]">
              Choose Your Alter Ego
            </h2>
            <p className="text-xs text-[var(--text-secondary)] max-w-lg">
              Each persona reshapes your atmospheric environment, operational principles,
              and daily mission directives.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close persona switcher"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Persona Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          {availablePersonas.map((persona) => (
            <PersonaCard
              key={persona.id}
              persona={persona}
              isActive={persona.id === currentPersona.id}
              onSelect={handleSelectPersona}
            />
          ))}
        </div>

        {/* Modal Footer Note */}
        <div className="pt-2 text-center text-[11px] font-mono text-[var(--text-muted)]">
          Press <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">Esc</kbd> to exit • Switching updates your command center instantly
        </div>
      </div>
    </div>
  );
};
