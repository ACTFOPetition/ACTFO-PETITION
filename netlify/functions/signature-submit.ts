import type { Handler } from "@netlify/functions";
import { json, supabaseAdmin } from "./_supabase";

export const handler: Handler = async (event) => {
  if (event.httpMethod !== "POST") return json(405, { error: "Method not allowed." });

  try {
    const input = JSON.parse(event.body || "{}");
    const full_name = String(input.full_name || "").trim().replace(/\s+/g, " ");
    const email = String(input.email || "").trim().toLowerCase();
    const country = String(input.country || "").trim();
    const consent = input.consent === true;

    if (full_name.length < 2 || full_name.length > 120)
      return json(400, { error: "Please enter your full name." });
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return json(400, { error: "Please enter a valid email address." });
    if (country.length < 2 || country.length > 100)
      return json(400, { error: "Please enter your country or territory." });
    if (!consent)
      return json(400, { error: "Please confirm that you support this petition." });

    const { error } = await supabaseAdmin()
      .from("signatures")
      .insert({ full_name, email, country, consent });

    if (error?.code === "23505")
      return json(409, { error: "This email address has already signed the petition." });
    if (error) {
  console.error("Supabase insert failed:", error.code);
  return json(500, { error: "Your signature could not be saved. Please try again." });
}

    const { count } = await supabaseAdmin()
      .from("signatures")
      .select("id", { count: "exact", head: true });

    return json(201, { success: true, count: count ?? 0 });
  } catch {
    return json(500, { error: "Server configuration is incomplete or the request was invalid." });
  }
};
