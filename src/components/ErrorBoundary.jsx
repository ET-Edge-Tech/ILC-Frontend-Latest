import { Component } from 'react';
import { Link } from 'react-router-dom';

// A safety net: if one page crashes, the rest of the portal (menu, header) stays and the person sees a plain message
// with a way out, instead of a blank white screen. `resetKey` (the page address) clears the message when they go elsewhere.
export default class ErrorBoundary extends Component {
  state = { failed: false, key: this.props.resetKey };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  static getDerivedStateFromProps(props, state) {
    return props.resetKey !== state.key ? { failed: false, key: props.resetKey } : null;
  }

  componentDidCatch(error) {
    console.error('A page crashed:', error?.message); // the message only: never personal data
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm" role="alert">
        <h2 className="font-serif text-xl font-bold text-ilc-purple">Something went wrong on this page</h2>
        <p className="mt-2 text-sm text-gray-700">The rest of the portal is fine. Try again, or go back to the start.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex min-h-11 items-center rounded-lg bg-ilc-purple px-5 text-sm font-bold text-white hover:bg-ilc-ink"
          >
            Try again
          </button>
          <Link to="/" className="inline-flex min-h-11 items-center rounded-lg border border-gray-300 px-5 text-sm font-bold text-ilc-purple hover:bg-ilc-purple/5">
            Go to the start
          </Link>
        </div>
      </div>
    );
  }
}
