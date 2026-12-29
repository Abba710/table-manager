import { Button } from "../ui/button";
import { Input } from "../ui/input";
import type { ComponentProps } from "react";
import { Lock, Trash, Unlock } from "lucide-react";
interface ToolbarProps {
  value: string;
  onChange: ComponentProps<"input">["onChange"];
}

export function ToolBar({ value, onChange }: ToolbarProps) {
  return (
    <div className="flex w-full">
      <div className="flex gap-2">
        <Button
          title="Block"
          variant="outline"
          className="text-primary border-primary shadow-xs"
        >
          <Lock />
          Block
        </Button>
        <Button title="unblock" variant={"outline"}>
          <Unlock />
        </Button>
        <Button title="delete" variant="destructive">
          <Trash />
        </Button>
      </div>
      <Input
        placeholder="Filter emails..."
        aria-label="Filter emails"
        value={value}
        onChange={onChange}
        className="h-10 w-50 ml-auto shadow-xs sm:h-9 sm:max-w-sm"
      />
    </div>
  );
}
