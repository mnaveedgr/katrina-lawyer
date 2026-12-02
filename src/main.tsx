import { Component, ErrorInfo, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F8F7F4] text-[#0D131D] p-6">
          <div className="max-w-md w-full bg-white border border-black/10 p-8 rounded-sm space-y-4">
            <h1 className="font-display text-2xl font-semibold">KF Lawyers Australia</h1>
            <p className="text-sm text-slate-600">
              Something went wrong while loading this page. Please call{' '}
              <a href="tel:0434255922" className="font-semibold underline">
                0434 255 922
              </a>{' '}
              or refresh your browser.
            </p>
            {this.state.message && (
              <p className="text-xs text-rose-700 font-mono break-words">{this.state.message}</p>
            )}
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
