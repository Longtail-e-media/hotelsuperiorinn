/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { site } from "@/config/site";
import { getMenus, getSiteInfo, getSocial } from "@/lib/data";

const telHref = (n: string) => `tel:${n.replace(/[^\d+]/g, "")}`;

// Site footer plus the floating WhatsApp button (desktop; phones have the bottom bar instead).
export default async function Footer() {
  const [{ name, logo, contact, address }, { social, ota }, menus] = await Promise.all([getSiteInfo(), getSocial(), getMenus()]);
  const heading = "mb-6 font-heading text-2xl font-semibold text-white after:mt-3 after:block after:h-0.5 after:w-10 after:bg-brass";
  const linkCls = "transition-colors hover:text-brass";
  const icon = "mt-1.5 w-5 shrink-0 text-center text-brass";
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} ${address.line1} ${address.city}`)}`;

  return (
    <>
      <footer className="relative bg-gradient-to-b from-[#2e2e32] to-ink text-[15px] leading-7 text-white/70">
        <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-brass to-transparent" aria-hidden="true" />

        {/* call to action */}
        <div className="wrap">
          <div className="flex flex-col items-center justify-between gap-6 border-b border-white/10 py-12 text-center md:flex-row md:text-left">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brass">Plan your stay</p>
              <p className="mt-2 font-heading text-3xl font-medium text-white md:text-4xl">Book direct for the best rate</p>
            </div>
            <Link href="/#booking" className="hs-btn !border-brass !bg-brass hover:!border-white hover:!bg-white hover:!text-charcoal">
              Check availability <i className="fa-regular fa-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="wrap grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-4">
            {logo ? (
              <img src={logo} alt={name} className="h-24 w-auto brightness-0 invert" />
            ) : (
              <h3 className="font-heading text-2xl font-semibold text-white">{name}</h3>
            )}
            <p className="mt-5 max-w-sm">{site.description}</p>
            {social.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {social.map((s) => (
                  <li key={s.url}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.title}
                      className="grid size-11 place-items-center rounded-full bg-white/10 text-white transition hover:-translate-y-1 hover:bg-brass"
                    >
                      {s.icon ? <i className={s.icon} aria-hidden="true" /> : s.title}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {menus.footer.length > 0 && (
            <nav className="lg:col-span-2" aria-label="Footer">
              <h3 className={heading}>Quick links</h3>
              <ul className="space-y-2">
                {menus.footer.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={`${linkCls} group inline-flex items-center gap-2`}>
                      <i className="fa-regular fa-angle-right text-xs text-brass transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="lg:col-span-3">
            <h3 className={heading}>Contact us</h3>
            <ul className="space-y-3.5">
              <li className="flex gap-3">
                <i className={`fa-solid fa-location-dot ${icon}`} aria-hidden="true" />
                <a href={mapHref} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  {address.line1}
                  <br />
                  {address.city}
                </a>
              </li>
              {contact.phones.length > 0 && (
                <li className="flex gap-3">
                  <i className={`fa-solid fa-phone ${icon}`} aria-hidden="true" />
                  <span>
                    {contact.phones.map((p) => (
                      <span key={p} className="block">
                        <a href={telHref(p)} className={linkCls}>
                          {p}
                        </a>
                      </span>
                    ))}
                  </span>
                </li>
              )}
              {contact.email && (
                <li className="flex gap-3">
                  <i className={`fa-solid fa-envelope ${icon}`} aria-hidden="true" />
                  <a href={`mailto:${contact.email}`} className={`${linkCls} break-all`}>
                    {contact.email}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="lg:col-span-3">
            {ota.length > 0 && (
              <>
                <h3 className={heading}>Book on</h3>
                <ul className="mb-8 flex flex-wrap gap-3">
                  {ota.map((o) => (
                    <li key={o.url} title={o.title}>
                      <a href={o.url} target="_blank" rel="noopener noreferrer" className="block rounded-lg bg-white p-1 transition hover:-translate-y-1">
                        {o.image ? <img src={o.image} alt={o.title} className="h-9 w-auto" /> : <i className={o.icon} />}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">We accept</h3>
            <ul className="flex items-center gap-3">
              {["visa", "paypal", "mastercard"].map((c) => (
                <li key={c} className="rounded-md bg-white/95 px-2 py-1">
                  <img src={`/img/icon/${c}.png`} alt={c} className="h-6 w-auto" />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 py-6 text-center text-sm">
          <div className="wrap flex flex-col items-center justify-between gap-2 md:flex-row">
            <span>© {new Date().getFullYear()} {name}. All Rights Reserved.</span>
            <span>
              Developed by{" "}
              <a href="https://longtail.info/" className="text-white transition-colors hover:text-brass">
                Longtail e-media
              </a>
            </span>
          </div>
        </div>
      </footer>

      <a
        href={`https://wa.me/${contact.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid size-[52px] place-items-center rounded-full bg-[#25d366] shadow-lg transition hover:scale-110 max-lg:hidden"
      >
        <img src="/img/icon/whatsapp.png" alt="" className="size-8" />
      </a>
    </>
  );
}
