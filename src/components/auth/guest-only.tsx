import type { ReactNode } from "react";
import { Show } from "@clerk/react";
import { Navigate } from "react-router";

export function GuestOnly({ children }: { children: ReactNode }) {
  return (
    <Show when="signed-out" fallback={<Navigate to="/" replace />}>
      {children}
    </Show>
  );
}
