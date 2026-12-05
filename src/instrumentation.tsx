import type { GenericError } from "@/components/ErrorDialog";
import React, { lazy, Suspense, useEffect, useState } from "react";

const ErrorDialog = lazy(() => import("@/components/ErrorDialog"));

async function reportError(errorData: {
  error: string;
  stackTrace?: string;
  filename?: string;
  lineno?: number;
  colno?: number;
}) {
  try {
    console.error("App error:", {
      ...errorData,
      url: window.location.href,
    });
  } catch (error) {
    console.error("Failed to report error:", error);
  }
}

type ErrorBoundaryState = {
  hasError: boolean;
  error: GenericError | null;
};

class ErrorBoundary extends React.Component<
  {
    children: React.ReactNode;
  },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    reportError({
      error: error.message,
      stackTrace: error.stack,
    });
    this.setState({
      hasError: true,
      error: {
        error: error.message,
        stack: info.componentStack ?? error.stack ?? "",
      },
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        <Suspense fallback={null}>
          <ErrorDialog
            error={{
              error: "An error occurred",
              stack: "",
            }}
            setError={() => {}}
          />
        </Suspense>
      );
    }

    return this.props.children;
  }
}

export function InstrumentationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [error, setError] = useState<GenericError | null>(null);

  useEffect(() => {
    const handleError = async (event: ErrorEvent) => {
      try {
        console.log(event);
        event.preventDefault();
        setError({
          error: event.message,
          stack: event.error?.stack || "",
          filename: event.filename || "",
          lineno: event.lineno,
          colno: event.colno,
        });

        await reportError({
          error: event.message,
          stackTrace: event.error?.stack,
          filename: event.filename,
          lineno: event.lineno,
          colno: event.colno,
        });
      } catch (err) {
        console.error("Error in handleError:", err);
      }
    };

    const handleRejection = async (event: PromiseRejectionEvent) => {
      try {
        console.error(event);

        await reportError({
          error: event.reason?.message ?? String(event.reason),
          stackTrace: event.reason?.stack,
        });

        setError({
          error: event.reason?.message ?? String(event.reason),
          stack: event.reason?.stack ?? "",
        });
      } catch (err) {
        console.error("Error in handleRejection:", err);
      }
    };

    window.addEventListener("error", handleError);
    window.addEventListener("unhandledrejection", handleRejection);

    return () => {
      window.removeEventListener("error", handleError);
      window.removeEventListener("unhandledrejection", handleRejection);
    };
  }, []);

  return (
    <>
      <ErrorBoundary>{children}</ErrorBoundary>
      {error && (
        <Suspense fallback={null}>
          <ErrorDialog error={error} setError={setError} />
        </Suspense>
      )}
    </>
  );
}
