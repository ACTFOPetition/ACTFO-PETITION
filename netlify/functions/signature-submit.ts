import type { Handler } from "@netlify/functions";
import { json, supabaseAdmin } from "./_supabase";

const allowedHostnames = new Set([
  "actfo.nl",
  "www.actfo.nl",
  "america-chill-out.netlify.app"
]);

type VerificationResult = {
  success?: boolean;
  hostname?: string;
  action?: string;
};

async function verifyTurnstile(token: unknown) {
  if (typeof token !== "string" || !token.trim() || token.length > 2048) {
    return json(400, { error: "Please complete the security check." });
  }

  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    console.error("Turnstile configuration missing.");
    return json(503, { error: "Security check unavailable. Please try again later." });
  }

  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(8000)
    });
    if (!response.ok) {
      console.error("Turnstile verification HTTP failure:", response.status);
      return json(503, { error: "Security check unavailable. Please try again later." });
    }
    const result = await response.json() as VerificationResult;
    if (
      result.success !== true ||
      typeof result.hostname !== "string" ||
      !allowedHostnames.has(result.hostname.toLowerCase()) ||
      result.action !== "sign_petition"
    ) {
      return json(400, { error: "Security check failed or expired. Please retry." });
    }
    return null;
  } catch {
    console.error("Turnstile verification unavailable.");
    return json(503, { error: "Security check unavailable. Please try again later." });
  }
}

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

    // Fail closed. Never reach the database unless Cloudflare accepts this token.
    const verificationError = await verifyTurnstile(input.turnstileToken);
    if (verificationError) return verificationError;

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
