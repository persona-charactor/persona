import React, { useState, useEffect } from 'react';
import type { IStorageService } from '../../../core/types/storage';
import type { AIMemoryItem, AISettings } from '../../../core/types/ai';
import { Trash2, Plus, Brain } from 'lucide-react';

interface AIMemorySettingsPanelProps {
  storageService: IStorageService;
}

export const AIMemorySettingsPanel: React.FC<AIMemorySettingsPanelProps> = ({ storageService }) => {
  const [memories, setMemories] = useState<AIMemoryItem[]>([]);
  const [settings, setSettings] = useState<AISettings>({
    enabled: true,
    style: 'balanced',
    voiceEnabled: true,
    memoryEnabled: true,
    provider: 'mock'
  });

  const [newKey, setNewKey] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newType, setNewType] = useState<AIMemoryItem['type']>('preference');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const mems = (await storageService.get('aiMemories')) || [];
    const sett = (await storageService.get('aiSettings')) || {
      enabled: true,
      style: 'balanced',
      voiceEnabled: true,
      memoryEnabled: true,
      provider: 'mock'
    };
    setMemories(mems);
    setSettings(sett);
  };

  const handleToggleMemory = async () => {
    const updated = { ...settings, memoryEnabled: !settings.memoryEnabled };
    setSettings(updated);
    await storageService.set('aiSettings', updated);
  };

  const handleStyleChange = async (style: 'concise' | 'balanced' | 'detailed') => {
    const updated = { ...settings, style };
    setSettings(updated);
    await storageService.set('aiSettings', updated);
  };

  const handleDeleteMemory = async (id: string) => {
    const filtered = memories.filter((m) => m.id !== id);
    setMemories(filtered);
    await storageService.set('aiMemories', filtered);
  };

  const handleClearAll = async () => {
    setMemories([]);
    await storageService.set('aiMemories', []);
  };

  const handleAddMemory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKey.trim() || !newContent.trim()) return;

    const newMem: AIMemoryItem = {
      id: `mem_${Date.now()}`,
      type: newType,
      key: newKey.trim(),
      content: newContent.trim(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const updated = [newMem, ...memories];
    setMemories(updated);
    await storageService.set('aiMemories', updated);
    setNewKey('');
    setNewContent('');
  };

  return (
    <div className="space-y-6 font-sans text-foreground">
      {/* Overview Banner */}
      <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 flex items-start gap-3">
        <Brain className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="text-xs font-semibold text-primary uppercase tracking-wider">
            AI Memory & Privacy Shield
          </h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            AI memories are optional, inspectable, and user-owned. Clearing memories will{' '}
            <strong className="text-foreground">never delete</strong> your goals, daily missions, habits, or progression.
          </p>
        </div>
      </div>

      {/* Settings Toggles */}
      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 rounded-lg bg-card/60 border border-border/40">
          <div>
            <div className="text-xs font-semibold">Enable AI Memory</div>
            <div className="text-[11px] text-muted-foreground">Allows Persona to remember interaction preferences</div>
          </div>
          <button
            type="button"
            onClick={handleToggleMemory}
            className={`w-10 h-5 rounded-full transition-colors relative ${
              settings.memoryEnabled ? 'bg-primary' : 'bg-muted'
            }`}
          >
            <span
              className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                settings.memoryEnabled ? 'translate-x-5' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="p-3 rounded-lg bg-card/60 border border-border/40 space-y-2">
          <div className="text-xs font-semibold">Communication Style</div>
          <div className="flex gap-2">
            {(['concise', 'balanced', 'detailed'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => handleStyleChange(mode)}
                className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-mono capitalize transition ${
                  settings.style === mode
                    ? 'bg-primary text-primary-foreground font-semibold shadow-sm'
                    : 'bg-muted/40 text-muted-foreground hover:text-foreground'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Add Custom Memory */}
      <form onSubmit={handleAddMemory} className="p-4 rounded-xl border border-border/40 bg-card/40 space-y-3">
        <div className="text-xs font-semibold flex items-center gap-1.5">
          <Plus className="w-3.5 h-3.5 text-primary" />
          <span>Add Custom Memory</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <select
            value={newType}
            onChange={(e) => setNewType(e.target.value as any)}
            className="px-2.5 py-1.5 text-xs rounded-lg bg-muted/40 border border-border/50 text-foreground"
          >
            <option value="preference">Preference</option>
            <option value="intention">Intention</option>
            <option value="objective">Objective</option>
            <option value="principle">Principle</option>
            <option value="context">Context</option>
          </select>

          <input
            type="text"
            placeholder="Key (e.g. study_routine)"
            value={newKey}
            onChange={(e) => setNewKey(e.target.value)}
            className="px-2.5 py-1.5 text-xs rounded-lg bg-muted/40 border border-border/50 text-foreground"
          />
        </div>

        <textarea
          placeholder="Content (e.g. Prefers studying early morning focus blocks)"
          value={newContent}
          onChange={(e) => setNewContent(e.target.value)}
          rows={2}
          className="w-full px-2.5 py-1.5 text-xs rounded-lg bg-muted/40 border border-border/50 text-foreground resize-none"
        />

        <button
          type="submit"
          disabled={!newKey.trim() || !newContent.trim()}
          className="py-1.5 px-3 rounded-lg bg-primary text-primary-foreground text-xs font-semibold disabled:opacity-40 hover:opacity-90 transition"
        >
          Save Memory
        </button>
      </form>

      {/* Memory List */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground uppercase font-mono">
            Active User Memories ({memories.length})
          </span>
          {memories.length > 0 && (
            <button
              onClick={handleClearAll}
              className="text-[11px] text-rose-400 hover:text-rose-300 font-mono transition"
            >
              Clear All
            </button>
          )}
        </div>

        {memories.length === 0 ? (
          <div className="p-4 rounded-lg border border-dashed border-border/40 text-center text-xs text-muted-foreground">
            No memories stored. You can add custom preferences or let Persona remember interaction context.
          </div>
        ) : (
          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {memories.map((m) => (
              <div
                key={m.id}
                className="p-3 rounded-lg bg-card/60 border border-border/40 flex items-start justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary font-mono text-[10px] uppercase">
                      {m.type}
                    </span>
                    <span className="font-semibold text-foreground">{m.key}</span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{m.content}</p>
                </div>
                <button
                  onClick={() => handleDeleteMemory(m.id)}
                  className="text-muted-foreground hover:text-rose-400 p-1 transition"
                  title="Delete memory"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
