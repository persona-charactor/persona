import React from 'react';
import ReactDOM from 'react-dom/client';
import { FocusBlockedView } from '../features/focus/components/FocusBlockedView';
import { PersonaProvider } from '../features/persona';
import { PreferencesProvider } from '../features/settings';
import { AuthProvider } from '../core/auth/AuthContext';
import { ErrorBoundary } from '../newtab/ErrorBoundary';
import '../styles/index.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Failed to locate #root mount element for Persona Blocked Page.');
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <ErrorBoundary>
      <AuthProvider>
        <PreferencesProvider>
          <PersonaProvider>
            <FocusBlockedView />
          </PersonaProvider>
        </PreferencesProvider>
      </AuthProvider>
    </ErrorBoundary>
  </React.StrictMode>
);
