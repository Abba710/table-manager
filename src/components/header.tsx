import { RequireAuth } from "./auth/require-auth";
import { UserButton } from "@clerk/react";
import { Building2 } from "lucide-react";

interface HeaderProps {
  title?: string;
  subtitle?: string;
}

export function Header({
  title = "Dashboard",
  subtitle = "Users Table",
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between gap-4 border-b bg-background/95 px-4 shadow-xs backdrop-blur sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <Building2 className="size-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 leading-tight">
          <p className="truncate text-sm font-semibold">{title}</p>
          <p className="hidden truncate text-xs text-muted-foreground sm:block">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <RequireAuth>
          <UserButton />
        </RequireAuth>
      </div>
    </header>
  );
}
