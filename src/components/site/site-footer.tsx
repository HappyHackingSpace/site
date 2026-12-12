import Image from "next/image";
import Link from "@/i18n/link";
import { NightScene } from "@/components/fox/night-scene";
import { links, socials } from "@/lib/links";
import { org, registry } from "@/lib/organization";
import { sitemap } from "@/lib/sitemap";
import { LanguagePicker } from "@/components/i18n/language-picker";
import { getT } from "@/i18n/server";
import { fmt } from "@/i18n/rich";
import { NewsletterForm } from "@/components/newsletter-form";

const machines = [
  ["llms.txt", "/llms.txt"],
  ["events.ics", "/events.ics"],
  ["feed.xml", "/feed.xml"],
  ["spaceapi.json", "/spaceapi.json"],
];

export async function SiteFooter() {
  const { t } = await getT();
  const newsletter = Boolean(process.env.LOOPS_API_KEY) || process.env.NODE_ENV === "development";
  return (
    <footer>
      {/* Only where the mailing list is set up, so the form never fails for a visitor; always on the dev server for previewing. */}
      {newsletter && (
        <div className="mx-auto mt-32 max-w-7xl border-t border-white/[0.08] px-5 py-14 lg:grid lg:grid-cols-[1.2fr_2fr]">
          <div />
          <div className="max-w-xl">
            <p className="font-pixel text-[12px] text-ash">{t.blog.index.newsletterTitle}</p>
            <p className="mt-3 text-xl leading-snug text-white">{t.blog.index.newsletterLead}</p>
            <div className="mt-6">
              <NewsletterForm compact />
            </div>
          </div>
        </div>
      )}
      <div className={`mx-auto max-w-7xl border-t border-white/[0.08] px-5 pb-12 pt-12 text-sm text-ash ${newsletter ? "" : "mt-32"}`}>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_0.9fr_2.6fr_0.8fr_auto]">
          <div>
            <Image
              src="/flag.svg"
              alt="Happy Hacking Space"
              width={48}
              height={40}
            />
            <p className="mt-4 max-w-sm">
              {fmt(t.common.footer.identity, {
                publicName: org.publicName,
                legalName: org.legalName,
                registry,
              })}
            </p>
          </div>
          <address className="not-italic">
            {org.address.lines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
            <a
              href={`mailto:${org.email}`}
              className="mt-2 block hover:text-white"
            >
              {org.email}
            </a>
          </address>
          <nav
            aria-label={t.common.footer.sitemap}
            className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4"
          >
            {sitemap.map(([name, list]) => (
              <div key={name}>
                <p className="font-pixel text-[11px] text-flag/70">{t.client.nav.groups[name]}</p>
                <ul className="mt-2 space-y-1.5">
                  {list.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className="hover:text-white">
                        {t.client.nav[label]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <ul className="space-y-1.5">
            {socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} className="hover:text-white">
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a href={links.join} className="hover:text-white">
                WhatsApp
              </a>
            </li>
            <li className="pt-2">
              <LanguagePicker />
            </li>
            {machines.map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  className="font-pixel text-[11px] hover:text-white"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <span className="font-pixel text-[11px]">{t.common.footer.signoff}</span>
        </div>
      </div>
      <NightScene />
    </footer>
  );
}
