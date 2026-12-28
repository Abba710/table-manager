import { Button } from "../ui/button";
import type { Column } from "@tanstack/react-table";
import type { User } from "@/types";
import type { DataTableFeatures } from "./data-table-features";
import { ArrowUpDown } from "lucide-react";

export interface SortProps<TValue> {
  label: string;
  column: Column<DataTableFeatures, User, TValue>;
}

export function Sort<TValue>({ label, column }: SortProps<TValue>) {
  return (
    <>
      <Button
        variant={"ghost"}
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        {label}
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    </>
  );
}
