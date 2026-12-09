export const CONTACT_FIELDS = [
  { name: "name", label: "Your name", note: "Who we should reply to.", type: "text", autoComplete: "name", maxLength: 200 },
  { name: "email", label: "Email", note: "Where we send our reply.", type: "email", autoComplete: "email", maxLength: 254 },
] as const;

export function contactPayload(data: FormData, turnstileToken: string) {
  const value = (name: string) => String(data.get(name) ?? "").trim();
  return {
    name: value("name"),
    email: value("email"),
    message: value("message"),
    honeypot: value("hp_trap"),
    turnstileToken,
  };
}
