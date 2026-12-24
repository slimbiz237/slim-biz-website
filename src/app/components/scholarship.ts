/**
 * Shared config for the SLIM BIZ Digital Future Leaders Scholarship 2027.
 * Single source of truth so the landing page, the /training promo banner,
 * and the registration form all agree on the code and the end date.
 */
export const SCHOLARSHIP_CODE = "SLB-DFL27-2027";

// Last day the scholarship is open. Kept as an ISO date at end-of-day in
// Cameroon's timezone (UTC+1, no DST) so "January 31, 2027" is honoured in
// full for applicants.
export const SCHOLARSHIP_DEADLINE = new Date("2027-01-31T23:59:59+01:00");

export function isScholarshipActive(now: Date = new Date()): boolean {
  return now.getTime() <= SCHOLARSHIP_DEADLINE.getTime();
}

export const SCHOLARSHIP_DEADLINE_LABEL = "31 janvier 2027";
