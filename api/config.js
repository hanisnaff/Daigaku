export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json");
  res.status(200).json({
    supabaseUrl: process.env.DAIGAKU_SUPABASE_URL || process.env.VITE_SUPABASE_URL || "",
    supabasePublishableKey: process.env.DAIGAKU_SUPABASE_PUBLISHABLE_KEY || process.env.DAIGAKU_SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY || ""
  });
}
