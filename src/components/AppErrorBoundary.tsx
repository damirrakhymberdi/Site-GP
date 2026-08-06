import { Component, ErrorInfo, ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

type State = {
  error: Error | null;
};

export class AppErrorBoundary extends Component<Props, State> {
  state: State = {
    error: null,
  };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application render error', error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <main className="flex min-h-screen items-center justify-center bg-slate-100 px-5 py-16 font-display text-gp-ink">
          <div className="max-w-2xl rounded-[2rem] bg-white p-8 shadow-premium">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-red-600">Ошибка интерфейса</p>
            <h1 className="mt-4 text-3xl font-semibold">Страница не смогла загрузиться</h1>
            <p className="mt-4 whitespace-pre-wrap rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
              {this.state.error.message}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 rounded-full bg-gp-blue px-6 py-3 font-semibold text-white"
            >
              Обновить страницу
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
