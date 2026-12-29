import { randomUUID } from "node:crypto";
import { sql } from "./db";
import { isJobType, usStates, type JobType } from "./job-options";

export { isJobType, jobTypeLabel, jobTypes, usStateNames, usStates, type JobType } from "./job-options";

export type JobListing = {
  id: string;
  title: string;
  company: string;
  city: string | null;
  state: string;
  location_label: string;
  job_type: string;
  pay_info: string | null;
  description: string;
  apply_email: string | null;
  apply_url: string | null;
  how_to_apply: string;
  source_url: string | null;
  source_name: string | null;
  status: string;
  is_seed: boolean;
  is_free: boolean;
  is_external: boolean;
  employment_type: string | null;
  requirements: string | null;
  date_found: string | null;
  stripe_session_id: string | null;
  contact_email: string | null;
  posted_at: string | null;
  expires_at: string | null;
  created_at: string;
  approved_at: string | null;
};

export async function expireStaleListings(): Promise<void> {
  await sql(
    `update job_listings
     set status = 'expired'
     where status = 'approved'
       and expires_at is not null
       and expires_at <= now()`,
  );
}

export async function listPublicJobs(filters: {
  q?: string;
  state?: string;
  type?: string;
}): Promise<JobListing[]> {
  await expireStaleListings();
  const clauses = ["status = 'approved'", "expires_at > now()"];
  const params: unknown[] = [];

  if (filters.state && usStates.includes(filters.state as (typeof usStates)[number])) {
    params.push(filters.state);
    clauses.push(`state = $${params.length}`);
  }
  if (filters.type && isJobType(filters.type)) {
    params.push(filters.type);
    clauses.push(`job_type = $${params.length}`);
  }
  if (filters.q?.trim()) {
    params.push(`%${filters.q.trim().slice(0, 80)}%`);
    clauses.push(
      `(title ilike $${params.length} or company ilike $${params.length} or location_label ilike $${params.length} or description ilike $${params.length} or coalesce(requirements, '') ilike $${params.length})`,
    );
  }

  return sql<JobListing>(
    `select * from job_listings where ${clauses.join(" and ")} order by posted_at desc nulls last, created_at desc`,
    params,
  );
}

export async function getPublicJob(id: string): Promise<JobListing | null> {
  if (!/^[a-z0-9-]{3,80}$/.test(id)) return null;
  await expireStaleListings();
  const rows = await sql<JobListing>(
    `select * from job_listings
     where id = $1 and status = 'approved' and expires_at > now()`,
    [id],
  );
  return rows[0] ?? null;
}

export async function listAdminJobs(): Promise<JobListing[]> {
  await expireStaleListings();
  return sql<JobListing>(
    `select * from job_listings order by created_at desc`,
  );
}

export function safeHttpsUrl(value: string): string | null {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function safeEmail(value: string): string | null {
  const email = value.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) return null;
  return email;
}

export type ListingInput = {
  title: string;
  company: string;
  city: string;
  state: string;
  jobType: string;
  payInfo: string;
  description: string;
  applyEmail: string;
  applyUrl: string;
  howToApply: string;
  contactEmail: string;
  sourceUrl: string;
};

export function parseListingInput(body: Record<string, unknown>): ListingInput | { error: string } {
  const title = String(body.title ?? "").trim();
  const company = String(body.company ?? "").trim();
  const city = String(body.city ?? "").trim();
  const state = String(body.state ?? "").trim().toUpperCase();
  const jobType = String(body.jobType ?? "").trim();
  const payInfo = String(body.payInfo ?? "").trim();
  const description = String(body.description ?? "").trim();
  const applyEmail = String(body.applyEmail ?? "").trim();
  const applyUrl = String(body.applyUrl ?? "").trim();
  const howToApply = String(body.howToApply ?? "").trim();
  const contactEmail = String(body.contactEmail ?? "").trim();
  const sourceUrl = String(body.sourceUrl ?? "").trim();

  if (title.length < 4 || title.length > 140) return { error: "Enter a job title." };
  if (company.length < 2 || company.length > 120) return { error: "Enter the company name." };
  if (!usStates.includes(state as (typeof usStates)[number])) return { error: "Choose a state." };
  if (!isJobType(jobType)) return { error: "Choose a job type." };
  if (description.length < 40 || description.length > 4000) {
    return { error: "Enter a description of at least 40 characters." };
  }
  if (howToApply.length < 8 || howToApply.length > 500) {
    return { error: "Explain how to apply." };
  }
  const email = applyEmail ? safeEmail(applyEmail) : null;
  const url = applyUrl ? safeHttpsUrl(applyUrl) : null;
  if (applyEmail && !email) return { error: "Enter a valid applicant email." };
  if (applyUrl && !url) return { error: "Apply links must be https URLs." };
  if (!email && !url) return { error: "Add an applicant email or an apply link." };
  if (contactEmail && !safeEmail(contactEmail)) return { error: "Enter a valid contact email." };
  if (sourceUrl && !safeHttpsUrl(sourceUrl)) return { error: "Source links must be https URLs." };
  if (payInfo.length > 240) return { error: "Pay information is too long." };

  return {
    title,
    company,
    city: city.slice(0, 80),
    state,
    jobType,
    payInfo,
    description,
    applyEmail: email ?? "",
    applyUrl: url ?? "",
    howToApply,
    contactEmail: contactEmail ? (safeEmail(contactEmail) ?? "") : "",
    sourceUrl: sourceUrl ? (safeHttpsUrl(sourceUrl) ?? "") : "",
  };
}

export async function insertListing(input: ListingInput, options: {
  status: "pending" | "approved";
  isFree: boolean;
  isSeed: boolean;
  stripeSessionId?: string | null;
}): Promise<string> {
  const id = `job-${randomUUID()}`;
  const location = input.city ? `${input.city}, ${input.state}` : input.state;
  await sql(
    `insert into job_listings (
      id, title, company, city, state, location_label, job_type, pay_info, description,
      apply_email, apply_url, how_to_apply, source_url, source_name, status, is_seed, is_free,
      stripe_session_id, contact_email, posted_at, expires_at, approved_at
    ) values (
      $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,
      case when $15 = 'approved' then now() else null end,
      case when $15 = 'approved' then now() + interval '30 days' else null end,
      case when $15 = 'approved' then now() else null end
    )`,
    [
      id,
      input.title,
      input.company,
      input.city || null,
      input.state,
      location,
      input.jobType,
      input.payInfo || null,
      input.description,
      input.applyEmail || null,
      input.applyUrl || null,
      input.howToApply,
      input.sourceUrl || null,
      input.sourceUrl ? "Company submission" : null,
      options.status,
      options.isSeed,
      options.isFree,
      options.stripeSessionId ?? null,
      input.contactEmail || null,
    ],
  );
  return id;
}

export const jobListingPriceCents = 1000;

export type JobPayment = {
  stripe_session_id: string;
  email: string | null;
  amount_cents: number;
  status: string;
  listing_id: string | null;
};

export async function recordJobPayment(sessionId: string, email: string, amountCents: number): Promise<void> {
  await sql(
    `insert into job_payments (stripe_session_id, email, amount_cents, status)
     values ($1, $2, $3, $4)
     on conflict (stripe_session_id) do update
       set email = excluded.email,
           status = excluded.status`,
    [sessionId, email || null, amountCents, "paid"],
  );
}

export async function getJobPayment(sessionId: string): Promise<JobPayment | null> {
  const rows = await sql<JobPayment>(
    "select stripe_session_id, email, amount_cents, status, listing_id from job_payments where stripe_session_id = $1",
    [sessionId],
  );
  return rows[0] ?? null;
}

export async function listingIdForSession(sessionId: string): Promise<string | null> {
  const rows = await sql<{ id: string }>(
    "select id from job_listings where stripe_session_id = $1",
    [sessionId],
  );
  return rows[0]?.id ?? null;
}

export async function attachListingToPayment(sessionId: string, listingId: string): Promise<void> {
  await sql(
    "update job_payments set listing_id = $2 where stripe_session_id = $1",
    [sessionId, listingId],
  );
}

export async function setListingStatus(
  id: string,
  status: "approved" | "rejected" | "expired",
): Promise<boolean> {
  if (!/^[a-z0-9-]{3,80}$/.test(id)) return false;
  if (status === "approved") {
    const rows = await sql<{ id: string }>(
      `update job_listings
       set status = 'approved',
           posted_at = now(),
           approved_at = now(),
           expires_at = now() + interval '30 days'
       where id = $1 and status in ('pending', 'rejected')
       returning id`,
      [id],
    );
    return rows.length > 0;
  }
  const rows = await sql<{ id: string }>(
    `update job_listings
     set status = $2,
         expires_at = case when $2 = 'expired' then now() else expires_at end
     where id = $1 and status <> $2
     returning id`,
    [id, status],
  );
  return rows.length > 0;
}

export type ExternalListingInput = {
  title: string;
  company: string;
  city: string;
  state: string;
  employmentType: string;
  pay: string;
  shortDescription: string;
  requirements: string;
  applyUrl: string;
  source: string;
  dateFound: string;
  expiresAt: string | null;
};

function textField(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function requirementsField(value: unknown): string {
  if (Array.isArray(value)) {
    return value
      .map((item) => (typeof item === "string" ? item.trim() : ""))
      .filter(Boolean)
      .join("\n");
  }
  return textField(value);
}

function parseExpiresAt(value: unknown): string | null {
  const text = textField(value);
  if (!text) return null;
  const date = new Date(text);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString();
}

function jobTypeForEmployment(employmentType: string): JobType {
  const value = employmentType.trim().toLowerCase();
  if (isJobType(value)) return value;
  if (value.includes("owner")) return "owner-operator";
  if (value.includes("last")) return "last-mile";
  if (value.includes("courier")) return "courier";
  return "cargo-van";
}

function parseDateFound(value: string): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) return null;
  return value;
}

export function parseExternalListing(raw: unknown): ExternalListingInput | { error: string } {
  if (!raw || typeof raw !== "object") return { error: "Each listing must be an object." };
  const body = raw as Record<string, unknown>;
  const title = textField(body.title);
  const company = textField(body.company);
  const city = textField(body.city);
  const state = textField(body.state).toUpperCase();
  const employmentType = textField(body.employment_type ?? body.employmentType);
  const pay = textField(body.pay);
  const shortDescription = textField(body.short_description ?? body.shortDescription);
  const requirements = requirementsField(body.requirements);
  const expiresAt = parseExpiresAt(body.expires_at ?? body.expiresAt);
  const applyUrl = textField(body.apply_url ?? body.applyUrl);
  const source = textField(body.source);
  const dateFound = parseDateFound(textField(body.date_found ?? body.dateFound));

  if (title.length < 4 || title.length > 140) return { error: "Each listing needs a title." };
  if (company.length < 2 || company.length > 120) return { error: `${title || "A listing"} needs a company.` };
  if (!usStates.includes(state as (typeof usStates)[number])) {
    return { error: `${title} needs a two-letter state.` };
  }
  if (employmentType.length < 2 || employmentType.length > 80) {
    return { error: `${title} needs an employment type.` };
  }
  if (shortDescription.length < 20 || shortDescription.length > 2000) {
    return { error: `${title} needs a short description.` };
  }
  if (requirements.length < 8 || requirements.length > 2000) {
    return { error: `${title} needs requirements.` };
  }
  const url = safeHttpsUrl(applyUrl);
  if (!url) return { error: `${title} needs an https apply URL.` };
  if (source.length < 2 || source.length > 80) return { error: `${title} needs a source.` };
  if (!dateFound) return { error: `${title} needs date_found as YYYY-MM-DD.` };
  if ((body.expires_at ?? body.expiresAt) && !expiresAt) {
    return { error: `${title} has an expires_at value that could not be read.` };
  }
  if (pay.length > 240) return { error: `${title} has pay text that is too long.` };
  if (city.length > 80) return { error: `${title} has a city that is too long.` };

  return {
    title,
    company,
    city,
    state,
    employmentType,
    pay,
    shortDescription,
    requirements,
    applyUrl: url,
    source,
    dateFound,
    expiresAt,
  };
}

export function parseExternalImport(raw: unknown): ExternalListingInput[] | { error: string } {
  const rows = Array.isArray(raw)
    ? raw
    : raw && typeof raw === "object" && Array.isArray((raw as { listings?: unknown }).listings)
      ? (raw as { listings: unknown[] }).listings
      : null;
  if (!rows) return { error: "Paste a JSON array of listings, or an object with a listings array." };
  if (rows.length === 0) return { error: "The JSON file has no listings." };
  if (rows.length > 50) return { error: "Import at most 50 listings at a time." };

  const listings: ExternalListingInput[] = [];
  for (const row of rows) {
    const parsed = parseExternalListing(row);
    if ("error" in parsed) return parsed;
    listings.push(parsed);
  }
  return listings;
}

export async function importExternalListings(listings: ExternalListingInput[]): Promise<{
  imported: number;
  updated: number;
  expired: number;
}> {
  let imported = 0;
  let updated = 0;
  let expired = 0;

  for (const listing of listings) {
    const location = listing.city ? `${listing.city}, ${listing.state}` : listing.state;
    const expiresAt = listing.expiresAt
      ? new Date(listing.expiresAt)
      : new Date(`${listing.dateFound}T00:00:00Z`);
    if (!listing.expiresAt) expiresAt.setUTCDate(expiresAt.getUTCDate() + 30);
    const alreadyExpired = expiresAt.getTime() <= Date.now();
    const status = alreadyExpired ? "expired" : "approved";
    if (alreadyExpired) expired += 1;

    const existing = await sql<{ id: string }>(
      `select id from job_listings where is_external = true and apply_url = $1`,
      [listing.applyUrl],
    );

    if (existing[0]?.id) {
      await sql(
        `update job_listings
         set title = $2,
             company = $3,
             city = $4,
             state = $5,
             location_label = $6,
             job_type = $7,
             employment_type = $8,
             pay_info = $9,
             description = $10,
             requirements = $11,
             source_name = $12,
             source_url = $13,
             date_found = $14,
             status = $15,
             posted_at = $14::date,
             expires_at = coalesce($17::timestamptz, $14::date + interval '30 days'),
             approved_at = case when $15 = 'approved' then coalesce(approved_at, now()) else approved_at end,
             how_to_apply = $16
         where id = $1`,
        [
          existing[0].id,
          listing.title,
          listing.company,
          listing.city || null,
          listing.state,
          location,
          jobTypeForEmployment(listing.employmentType),
          listing.employmentType,
          listing.pay || null,
          listing.shortDescription,
          listing.requirements,
          listing.source,
          listing.applyUrl,
          listing.dateFound,
          status,
          "Apply on the employer's site.",
          listing.expiresAt,
        ],
      );
      updated += 1;
      continue;
    }

    await sql(
      `insert into job_listings (
        id, title, company, city, state, location_label, job_type, pay_info, description,
        apply_email, apply_url, how_to_apply, source_url, source_name, status, is_seed, is_free,
        is_external, employment_type, requirements, date_found, posted_at, expires_at, approved_at
      ) values (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,
        null,$10,$11,$10,$12,$13,false,true,
        true,$14,$15,$16::date,$16::date,coalesce($17::timestamptz, $16::date + interval '30 days'),
        case when $13 = 'approved' then now() else null end
      )`,
      [
        `job-${randomUUID()}`,
        listing.title,
        listing.company,
        listing.city || null,
        listing.state,
        location,
        jobTypeForEmployment(listing.employmentType),
        listing.pay || null,
        listing.shortDescription,
        listing.applyUrl,
        "Apply on the employer's site.",
        listing.source,
        status,
        listing.employmentType,
        listing.requirements,
        listing.dateFound,
        listing.expiresAt,
      ],
    );
    imported += 1;
  }

  return { imported, updated, expired };
}
