"use client";

import { createColumnHelper } from "@tanstack/react-table";

import { type DataTableFeatures } from "./data-table-features";

import type { User } from "@/types";

import { Sort } from "./sort";

import { Checkbox } from "@/components/ui/checkbox";

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<DataTableFeatures, User>();

export const columns = columnHelper.columns([
  columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={
          table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  }),
  columnHelper.accessor("name", {
    header: ({ column }) => <Sort label="Name" column={column} />,
    cell: ({ row }) => {
      const name = String(row.getValue("name"));
      return <div className="text-left px-2 font-medium">{name}</div>;
    },
  }),
  columnHelper.accessor("email", {
    header: ({ column }) => {
      return <Sort label="email" column={column} />;
    },
    cell: ({ row }) => {
      const email = String(row.getValue("email"));
      return <div className="text-left px-2 font-medium">{email}</div>;
    },
  }),
  columnHelper.accessor("status", {
    header: ({ column }) => <Sort label="status" column={column} />,
    cell: ({ row }) => {
      const status = String(row.getValue("status"));
      return <div className="text-left px-2 font-medium">{status}</div>;
    },
  }),
  columnHelper.accessor("lastSeen", {
    header: ({ column }) => <Sort label="lastSeen" column={column} />,
    cell: ({ row }) => {
      const lastSeen = Number(row.getValue("lastSeen"));
      const formated = new Date(lastSeen).toLocaleString("ru-RU", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
      return <div className="text-left px-2 font-medium">{formated}</div>;
    },
  }),
]);
