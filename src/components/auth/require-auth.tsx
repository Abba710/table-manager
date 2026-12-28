import type { ReactNode } from "react";
import { Show } from "@clerk/react";
import { Navigate } from "react-router";

export function RequireAuth({ children }: { children: ReactNode }) {
  return (
    <Show when="signed-in" fallback={<Navigate to="/login" replace />}>
      {children}
    </Show>
  );
}
