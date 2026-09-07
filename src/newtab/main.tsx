import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import { ErrorBoundary } from './ErrorBoundary';
import { PersonaProvider } from '../features/persona';
import { PreferencesProvider } from '../features/settings';
import { AuthProvider } from '../core/auth/AuthContext';
import '../styles/index.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Failed to locate #root mount element for Persona New Tab.');
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <ErrorBoundary>
      <AuthProvider>
        <PreferencesProvider>
          <PersonaProvider>
            <App />
          </PersonaProvider>
        </PreferencesProvider>
      </AuthProvider>
    </ErrorBoundary>
  </React.StrictMode>
);
