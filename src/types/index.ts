export type User = {
  name: string;
  email: string;
  status: "Active" | "Blocked" | "Unverified";
  lastSeen: number;
};
