import React, { useState, useEffect } from 'react';
import { X, Plus, Globe } from 'lucide-react';

interface AddQuickLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (title: string, url: string) => Promise<void>;
}

export const AddQuickLinkModal: React.FC<AddQuickLinkModalProps> = ({
  isOpen,
  onClose,
  onAdd
}) => {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setTitle('');
      setUrl('');
      setIsSubmitting(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setIsSubmitting(true);
    try {
      await onAdd(title, url);
      onClose();
    } catch (err) {
      console.error('Failed to add quick link:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-150 select-none">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div
        className="relative z-10 max-w-sm w-full rounded-2xl p-6 space-y-5 shadow-2xl border border-[var(--border-subtle)] transition-all"
        style={{ backgroundColor: 'var(--bg-primary)' }}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-black"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <Globe className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-semibold tracking-tight text-[var(--text-primary)]">
              Add Shortcut
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-[var(--text-secondary)]">Name</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. GitHub"
              autoFocus
              className="w-full px-3 py-2 rounded-xl text-sm bg-white/5 border border-[var(--border-subtle)] focus:border-[var(--border-focus)] focus:outline-none text-[var(--text-primary)] transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-[var(--text-secondary)]">URL</label>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="e.g. github.com"
              required
              className="w-full px-3 py-2 rounded-xl text-sm bg-white/5 border border-[var(--border-subtle)] focus:border-[var(--border-focus)] focus:outline-none text-[var(--text-primary)] transition-all"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-xl text-xs font-mono text-[var(--text-secondary)] hover:bg-white/5 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!url.trim() || isSubmitting}
              className="px-4 py-1.5 rounded-xl text-xs font-mono font-medium text-black transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <Plus className="w-3.5 h-3.5" />
              Save Shortcut
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
