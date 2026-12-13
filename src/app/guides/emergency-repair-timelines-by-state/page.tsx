import type { Metadata } from 'next';
import { site } from '@/site.config';
import { guides, repairTimelinesGuide as g } from '@/content/guides';
import { fill } from '@/lib/format';
import { Rich } from '@/lib/rich';
import { pageMeta } from '@/lib/seo';
import { routes } from '@/lib/routes';
import { article, breadcrumbs, faqPage } from '@/lib/schema';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { AnswerBlock } from '@/components/AnswerBlock';
import { SectionHead } from '@/components/SectionHead';
import { Faq } from '@/components/Faq';
import { FinalCta } from '@/components/FinalCta';
import { UpdatedDate } from '@/components/UpdatedDate';
import { JsonLd } from '@/components/JsonLd';

const meta = guides.find((x) => x.slug === 'emergency-repair-timelines-by-state')!;
const path = routes.guide(meta.slug);
const crumbs = [
  { name: 'Home', path: '/' },
  { name: meta.navLabel, path },
];

export const metadata: Metadata = pageMeta({
  title: meta.title,
  description: fill(meta.metaDescription),
  path,
  noindex: meta.draft,
});

export default function RepairTimelinesGuidePage() {
  const sourceKeys = [...new Set(g.states.items.flatMap((i) => i.sources))];
  const sources = sourceKeys.map((k) => site.sources[k]);

  return (
    <article>
      <header data-hero className="wrap pt-8 pb-8 md:pt-12">
        <Breadcrumbs items={crumbs} />
        <p className="eyebrow text-amber-deep">{g.eyebrow}</p>
        <h1 className="m-0 max-w-[900px] text-[38px] leading-[1.05] font-bold tracking-display md:text-[56px]">{meta.h1}</h1>
        <p className="mt-4 mb-0 text-[15px] text-slate">
          By {site.founder}, {site.owner}. Drafted <time dateTime={meta.publishedIso}>{meta.published}</time>.
        </p>
        <UpdatedDate className="mt-1" />
        {meta.draft && <p className="mt-5 mb-0 max-w-[860px] rounded-[12px] bg-sand px-4 py-3 text-[15px] text-midnight">{g.draftNote}</p>}
      </header>

      <section className="wrap pb-6">
        <div className="max-w-[860px]">
          <AnswerBlock heading="The short answer" text={meta.answer} />
        </div>
      </section>

      <section aria-labelledby="why-h" className="wrap py-12 md:py-16">
        <div className="max-w-[760px]">
          <SectionHead id="why-h" title={g.why.heading} />
          {g.why.paragraphs.map((p) => (
            <p key={p} className="mt-4 mb-0 text-lg leading-relaxed text-slate">
              {fill(p)}
            </p>
          ))}
        </div>
      </section>

      <section aria-labelledby="states-h" className="border-y border-line bg-white">
        <div className="wrap py-12 md:py-16">
          <SectionHead id="states-h" title={g.states.heading} intro={g.states.intro} className="mb-6" />
          <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
            {g.states.items.map((t) => (
              <li key={t.place} className="flex flex-col gap-2 rounded-[20px] border border-line bg-white p-6">
                <h3 className="m-0 text-[21px] font-semibold">{t.place}</h3>
                <p className="m-0 leading-relaxed text-slate">{fill(t.text)}</p>
                <p className="mt-auto mb-0 pt-1 text-[13px] text-slate">
                  Source:{' '}
                  {t.sources.map((k, i) => (
                    <span key={k}>
                      {i > 0 && '; '}
                      <a href={site.sources[k].url} rel="noopener">{site.sources[k].label}</a>, checked {site.sources[k].checked}
                    </span>
                  ))}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-5 mb-0 rounded-[12px] bg-sand px-4 py-3 text-[15px] text-midnight">{g.states.note}</p>
        </div>
      </section>

      <section aria-labelledby="night-h" className="on-dark bg-midnight text-white">
        <div className="wrap max-w-[860px] py-12 md:py-16">
          <h2 id="night-h" className="m-0 text-[30px] leading-tight font-bold md:text-[40px]">{g.atNight.heading}</h2>
          <p className="mt-4 mb-0 text-lg leading-relaxed text-fog">
            <Rich text={g.atNight.text} className="text-amber underline hover:text-white" />
          </p>
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-h" className="wrap py-12 md:py-16">
        <SectionHead id="faq-h" title={g.faqHeading} className="mb-6" />
        <Faq items={g.faqs} />
      </section>

      <section aria-labelledby="sources-h" className="wrap pb-14">
        <h2 id="sources-h" className="m-0 text-2xl font-semibold">Sources</h2>
        <ul className="mt-3 mb-0 flex flex-col gap-1.5 pl-5 text-[15px] text-slate">
          {sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} rel="noopener">{s.label}</a>, checked {s.checked}
            </li>
          ))}
        </ul>
      </section>

      <FinalCta position="final" />

      <JsonLd
        data={[
          article({ path, headline: meta.h1, description: fill(meta.metaDescription), published: meta.publishedIso, sources }),
          faqPage(g.faqs),
          breadcrumbs(crumbs),
        ]}
      />
    </article>
  );
}
