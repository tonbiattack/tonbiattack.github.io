import { Component, type ReactNode } from "react";

interface Labels {
  title: string;
  body: string;
  reload: string;
}

const JA_LABELS: Labels = {
  title: "ページを表示できませんでした",
  body: "読み込み中にエラーが発生しました。再読み込みしてください。",
  reload: "再読み込み",
};

interface Props {
  children: ReactNode;
  labels?: Labels;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      const labels = this.props.labels ?? JA_LABELS;
      return (
        <div className="error-panel">
          <h1>{labels.title}</h1>
          <p>{labels.body}</p>
          <pre>{this.state.error?.message}</pre>
          <button type="button" onClick={() => window.location.reload()}>
            {labels.reload}
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
