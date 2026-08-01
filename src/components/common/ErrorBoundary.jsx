import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 text-slate-950 dark:bg-slate-950 dark:text-white">
          <section className="glass max-w-lg rounded-[2rem] p-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-coral">Application error</p>
            <h1 className="mt-3 text-3xl font-bold">World Explorer could not load this view.</h1>
            <p className="mt-4 text-slate-600 dark:text-slate-300">Refresh the page or return to the dashboard.</p>
            <a className="mt-6 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white dark:bg-white dark:text-slate-950" href="/dashboard">
              Go to dashboard
            </a>
          </section>
        </main>
      );
    }
    return this.props.children;
  }
}
