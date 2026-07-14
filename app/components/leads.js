/* Shared Web3Forms lead-capture helpers */

export const WEB3FORMS_ACCESS_KEY = "f3477058-3ed3-4665-96d9-f57a58b26a53";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitLead(payload) {
  // FormData keeps this a "simple" CORS request (no preflight), which
  // Web3Forms handles more reliably than JSON posts.
  const body = new FormData();
  body.append("access_key", WEB3FORMS_ACCESS_KEY);
  for (const [key, value] of Object.entries(payload)) {
    body.append(key, value ?? "");
  }
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    body,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) {
    throw new Error(data.message || "Submission failed");
  }
  return data;
}

export const INPUT_CLASS =
  "h-[52px] w-full rounded-xl border border-white/15 bg-space-950/60 px-4 text-[15px] text-white placeholder:text-white/35 outline-none backdrop-blur transition-[border-color,box-shadow] duration-300 focus:border-gold-400 focus:shadow-[0_0_0_1px_rgba(233,189,85,0.35),0_0_26px_rgba(233,189,85,0.22)]";
