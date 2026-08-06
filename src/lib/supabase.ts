"use client";

import { createClient } from "@supabase/supabase-js";

const configuredSupabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const configuredSupabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(
  configuredSupabaseUrl && configuredSupabaseAnonKey,
);

// Keep the application buildable when Supabase has not been configured yet.
// The fallback client is never intended for real data operations; UI code can
// use `isSupabaseConfigured` to show demo/local behaviour instead.
const supabaseUrl = configuredSupabaseUrl || "https://placeholder.supabase.co";
const supabaseAnonKey = configuredSupabaseAnonKey || "public-anon-key";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storageKey: "mihni-auth",
    storage:
      typeof window !== "undefined" ? window.localStorage : undefined,
  },
});
