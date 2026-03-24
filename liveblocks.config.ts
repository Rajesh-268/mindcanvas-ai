import { createClient } from "@liveblocks/client";

export const client = createClient({
  publicApiKey: process.env.NEXT_PUBLIC_LIVEBLOCKS_PUBLIC_KEY || "pk_test_placeholder",
});

// Presence represents the properties that exist on every user in the Room
export type Presence = {
  cursor: { x: number; y: number } | null;
  color: string;
};
