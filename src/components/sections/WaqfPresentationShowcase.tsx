import { ArrowLeft, ArrowRight, BarChart3, Film, Play } from 'lucide-react';
import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { CountUpNumber } from '@/components/library/profile/profileShared';
import { getLibraryProfileContent, libraryProfileRoute } from '@/data/library/profile';
import { useInView } from '@/hooks/useInView';
import type { Locale } from '@/i18n/content';
import { useI18n } from '@/i18n/useI18n';

/** The presentation's reel length — the chapters LibraryProfilePage plays, in order. */
const CHAPTER_COUNT = 13;

const labels: Record<Locale, { chapters: string; start: string; screen: string }> = {
  ar: {
    chapters: `${CHAPTER_COUNT} فصلًا تفاعليًا`,
    start: 'ابدأ العرض التعريفي',
    screen: 'شاهد العرض التعريفي لوقف أويس القرني',
  },
  en: {
    chapters: `${CHAPTER_COUNT} interactive chapters`,
    start: 'Start the presentation',
    screen: 'Watch the Veysel Karani Waqf presentation',
  },
  tr: {
    chapters: `${CHAPTER_COUNT} etkileşimli bölüm`,
    start: 'Tanıtım sunumunu başlat',
    screen: 'Veysel Karani Vakfı tanıtım sunumunu izleyin',
  },
};

/** "First: Creating the Waqf" → "Creating the Waqf" — chips carry the chapter number instead. */
const chipTitle = (heading: string) => {
  const [, ...rest] = heading.split(/[:：]/);
  return rest.join(':').trim() || heading.trim();
};

/** Faint diamond lattice in the brand geometry, drawn white for the crimson stage. */
const latticeStyle: CSSProperties = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg width='44' height='44' viewBox='0 0 44 44' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M22 0L44 22 22 44 0 22z' fill='none' stroke='%23ffffff' stroke-opacity='0.06'/%3E%3C/svg%3E\")",
};

/**
 * «العرض التعريفي» on the About page: a cinematic teaser of the library's
 * presentation (/library/profile) — a projector screen, its chapters and the
 * headline "Owais in Numbers". All copy comes from the presentation's own
 * content, so dashboard edits there show here too.
 */
export default function WaqfPresentationShowcase() {
  const { locale, isRtl } = useI18n();
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.25 });
  const content = getLibraryProfileContent(locale);
  const text = labels[locale] ?? labels.ar;
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const arrowNudge = isRtl ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1';

  // Real chapter numbers on the reel (see LibraryProfilePage's chapter order).
  const chapters = [
    { number: 4, title: content.story.heading },
    { number: 6, title: content.cycle.heading },
    { number: 8, title: content.investment.heading },
    { number: 9, title: content.tracks.heading },
    { number: 11, title: content.numbers.heading },
  ].filter((chapter) => chapter.title?.trim());
  const stats = (content.numbers.capital.stats ?? []).slice(0, 3);
  const stageStyle: CSSProperties = {
    background: `radial-gradient(130% 120% at ${isRtl ? '100%' : '0%'} 0%, #7d070c 0%, #4d0306 40%, #240002 78%, #160001 100%)`,
  };

  return (
    <section
      ref={ref}
      id="about-waqf-presentation"
      aria-labelledby="about-waqf-presentation-title"
      className="relative isolate overflow-hidden rounded-[26px] text-white shadow-[0_32px_80px_rgba(77,3,6,0.28)] ring-1 ring-primary-900/20"
      style={stageStyle}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={latticeStyle} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -start-40 -z-10 h-[26rem] w-[26rem] rounded-full border border-white/[0.07]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -start-24 -z-10 h-64 w-64 rounded-full border border-white/[0.07]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
      />

      <div className="grid lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
        <div className="relative px-6 pb-8 pt-2 text-start sm:px-8 lg:py-12 lg:pe-6 lg:ps-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold text-primary-100 ring-1 ring-white/15 backdrop-blur">
            <Film className="h-3.5 w-3.5" aria-hidden="true" />
            {content.meta.title}
            <span aria-hidden="true" className="text-white/40">·</span>
            <span className="font-semibold text-white/75">{text.chapters}</span>
          </span>

          <h2
            id="about-waqf-presentation-title"
            className="mt-5 text-balance font-brand text-[1.75rem] font-bold leading-snug text-white sm:text-4xl lg:text-[2.6rem]"
          >
            {content.hero.title}
          </h2>
          <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-white/75 md:text-base">
            {content.meta.seoDescription}
          </p>

          {chapters.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2" aria-label={content.labels.chapter}>
              {chapters.map((chapter) => (
                <li
                  key={chapter.number}
                  className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] py-1 pe-3.5 ps-1 text-xs font-semibold text-white/85 ring-1 ring-white/10"
                >
                  <span
                    dir="ltr"
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-600 text-[10px] font-bold tabular-nums text-white"
                  >
                    {String(chapter.number).padStart(2, '0')}
                  </span>
                  {chipTitle(chapter.title)}
                </li>
              ))}
            </ul>
          )}

          {stats.length > 0 && (
            <div className="mt-7">
              <p className="text-[11px] font-semibold tracking-wide text-white/55">
                {content.numbers.heading} · {content.labels.untilDate}
              </p>
              <dl className="mt-2.5 grid grid-cols-3 overflow-hidden rounded-2xl bg-white/[0.05] ring-1 ring-white/10">
                {stats.map((stat, index) => (
                  <div
                    key={`${stat.label}-${index}`}
                    className={`flex flex-col-reverse px-2 py-3.5 text-center sm:px-3 ${index > 0 ? 'border-s border-white/10' : ''}`}
                  >
                    <dt className="mt-1 text-[11px] leading-snug text-white/65 sm:text-xs">{stat.label}</dt>
                    <dd className="text-xl font-bold text-white sm:text-2xl" dir="ltr">
                      <CountUpNumber
                        value={stat.value}
                        suffix={stat.suffix}
                        decimals={stat.decimals}
                        start={inView}
                        duration={1800}
                      />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              to={libraryProfileRoute}
              className="btn-border-run btn-border-run--sheen-tint group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 font-bold text-primary-800 shadow-[0_14px_36px_rgba(0,0,0,0.3)] transition-colors hover:bg-primary-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              {text.start}
              <ArrowIcon className={`h-4 w-4 transition-transform duration-300 ${arrowNudge}`} aria-hidden="true" />
            </Link>
            <Link
              to={`${libraryProfileRoute}#profile-numbers`}
              className="btn-border-run btn-border-run--light inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/35 bg-white/5 px-6 font-bold text-white transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <BarChart3 className="h-4 w-4" aria-hidden="true" />
              {content.labels.watchNumbers}
            </Link>
          </div>
        </div>

        {/* The projector screen: first on phones, beside the copy from lg up. */}
        <div className="order-first p-3 sm:p-4 lg:order-none lg:py-10 lg:pe-10 lg:ps-2">
          <Link
            to={libraryProfileRoute}
            aria-label={text.screen}
            className="group/screen relative block aspect-[16/10] overflow-hidden rounded-[20px] bg-dark-950 shadow-[0_26px_60px_rgba(0,0,0,0.45)] ring-1 ring-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <img
              src={content.hero.image}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover/screen:scale-[1.06]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/35"
            />

            <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-3.5 sm:p-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/35 px-3 py-1 text-[11px] font-bold text-white ring-1 ring-white/20 backdrop-blur-md">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary-400 motion-safe:animate-pulse" />
                {content.hero.eyebrow}
              </span>
              <span
                dir="ltr"
                className="rounded-full bg-black/35 px-2.5 py-1 text-[11px] font-bold tabular-nums tracking-wider text-white/85 ring-1 ring-white/15 backdrop-blur-md"
              >
                01 / {CHAPTER_COUNT}
              </span>
            </div>

            <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
              <span className="relative flex h-[4.5rem] w-[4.5rem] items-center justify-center sm:h-24 sm:w-24">
                <span className="absolute inset-0 rounded-full bg-primary-500/45 motion-safe:animate-[ping_2.4s_cubic-bezier(0,0,0.2,1)_infinite]" />
                <span className="relative flex h-full w-full items-center justify-center rounded-full bg-primary-600 text-white shadow-[0_18px_44px_rgba(195,7,16,0.55)] ring-4 ring-white/25 transition-transform duration-300 group-hover/screen:scale-110">
                  <Play className="h-7 w-7 translate-x-0.5 fill-current sm:h-9 sm:w-9" />
                </span>
              </span>
            </span>

            <div className="absolute inset-x-0 bottom-0 p-3.5 text-start sm:p-5">
              <p className="font-brand text-base font-bold text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] sm:text-xl">
                {content.hero.slogan}
              </p>
              <div aria-hidden="true" className="mt-2.5 flex gap-1">
                {Array.from({ length: CHAPTER_COUNT }, (_, index) => (
                  <span
                    key={index}
                    className={`h-1 flex-1 rounded-full ${index === 0 ? 'bg-primary-400' : 'bg-white/25'}`}
                  />
                ))}
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
