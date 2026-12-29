import { accessPathForSession } from "@/lib/access-links";

export async function PermanentAccessLinks({ sessionIds }: { sessionIds: string[] }) {
  if (sessionIds.length === 0) return null;
  const links = await Promise.all(
    sessionIds.map(async (sessionId) => ({
      sessionId,
      path: await accessPathForSession(sessionId),
    })),
  );

  return (
    <div className="mt-6 rounded-2xl border border-line bg-white p-4">
      <p className="text-sm font-semibold text-navy">Permanent access link</p>
      <p className="mt-2 text-sm leading-6 text-muted">
        Bookmark this signed link. It is tied to your Stripe checkout session and does not expire.
      </p>
      <ul className="mt-3 space-y-2">
        {links.map((link) => (
          <li key={link.sessionId}>
            <a className="break-all text-sm font-semibold text-navy" href={link.path}>
              {link.path}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
