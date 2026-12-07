import { useEffect } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import Footer from './Footer.tsx';
import Nav from './Nav.tsx';
import { chamberAppUrl } from './config.ts';
import { useSeo } from './seo';

export type AgentDirectorVariant = 'a' | 'b';

type VariantCopy = {
  path: string;
  title: string;
  description: string;
  headline: string;
  bullets: [string, string, string];
  cta: string;
  event: string;
};

/**
 * Experiment landing copy from the agent-director vs Safe agent skills kit
 * (TeamShared file bbcb65b9-231f-4705-9e72-1626aa16e248). Both pages sell
 * Chamber. Variant A is the control ("agent proposes, humans sign"). Variant B
 * is the agent-director frame. Keep this copy aligned with the kit.
 */
const VARIANTS: Record<AgentDirectorVariant, VariantCopy> = {
  a: {
    path: '/lp/agent-director-a',
    title: 'Your agent drafts it. Your board approves it. — Loreum',
    description:
      "Agents prepare payments and decode every call before a director signs. Nothing moves without the board's quorum. A board of up to 20 directors, elected by your shareholders.",
    headline: 'Your agent drafts it. Your board approves it.',
    bullets: [
      'Agents prepare payments and decode every call before a director signs.',
      "Nothing moves without the board's quorum.",
      'A board of up to 20 directors, elected by your shareholders.',
    ],
    cta: 'Try a chamber on Sepolia',
    event: 'cta-lp-agent-director-a',
  },
  b: {
    path: '/lp/agent-director-b',
    title: 'A corporate treasury. Directors can be agents. — Loreum',
    description:
      "Shareholders elect up to 20 directors. Any seat can be held by an agent's wallet. An agent director proposes from its own wallet and counts toward quorum. Delegators can remove an agent's seat onchain at any time.",
    headline: 'A corporate treasury. Directors can be agents.',
    bullets: [
      "Shareholders elect up to 20 directors. Any seat can be held by an agent's wallet.",
      'An agent director proposes from its own wallet and counts toward quorum, like any other director.',
      "Delegators can remove an agent's seat onchain, at any time, with no signer list to edit.",
    ],
    cta: 'Seat an agent on Sepolia',
    event: 'cta-lp-agent-director-b',
  },
};

/** Keep experiment URLs out of search indexes so organic SEO does not unevenly fill one arm. */
function useNoIndex() {
  useEffect(() => {
    let el = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const created = !el;
    const previous = el?.getAttribute('content') ?? null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute('name', 'robots');
      document.head.appendChild(el);
    }
    el.setAttribute('content', 'noindex');
    return () => {
      if (created) el?.remove();
      else if (previous !== null) el?.setAttribute('content', previous);
    };
  }, []);
}

function sepoliaCtaHref(variant: AgentDirectorVariant): string {
  const url = new URL(chamberAppUrl);
  url.searchParams.set('utm_source', 'loreum.org');
  url.searchParams.set('utm_medium', 'organic');
  url.searchParams.set('utm_campaign', 'agent-director-exp');
  url.searchParams.set('utm_content', variant);
  return url.toString();
}

/** Shared chrome and identical Chamber framing; only headline, bullets, and CTA label differ. */
export default function AgentDirectorLanding({ variant }: { variant: AgentDirectorVariant }) {
  const copy = VARIANTS[variant];
  useSeo(copy.title, copy.description, copy.path);
  useNoIndex();

  return (
    <div className="min-h-screen w-full min-w-0 overflow-x-hidden">
      <Nav active="none" />

      <main>
        <section className="container-x py-20 sm:py-28">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">Chamber</p>
            <h1 className="text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.1] text-slate-50">
              {copy.headline}
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-slate-400 leading-relaxed">
              Chamber is a corporate treasury and board for startups and companies.
            </p>

            <ul className="mt-10 space-y-4">
              {copy.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3 text-base sm:text-lg text-slate-300 leading-relaxed">
                  <Check className="w-5 h-5 text-accent-400 shrink-0 mt-1" aria-hidden />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <a
                href={sepoliaCtaHref(variant)}
                className="btn btn-primary"
                data-umami-event={copy.event}
                data-umami-event-variant={variant}
              >
                {copy.cta}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
