"use client";
import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "@org/ui";
import { Card } from "@org/ui";
import { AlertCircle, RefreshCw, LoaderCircle } from "lucide-react";

export class PageErrorBoundary extends Component<
  {
    children: ReactNode;
    reload?: boolean;
    recoverLocalData?: () => Promise<boolean>;
  },
  { failed: boolean; recovering: boolean }
> {
  state = { failed: false, recovering: false };
  private restoredLocal = false;
  private mounted = false;
  static getDerivedStateFromError() {
    return { failed: true };
  }
  private recover = () => {
    this.restoredLocal = false;
    if (this.state.failed) this.setState({ failed: false });
  };
  componentDidMount() {
    this.mounted = true;
    window.addEventListener("clientnavigation", this.recover);
    window.addEventListener("popstate", this.recover);
  }
  componentWillUnmount() {
    this.mounted = false;
    window.removeEventListener("clientnavigation", this.recover);
    window.removeEventListener("popstate", this.recover);
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Page render failed", error, info.componentStack);
    if (this.props.recoverLocalData && !this.restoredLocal) {
      this.restoredLocal = true;
      this.setState({ recovering: true });
      void this.props
        .recoverLocalData()
        .then((restored) => {
          if (this.mounted)
            this.setState({ failed: !restored, recovering: false });
        })
        .catch(() => {
          if (this.mounted) this.setState({ recovering: false });
        });
    }
  }
  render() {
    if (this.state.recovering)
      return (
        <div role="status" className="mx-auto max-w-md p-6 text-center">
          <LoaderCircle size={24} className="mx-auto animate-spin text-primary" aria-hidden="true" />
          <p className="mt-4 text-sm text-muted-foreground">Đang tải lại trang…</p>
        </div>
      );
    if (!this.state.failed) return this.props.children;
    return (
      <section role="alert" className="mx-auto max-w-md p-4" aria-labelledby="page-error-title">
        <Card className="p-6">
          <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-destructive/10" aria-hidden="true">
            <AlertCircle size={28} className="text-destructive" strokeWidth={1.8} />
          </div>
          <div className="mt-5 text-center space-y-2">
            <h1 id="page-error-title" className="text-lg font-semibold tracking-tight">
              Không thể tải trang
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Đã xảy ra lỗi khi hiển thị trang này. Vui lòng thử tải lại.
            </p>
          </div>
          <Button
            type="button"
            size="touch"
            className="mt-6 w-full rounded-xl"
            onClick={() =>
              this.props.reload ? window.location.reload() : this.recover()
            }
          >
            <RefreshCw size={18} className="mr-2" aria-hidden="true" />
            Thử lại
          </Button>
        </Card>
      </section>
    );
  }
}
