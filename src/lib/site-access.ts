import { isAllowedCompanyEmail, normalizeCompanyEmail } from "../../scripts/company-credentials.mjs";

// The deployment sets the policy for each listener. Client-supplied headers never select it.
export function isCompanySite() {
  return (process.env.MEDBOT_ACCESS_MODE ?? "company") === "company";
}

export function canAccessSite(email: string) {
  if (!isAllowedCompanyEmail(email)) return false;
  if (isCompanySite()) return true;
  const owner = process.env.MEDBOT_PUBLIC_OWNER_EMAIL;
  return process.env.MEDBOT_ACCESS_MODE === "owner" && !!owner &&
    normalizeCompanyEmail(email) === normalizeCompanyEmail(owner);
}
