export default {
  name: "Doom Scroll Angel",
  slug: "doom-scroll-angel",

  extra: {
    EXPO_PUBLIC_SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL,
    EXPO_PUBLIC_SUPABASE_ANON_KEY: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
  },

  plugins: ["expo-audio"]
};
