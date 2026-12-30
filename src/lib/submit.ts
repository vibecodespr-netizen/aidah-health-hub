import { supabase } from "./supabase";
import { EVIDENCE_MAX_BYTES, EVIDENCE_TYPES } from "./schemas";

export const MIN_FILL_MS = 2500;

export type SpamVerdict = "ok" | "bot" | "too_fast";

/** Honeypot field must stay empty, and a human needs a moment to fill a form. */
export function checkSpam(honeypot: string, startedAt: number, now: number): SpamVerdict {
  if (honeypot.trim() !== "") return "bot";
  if (now - startedAt < MIN_FILL_MS) return "too_fast";
  return "ok";
}

export function checkEvidence(file: { type: string; size: number }): string | null {
  if (!EVIDENCE_TYPES.includes(file.type)) return "Please attach a JPG, PNG, WebP or PDF file.";
  if (file.size > EVIDENCE_MAX_BYTES) return "The file must be smaller than 5 MB.";
  return null;
}

export type SubmitResult = { ok: true } | { ok: false; message: string };

const NOT_READY =
  "This form is not switched on yet, so nothing was sent. Please use the email or WhatsApp details on the Contact page for now.";

export async function submitToTable(
  table: string,
  row: Record<string, unknown>,
  opts: { honeypot: string; startedAt: number; evidence?: File | null },
): Promise<SubmitResult> {
  const verdict = checkSpam(opts.honeypot, opts.startedAt, Date.now());
  if (verdict === "bot") return { ok: true }; // drop silently; never stored
  if (verdict === "too_fast") return { ok: false, message: "That was very quick — please check your details and send again." };
  if (!supabase) return { ok: false, message: NOT_READY };

  const payload = { ...row };
  if (opts.evidence && opts.evidence.size > 0) {
    const problem = checkEvidence(opts.evidence);
    if (problem) return { ok: false, message: problem };
    const ext = opts.evidence.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "bin";
    const path = `${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from("report-evidence").upload(path, opts.evidence, { contentType: opts.evidence.type });
    if (error) return { ok: false, message: "We could not upload your file. Please try again or send the report without it." };
    payload["evidence_path"] = path;
  }

  const { error } = await supabase.from(table).insert(payload);
  if (!error) return { ok: true };
  if (error.code === "23505") return { ok: true }; // already subscribed
  if (error.code === "PGRST205" || error.code === "42P01") return { ok: false, message: NOT_READY };
  console.error(`[submit] ${table}:`, error.code);
  return { ok: false, message: "Something went wrong and your message was not sent. Please try again." };
}
