import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Masar UI Error:', error, info);
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div
          dir="rtl"
          className="min-h-screen flex flex-col items-center justify-center gap-4 p-6 text-center"
          style={{ backgroundColor: '#0B0A08', color: '#F6F1E7' }}
        >
          <span className="font-calligraphy text-6xl" style={{ color: '#D4A33A' }}>
            مسار
          </span>
          <h1 className="text-xl font-bold">حدث خطأ غير متوقع في عرض الصفحة</h1>
          <p className="text-sm opacity-70 max-w-md">
            يمكنك تحديث الصفحة لإعادة التحميل والمواصلة بسلاسة.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-6 py-3 text-sm font-bold cursor-pointer"
            style={{ backgroundColor: '#D4A33A', color: '#0B0A08', borderRadius: '2px' }}
          >
            إعادة تحميل الصفحة
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
