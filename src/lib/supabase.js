import { createClient } from "@supabase/supabase-js";

// ✅ Directly hardcode values for testing
const SUPABASE_URL = "https://irhqvudytruqpqkwvauy.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlyaHF2dWR5dHJ1cXBxa3d2YXV5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIyODcyOTAsImV4cCI6MjA3Nzg2MzI5MH0.TiDnSrB8afYbX66ki6ljomRsHF5V4k_ihO-pnoY6jAg";

// ✅ Initialize Supabase client
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ✅ Test function (keep this simple)
export async function getAffirmations() {
  try {
    const { data, error } = await supabase.from("affirmations").select("*").limit(5);

    if (error) throw error;

    console.log("✅ Affirmations fetched:", data);
    return data;
  } catch (err) {
    console.error("❌ Error fetching affirmations:", err.message);
    return [];
  }
}
