import { createClient } from "@supabase/supabase-js";
import { env } from "@/lib/env";
import { secureDeleteItem, secureGetItem, secureSetItem } from "@/lib/storage/secure-storage";

const STORAGE_KEY = "pulse-finance-auth";

export const supabase = env.hasSupabase
  ? createClient(env.supabaseUrl!, env.supabaseAnonKey!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
        storage: {
          getItem: secureGetItem,
          removeItem: secureDeleteItem,
          setItem: secureSetItem,
        },
        storageKey: STORAGE_KEY,
      },
    })
  : null;
