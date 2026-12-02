import { getSiteInfo, getSocial } from "@/lib/data";

const telHref = (n: string) => `tel:${n.replace(/[^\d+]/g, "")}`;

function Row({ icon, title, children }: { icon: string; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-5">
      <span className="grid size-14 shrink-0 place-items-center rounded-full bg-brass/15 text-xl text-brass">
        <i className={icon} aria-hidden="true" />
      </span>
      <div>
        <h3 className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/55">{title}</h3>
        <p className="text-[17px] leading-7 text-white">{children}</p>
      </div>
    </li>
  );
}

// Dark info panel next to the form: address, phones, email, social links.
export default async function ContactInfo() {
  const [{ name, contact, address }, { social }] = await Promise.all([getSiteInfo(), getSocial()]);
  const link = "transition-colors hover:text-brass";
  return (
    <div className="relative h-full overflow-hidden rounded-3xl bg-gradient-to-br from-charcoal to-ink p-8 text-white shadow-lift sm:p-10">
      <div className="pointer-events-none absolute -bottom-24 -right-24 size-72 rounded-full bg-brass/15 blur-3xl" aria-hidden="true" />
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brass">Reach us</p>
      <h2 className="mt-3 font-heading text-4xl font-medium leading-tight">{name}</h2>
      <p className="mt-3 max-w-sm text-white/70">Questions about a room, an offer or your stay? Call, write or drop in, we are happy to help.</p>

      <ul className="relative mt-9 space-y-7">
        <Row icon="fa-regular fa-location-dot" title="Address">
          {address.line1}
          <br />
          {address.city}
        </Row>
        {contact.phones.length > 0 && (
          <Row icon="fa-regular fa-phone" title="Phone">
            {contact.phones.map((p) => (
              <span key={p} className="block">
                <a href={telHref(p)} className={link}>
                  {p}
                </a>
              </span>
            ))}
          </Row>
        )}
        {contact.email && (
          <Row icon="fa-regular fa-envelope" title="Email">
            <a href={`mailto:${contact.email}`} className={`${link} break-all`}>
              {contact.email}
            </a>
          </Row>
        )}
      </ul>

      {social.length > 0 && (
        <ul className="relative mt-10 flex gap-2.5 border-t border-white/10 pt-7">
          {social.map((s) => (
            <li key={s.url}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.title}
                className="grid size-11 place-items-center rounded-full bg-white/10 transition hover:-translate-y-1 hover:bg-brass"
              >
                {s.icon ? <i className={s.icon} aria-hidden="true" /> : s.title}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
