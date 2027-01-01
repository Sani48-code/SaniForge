import type { LeadInput } from "@/lib/leads/schema";

/**
 * Lead alerts to the owner's Telegram via the official Bot API. Server-only.
 * Nothing is sent unless TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID are set in the environment.
 * Never throws: a failed alert must not affect lead capture.
 */
export function telegramConfigured(): boolean {
  return Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function leadMessage(lead: LeadInput): string {
  const details = lead.projectDetails.length > 1500 ? `${lead.projectDetails.slice(0, 1500)}…` : lead.projectDetails;
  const lines = [
    "🔔 <b>New lead: DeployHobe</b>",
    "",
    `<b>Name:</b> ${esc(lead.fullName)}`,
    `<b>Email:</b> ${esc(lead.email)}`,
    `<b>Phone:</b> ${esc(lead.phone)}`,
    `<b>Service:</b> ${esc(lead.service)}`,
    `<b>Budget:</b> ${esc(lead.budget ?? "Not given")}`,
    `<b>Website:</b> ${esc(lead.websiteUrl ?? "Not given")}`,
    "",
    `<b>Their question / project:</b>`,
    esc(details),
  ];
  return lines.join("\n");
}

export async function sendLeadTelegram(lead: LeadInput): Promise<boolean> {
  if (!telegramConfigured()) return false;
  try {
    const res = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: process.env.TELEGRAM_CHAT_ID,
        text: leadMessage(lead),
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) {
      console.error(`[telegram] alert rejected (status ${res.status})`);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[telegram] alert failed:", err instanceof Error ? err.name : "unknown error");
    return false;
  }
}
