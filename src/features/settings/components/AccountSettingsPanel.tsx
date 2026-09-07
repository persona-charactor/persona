import React, { useState, useEffect } from 'react';
import { Cloud, Shield, RefreshCw, LogOut, AlertTriangle, User, Loader2 } from 'lucide-react';
import { useAuth } from '../../../core/auth/AuthContext';
import { getSyncEngine, type SyncStatus } from '../../../core/sync/syncEngine';

export const AccountSettingsPanel: React.FC = () => {
  const { isAuthenticated, session, login, signup, logout, deleteCloudAccount, isLoading } = useAuth();
  const syncEngine = getSyncEngine();

  const [syncStatus, setSyncStatus] = useState<SyncStatus>(syncEngine.getStatus());
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(syncEngine.getLastSyncedAt());
  const [isSyncing, setIsSyncing] = useState(false);

  // Form states
  const [mode, setMode] = useState<'signup' | 'login'>('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [migrateAnonymous, setMigrateAnonymous] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Danger zone
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [deleteError, setDeleteError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = syncEngine.subscribe((status, timestamp) => {
      setSyncStatus(status);
      setLastSyncedAt(timestamp);
    });
    return unsubscribe;
  }, [syncEngine]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmitting(true);

    try {
      if (mode === 'signup') {
        await signup(email, password, displayName || undefined, undefined, migrateAnonymous);
      } else {
        await login(email, password);
      }
      setEmail('');
      setPassword('');
      setDisplayName('');
    } catch (err: any) {
      setFormError(err?.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleManualSync = async () => {
    setIsSyncing(true);
    await syncEngine.syncNow();
    setIsSyncing(false);
  };

  const handleDeleteAccount = async () => {
    setDeleteError(null);
    try {
      await deleteCloudAccount(deleteConfirmText);
      setShowDeleteModal(false);
      setDeleteConfirmText('');
    } catch (err: any) {
      setDeleteError(err?.message || 'Failed to delete account.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Anonymous State */}
      {!isAuthenticated && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
              <Cloud className="w-32 h-32 text-[var(--accent)]" />
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/20">
                <Shield className="w-6 h-6" />
              </div>
              <div className="space-y-1 max-w-lg">
                <h3 className="text-base font-medium text-white tracking-wide">
                  Local Persona Workspace
                </h3>
                <p className="text-xs text-white/60 leading-relaxed">
                  Your alter ego mindset, directives, and progression currently live on this device.
                  Create a Persona Cloud account to sync seamlessly across devices, preserve your identity,
                  and back up your progress.
                </p>
              </div>
            </div>

            {/* Auth Tab Switcher */}
            <div className="mt-6 flex border-b border-white/10">
              <button
                type="button"
                onClick={() => { setMode('signup'); setFormError(null); }}
                className={`pb-2.5 px-4 text-xs font-medium transition-colors relative ${
                  mode === 'signup'
                    ? 'text-white'
                    : 'text-white/40 hover:text-white/70'
                }`}
              >
                Create Account
                {mode === 'signup' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--accent)] rounded-full" />
                )}
              </button>
              <button
                type="button"
                onClick={() => { setMode('login'); setFormError(null); }}
                className={`pb-2.5 px-4 text-xs font-medium transition-colors relative ${
                  mode === 'login'
                    ? 'text-white'
                    : 'text-white/40 hover:text-white/70'
                }`}
              >
                Sign In
                {mode === 'login' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--accent)] rounded-full" />
                )}
              </button>
            </div>

            {/* Auth Form */}
            <form onSubmit={handleAuthSubmit} className="mt-5 space-y-4 max-w-md">
              {formError && (
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {mode === 'signup' && (
                <div>
                  <label className="block text-[11px] font-medium text-white/60 uppercase tracking-wider mb-1.5">
                    Display Moniker
                  </label>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="e.g. Operative, Lone Wolf"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-xs placeholder:text-white/30 focus:outline-none focus:border-[var(--accent)] transition-colors"
                  />
                </div>
              )}

              <div>
                <label className="block text-[11px] font-medium text-white/60 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="agent@persona.me"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-xs placeholder:text-white/30 focus:outline-none focus:border-[var(--accent)] transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-white/60 uppercase tracking-wider mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white text-xs placeholder:text-white/30 focus:outline-none focus:border-[var(--accent)] transition-colors"
                />
              </div>

              {mode === 'signup' && (
                <label className="flex items-start gap-2.5 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={migrateAnonymous}
                    onChange={(e) => setMigrateAnonymous(e.target.checked)}
                    className="mt-0.5 rounded border-white/20 text-[var(--accent)] focus:ring-0 bg-black/40"
                  />
                  <span className="text-xs text-white/70 leading-snug select-none">
                    Migrate my active archetype, daily directives, and XP to this account (Recommended)
                  </span>
                </label>
              )}

              <button
                type="submit"
                disabled={submitting || isLoading}
                className="w-full mt-2 py-2.5 px-4 rounded-xl bg-[var(--accent)] text-black font-semibold text-xs tracking-wide hover:brightness-110 active:scale-[0.99] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                {mode === 'signup' ? 'Create Persona Account' : 'Sign In'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Authenticated State */}
      {isAuthenticated && session && (
        <div className="space-y-6">
          {/* User Account Card */}
          <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[var(--accent)]/10 border border-[var(--accent)]/20 flex items-center justify-center text-[var(--accent)]">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-white">
                      {session.profile?.displayName || 'Operative'}
                    </h3>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/20 capitalize">
                      {session.profile?.tier || 'free'} operative
                    </span>
                  </div>
                  <p className="text-xs text-white/50">{session.account?.email}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={logout}
                className="px-3 py-1.5 rounded-lg border border-white/10 hover:border-white/20 bg-white/5 text-white/80 hover:text-white text-xs font-medium transition-colors flex items-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>

            {/* Cloud Sync Telemetry */}
            <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`w-2.5 h-2.5 rounded-full ${
                    syncStatus === 'synced'
                      ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]'
                      : syncStatus === 'syncing'
                      ? 'bg-blue-400 animate-pulse shadow-[0_0_8px_rgba(96,165,250,0.5)]'
                      : syncStatus === 'offline'
                      ? 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.5)]'
                      : 'bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.5)]'
                  }`}
                />
                <div>
                  <p className="text-xs font-medium text-white capitalize">
                    Cloud Sync: {syncStatus}
                  </p>
                  <p className="text-[10px] text-white/40">
                    {lastSyncedAt
                      ? `Last synced ${new Date(lastSyncedAt).toLocaleTimeString()}`
                      : 'Not synced yet'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleManualSync}
                disabled={isSyncing}
                className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white text-xs font-medium transition-all flex items-center gap-1.5 active:scale-95 disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                Sync Now
              </button>
            </div>
          </div>

          {/* Cloud Benefits info */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
            <h4 className="text-xs font-medium text-white/80">Local-First Continuity</h4>
            <p className="text-xs text-white/50 leading-relaxed">
              Your Persona continues to run locally with zero latency. When offline, all completed
              directives and earned XP are recorded locally and automatically synced once connection is restored.
            </p>
          </div>

          {/* Danger Zone: Delete Cloud Account */}
          <div className="p-5 rounded-2xl bg-red-950/10 border border-red-500/20 space-y-3">
            <h4 className="text-xs font-medium text-red-400">Danger Zone</h4>
            <p className="text-xs text-white/50">
              Permanently delete your Persona Cloud account and all synchronized cloud records.
              Your current local session will remain as an anonymous profile.
            </p>
            <button
              type="button"
              onClick={() => setShowDeleteModal(true)}
              className="px-3.5 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 text-xs font-medium transition-colors"
            >
              Delete Cloud Account
            </button>
          </div>
        </div>
      )}

      {/* Delete Account Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-md p-6 rounded-2xl bg-[#141417] border border-red-500/30 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-red-400">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="text-sm font-semibold">Delete Cloud Account</h3>
            </div>
            <p className="text-xs text-white/60 leading-relaxed">
              This will permanently wipe your cloud account and all synchronized backups on the server.
              To confirm, type <strong className="text-white">DELETE MY CLOUD ACCOUNT</strong> below:
            </p>

            {deleteError && (
              <p className="text-xs text-red-400 bg-red-500/10 p-2 rounded border border-red-500/20">
                {deleteError}
              </p>
            )}

            <input
              type="text"
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              placeholder="DELETE MY CLOUD ACCOUNT"
              className="w-full px-3 py-2 rounded-lg bg-black/40 border border-white/20 text-white text-xs placeholder:text-white/20 focus:outline-none focus:border-red-500"
            />

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => { setShowDeleteModal(false); setDeleteConfirmText(''); }}
                className="px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 text-xs font-medium"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteAccount}
                disabled={deleteConfirmText !== 'DELETE MY CLOUD ACCOUNT'}
                className="px-3.5 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-semibold disabled:opacity-50"
              >
                Confirm Deletion
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
