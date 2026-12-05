import { ConvexAuthProvider } from "@convex-dev/auth/react";
import { ConvexReactClient } from "convex/react";
import type { ReactNode } from "react";

const defaultLocalConvex = "http://localhost:8187";
const convexUrl = (import.meta.env?.VITE_CONVEX_URL as string | undefined) || defaultLocalConvex;
const convex = new ConvexReactClient(convexUrl);

export default function ConvexClientShell({ children }: { children: ReactNode }) {
  return <ConvexAuthProvider client={convex}>{children}</ConvexAuthProvider>;
}
