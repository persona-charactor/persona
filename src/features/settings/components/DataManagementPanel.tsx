import React, { useState, useRef } from 'react';
import {
  Download,
  Upload,
  AlertTriangle,
  Check,
  User,
  Edit2,
  FileCheck,
  Shield
} from 'lucide-react';
import { getDataManager } from '../../../core/profile/dataManager';
import { usePreferences } from '../hooks/usePreferences';
import { usePersona } from '../../persona';
import type { ImportPreviewSummary } from '../../../core/types/profile';

export const DataManagementPanel: React.FC = () => {
  const { profile, updateProfile, resetAllPreferences } = usePreferences();
  const { currentPersona } = usePersona();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [showConfirmResetAll, setShowConfirmResetAll] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // Moniker inline edit state
  const [isEditingMoniker, setIsEditingMoniker] = useState(false);
  const [monikerInput, setMonikerInput] = useState(profile.displayName || 'Operative');

  // Import Preview State (Task 14 & 15)
  const [importPreview, setImportPreview] = useState<ImportPreviewSummary | null>(null);
  const [pendingImportJson, setPendingImportJson] = useState<string | null>(null);

  const dataManager = getDataManager();

  const handleSaveMoniker = async () => {
    const trimmed = monikerInput.trim().slice(0, 32);
    if (!trimmed) return;
    await updateProfile({ displayName: trimmed });
    setIsEditingMoniker(false);
    setStatusMessage({ type: 'success', text: `Identity moniker updated to "${trimmed}".` });
  };

  const handleExport = async () => {
    try {
      setIsProcessing(true);
      const data = await dataManager.exportUserData();
      dataManager.downloadExportFile(data);
      setStatusMessage({ type: 'success', text: 'Backup exported successfully.' });
    } catch (err) {
      console.error('Export failed:', err);
      setStatusMessage({ type: 'error', text: 'Failed to export backup data.' });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    setStatusMessage(null);

    const reader = new FileReader();
    reader.onload = (event) => {
      const rawText = event.target?.result as string;
      try {
        const preview = dataManager.previewImport(rawText);
        if (preview.isValid) {
          setImportPreview(preview);
          setPendingImportJson(rawText);
        } else {
          setStatusMessage({ type: 'error', text: preview.error || 'Invalid backup format.' });
        }
      } catch (err) {
        console.error('Preview error:', err);
        setStatusMessage({ type: 'error', text: 'Failed to inspect backup file.' });
      } finally {
        setIsProcessing(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };

    reader.onerror = () => {
      setStatusMessage({ type: 'error', text: 'Failed to read backup file.' });
      setIsProcessing(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    };

    reader.readAsText(file);
  };

  const handleConfirmImport = async () => {
    if (!pendingImportJson) return;

    try {
      setIsProcessing(true);
      const result = await dataManager.applyImport(pendingImportJson);
      if (result.success) {
        setImportPreview(null);
        setPendingImportJson(null);
        setStatusMessage({ type: 'success', text: 'Persona profile successfully restored. Synchronizing...' });
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      } else {
        setStatusMessage({ type: 'error', text: result.error || 'Failed to apply import.' });
      }
    } catch (err) {
      console.error('Import apply error:', err);
      setStatusMessage({ type: 'error', text: 'Failed to apply imported profile.' });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCancelImport = () => {
    setImportPreview(null);
    setPendingImportJson(null);
  };

  const handleResetPreferences = async () => {
    await resetAllPreferences();
    setStatusMessage({ type: 'success', text: 'Visual and dashboard preferences reset to default values.' });
  };

  const handleResetDirectives = async () => {
    await dataManager.resetDirectivesOnly();
    setStatusMessage({ type: 'success', text: 'Daily directives reset to initial presets.' });
  };

  const handleResetProgression = async () => {
    await dataManager.resetProgressionOnly();
    setStatusMessage({ type: 'success', text: 'Progression reset: Level 1, 0 XP.' });
  };

  const handleDeleteProfile = async () => {
    await dataManager.deleteLocalProfile();
    setShowConfirmResetAll(false);
    window.location.reload();
  };

  const formattedDate = new Date(profile.createdAt).toLocaleDateString(undefined, {
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="space-y-6 select-none">
      {/* Local Profile Overview */}
      <div className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-white/5 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-black"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <User className="w-4 h-4" />
            </div>
            <div>
              {isEditingMoniker ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={monikerInput}
                    onChange={(e) => setMonikerInput(e.target.value)}
                    className="px-2 py-1 text-xs font-semibold rounded bg-white/10 text-white border border-white/20 focus:outline-none focus:border-[var(--accent)]"
                    maxLength={32}
                  />
                  <button
                    type="button"
                    onClick={handleSaveMoniker}
                    className="px-2 py-1 text-[11px] font-mono rounded bg-[var(--accent)] text-black font-semibold cursor-pointer"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMonikerInput(profile.displayName);
                      setIsEditingMoniker(false);
                    }}
                    className="px-2 py-1 text-[11px] font-mono rounded bg-white/10 text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-semibold text-[var(--text-primary)]">
                    {profile.displayName || 'Operative'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsEditingMoniker(true)}
                    className="text-[var(--text-muted)] hover:text-white p-0.5 cursor-pointer"
                    title="Edit Moniker"
                  >
                    <Edit2 className="w-3 h-3" />
                  </button>
                </div>
              )}
              <p className="text-[10px] font-mono text-[var(--text-muted)]">
                Local ID: {profile.id.slice(0, 16)}...
              </p>
            </div>
          </div>

          <div className="text-right">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium tracking-wider uppercase border border-[var(--border-subtle)] text-[var(--accent)] bg-white/5">
              {profile.tier} Client
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[11px] font-mono pt-2 border-t border-[var(--border-subtle)] text-[var(--text-muted)]">
          <div>
            <span className="opacity-75">Active Mindset:</span>{' '}
            <span className="text-[var(--text-primary)] font-medium">{currentPersona.displayName}</span>
          </div>
          <div className="text-right">
            <span className="opacity-75">Created:</span>{' '}
            <span className="text-[var(--text-primary)] font-medium">{formattedDate}</span>
          </div>
        </div>

        <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.02] border border-[var(--border-subtle)] text-[11px]">
          <div className="flex items-center gap-2 text-[var(--text-muted)]">
            <Shield className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>Storage Mode: Local-first & Private</span>
          </div>
          <span className="text-[10px] font-mono text-[var(--text-muted)] bg-white/5 px-2 py-0.5 rounded-full">
            Cloud Sync: Phase 8
          </span>
        </div>
      </div>

      {/* Status Feedback Toast */}
      {statusMessage && (
        <div
          className={`flex items-center gap-2 p-3 rounded-xl text-xs font-mono border animate-in fade-in duration-150 ${
            statusMessage.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
              : 'bg-red-500/10 border-red-500/20 text-red-300'
          }`}
        >
          {statusMessage.type === 'success' ? (
            <Check className="w-3.5 h-3.5 shrink-0" />
          ) : (
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* Backup & Portability Actions */}
      <div className="space-y-3">
        <h4 className="text-xs font-mono font-semibold tracking-wider uppercase text-[var(--text-secondary)]">
          Backup & Portability
        </h4>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            disabled={isProcessing}
            onClick={handleExport}
            className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-[var(--border-subtle)] hover:border-white/20 bg-white/5 hover:bg-white/10 text-xs font-medium text-[var(--text-primary)] transition-all cursor-pointer disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>Export Backup</span>
          </button>

          <button
            type="button"
            disabled={isProcessing}
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-[var(--border-subtle)] hover:border-white/20 bg-white/5 hover:bg-white/10 text-xs font-medium text-[var(--text-primary)] transition-all cursor-pointer disabled:opacity-50"
          >
            <Upload className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>Import Backup</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>

      {/* Granular Reset Operations (Task 17 & 18) */}
      <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
        <h4 className="text-xs font-mono font-semibold tracking-wider uppercase text-[var(--text-secondary)]">
          Data Lifecycle & Resets
        </h4>

        <div className="space-y-2">
          {/* Safe Preferences Reset */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-[var(--border-subtle)]">
            <div>
              <div className="text-xs font-medium text-[var(--text-primary)]">Reset Preferences</div>
              <p className="text-[10px] text-[var(--text-muted)]">
                Restores appearance, density, and layout without deleting missions or progression.
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetPreferences}
              className="py-1.5 px-3 rounded-lg border border-[var(--border-subtle)] hover:border-white/20 text-xs text-[var(--text-secondary)] hover:text-white bg-white/5 cursor-pointer transition-all"
            >
              Reset
            </button>
          </div>

          {/* Reset Directives */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-[var(--border-subtle)]">
            <div>
              <div className="text-xs font-medium text-[var(--text-primary)]">Reset Directives</div>
              <p className="text-[10px] text-[var(--text-muted)]">
                Restores daily quests to initial presets. Preserves level and streaks.
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetDirectives}
              className="py-1.5 px-3 rounded-lg border border-[var(--border-subtle)] hover:border-white/20 text-xs text-[var(--text-secondary)] hover:text-white bg-white/5 cursor-pointer transition-all"
            >
              Reset
            </button>
          </div>

          {/* Reset Progression */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-[var(--border-subtle)]">
            <div>
              <div className="text-xs font-medium text-[var(--text-primary)]">Reset Progression</div>
              <p className="text-[10px] text-[var(--text-muted)]">
                Resets XP, level, and streaks back to Level 1. Preserves preferences and quick links.
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetProgression}
              className="py-1.5 px-3 rounded-lg border border-[var(--border-subtle)] hover:border-white/20 text-xs text-[var(--text-secondary)] hover:text-white bg-white/5 cursor-pointer transition-all"
            >
              Reset
            </button>
          </div>

          {/* Destructive Profile Delete */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-red-500/[0.03] border border-red-500/10">
            <div>
              <div className="text-xs font-medium text-red-400">Delete Local Profile</div>
              <p className="text-[10px] text-[var(--text-muted)]">
                Wipes all stored persona state and regenerates a fresh anonymous profile.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowConfirmResetAll(true)}
              className="py-1.5 px-3 rounded-lg border border-red-500/20 hover:border-red-500/40 text-xs text-red-400 hover:text-red-300 bg-red-500/10 cursor-pointer transition-all"
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* Task 14: Interactive Import Preview Modal */}
      {importPreview && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-150">
          <div
            className="max-w-md w-full p-6 rounded-3xl border border-[var(--border-subtle)] space-y-5 shadow-2xl"
            style={{ backgroundColor: 'var(--bg-primary)' }}
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] pb-3">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-black"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <FileCheck className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                  Preview Import Snapshot
                </h4>
                <p className="text-[11px] font-mono text-[var(--text-muted)]">
                  Format: {importPreview.format} (v{importPreview.version})
                </p>
              </div>
            </div>

            {/* Preview Breakdown Table */}
            <div className="p-3.5 rounded-xl bg-white/5 border border-[var(--border-subtle)] space-y-2.5 text-xs font-mono">
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-muted)]">Persona Target:</span>
                <span className="text-[var(--text-primary)] font-semibold uppercase">
                  {importPreview.activePersonaId}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-muted)]">Profile Moniker:</span>
                <span className="text-[var(--text-primary)] font-semibold">{importPreview.displayName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-muted)]">Directives Count:</span>
                <span className="text-[var(--text-primary)]">{importPreview.missionsCount} missions</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-muted)]">Quick Links:</span>
                <span className="text-[var(--text-primary)]">{importPreview.quickLinksCount} items</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-muted)]">Progression Snapshot:</span>
                <span className="text-[var(--accent)] font-semibold">
                  Lv. {importPreview.level} ({importPreview.totalXp} XP)
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-200 text-xs">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                Confirming will replace your current local directives, progression, and quick links with the snapshot data.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleCancelImport}
                className="py-2 px-4 rounded-xl text-xs font-mono text-[var(--text-secondary)] hover:text-white border border-[var(--border-subtle)] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isProcessing}
                onClick={handleConfirmImport}
                className="py-2 px-4 rounded-xl text-xs font-mono font-medium text-black cursor-pointer transition-all shadow-sm disabled:opacity-50"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                {isProcessing ? 'Restoring...' : 'Replace Local Profile'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Secondary Confirmation Modal for Delete Local Profile */}
      {showConfirmResetAll && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-150">
          <div
            className="max-w-sm w-full p-5 rounded-2xl border border-red-500/30 space-y-4 shadow-2xl"
            style={{ backgroundColor: 'var(--bg-primary)' }}
          >
            <div className="flex items-center gap-2.5 text-red-400">
              <AlertTriangle className="w-5 h-5" />
              <h4 className="text-sm font-semibold">Delete Local Profile?</h4>
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              This action clears all locally stored persona directives, XP, streaks, and custom shortcuts. A fresh anonymous profile will be provisioned immediately.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowConfirmResetAll(false)}
                className="py-1.5 px-3 rounded-xl text-xs font-mono text-[var(--text-secondary)] hover:text-white border border-[var(--border-subtle)] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteProfile}
                className="py-1.5 px-3 rounded-xl text-xs font-mono font-medium text-white bg-red-600 hover:bg-red-500 cursor-pointer transition-colors"
              >
                Delete Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
