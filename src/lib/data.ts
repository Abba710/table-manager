import type { User } from "@/types";

export async function getData(): Promise<User[]> {
  // Fetch data from supabase
  return [
    {
      name: "John Smith",
      email: "john@example.com",
      status: "Active",
      lastSeen: Date.now() - 1000 * 60 * 5,
    },
    {
      name: "Alice Johnson",
      email: "alice@example.com",
      status: "Blocked",
      lastSeen: Date.now() - 1000 * 60 * 60 * 24 * 3,
    },
    {
      name: "Michael Brown",
      email: "michael@example.com",
      status: "Unverified",
      lastSeen: Date.now() - 1000 * 60 * 60 * 12,
    },
    {
      name: "Emma Wilson",
      email: "emma@example.com",
      status: "Active",
      lastSeen: Date.now() - 1000 * 60 * 15,
    },
    {
      name: "James Taylor",
      email: "james@example.com",
      status: "Blocked",
      lastSeen: Date.now() - 1000 * 60 * 60 * 48,
    },
    {
      name: "Olivia Martinez",
      email: "olivia@example.com",
      status: "Active",
      lastSeen: Date.now() - 1000 * 60 * 60,
    },
    {
      name: "William Anderson",
      email: "william@example.com",
      status: "Unverified",
      lastSeen: Date.now() - 1000 * 60 * 60 * 24,
    },
    {
      name: "Sophia Thomas",
      email: "sophia@example.com",
      status: "Active",
      lastSeen: Date.now() - 1000 * 60 * 30,
    },
    {
      name: "Benjamin Garcia",
      email: "benjamin@example.com",
      status: "Blocked",
      lastSeen: Date.now() - 1000 * 60 * 60 * 72,
    },
    {
      name: "Isabella Davis",
      email: "isabella@example.com",
      status: "Active",
      lastSeen: Date.now() - 1000 * 60 * 60 * 2,
    },
    {
      name: "Lucas Rodriguez",
      email: "lucas@example.com",
      status: "Unverified",
      lastSeen: Date.now() - 1000 * 60 * 60 * 6,
    },
    {
      name: "Mia Robinson",
      email: "mia@example.com",
      status: "Active",
      lastSeen: Date.now() - 1000 * 60 * 10,
    },
    // ...
  ];
}
