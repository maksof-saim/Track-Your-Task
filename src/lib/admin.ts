// ADMIN_EMAIL accepts one address or a comma/space separated list, so more than
// one account can be trusted as an administrator.
export const ADMIN_EMAILS = (process.env.ADMIN_EMAIL ?? "")
  .split(/[,\s]+/)
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

export function isAdminEmail(email: string): boolean {
  return ADMIN_EMAILS.includes(email.trim().toLowerCase());
}