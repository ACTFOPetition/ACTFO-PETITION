import type { Handler } from "@netlify/functions";
import { json, supabaseAdmin } from "./_supabase";

export const handler: Handler = async () => {
  try {
    const { count, error } = await supabaseAdmin()
      .from("signatures")
      .select("id", { count: "exact", head: true });
    if (error) return json(500, { error: "Could not load the signature count." });
    return json(200, { count: count ?? 0 });
  } catch {
    return json(500, { error: "Server configuration is incomplete." });
  }
};