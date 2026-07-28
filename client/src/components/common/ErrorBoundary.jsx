import { Component } from "react";
import { FiAlertTriangle, FiHome, FiRefreshCw } from "react-icons/fi";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // In production this is where you'd forward to a
    // logging service (Sentry, LogRocket, etc.) instead
    // of just the console.
    console.error(
      "🔥 Caught by ErrorBoundary:",
      error,
      errorInfo
    );
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = "/";
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
          <div className="max-w-lg text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50">
              <FiAlertTriangle
                size={36}
                className="text-red-500"
              />
            </div>

            <h1 className="mt-6 text-3xl font-bold text-slate-900">
              Something went wrong.
            </h1>

            <p className="mt-3 text-slate-500">
              We hit an unexpected error. Try reloading
              the page — if it keeps happening, let us
              know.
            </p>

            {import.meta.env.DEV &&
              this.state.error && (
                <pre className="mt-6 max-h-40 overflow-auto rounded-xl border border-red-100 bg-red-50 p-4 text-left text-xs text-red-700">
                  {this.state.error.toString()}
                </pre>
              )}

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={this.handleReload}
                className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                <FiRefreshCw />
                Reload Page
              </button>

              <button
                onClick={this.handleGoHome}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
              >
                <FiHome />
                Go Home
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;