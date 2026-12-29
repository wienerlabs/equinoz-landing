'use client'

import { useMemo, useRef } from 'react'
import { useMinute } from '@/lib/clock'
import { home } from '@/lib/content/home'
import type { Lang } from '@/lib/i18n'
import { gsap, prefersReducedMotion, useGSAP } from '@/lib/motion'
import { site } from '@/lib/site'
import { dubaiDayNumber, equinoxesSince, solarDay } from '@/lib/sun'

const DAY_MS = 86_400_000
const FIRST_DAY = Date.UTC(site.since, 0, 1) / DAY_MS
const STEP_DAYS = 10
const HORIZON = 50
const AMPLITUDE = 46
const MAX_DECLINATION = 0.4093

const heightOn = (day: number) => HORIZON - (solarDay(day * DAY_MS).declination / MAX_DECLINATION) * AMPLITUDE

function yearsOfSun(today: number) {
  const share = (day: number) => (day - FIRST_DAY) / (today - FIRST_DAY)
  const points: string[] = []
  for (let day = FIRST_DAY; day < today; day += STEP_DAYS) {
    points.push(`${(share(day) * 1000).toFixed(1)},${heightOn(day).toFixed(1)}`)
  }
  points.push(`1000,${heightOn(today).toFixed(1)}`)
  const lastYear = new Date(today * DAY_MS).getUTCFullYear()
  return {
    curve: `M${points.join('L')}`,
    end: `${heightOn(today).toFixed(1)}%`,
    years: Array.from({ length: lastYear - site.since + 1 }, (_, index) => ({
      year: site.since + index,
      at: share(Date.UTC(site.since + index, 0, 1) / DAY_MS),
    })).filter(({ at }) => at < 0.92),
    equinoxes: equinoxesSince(site.since, today * DAY_MS).map((instant) => share(dubaiDayNumber(instant))),
  }
}

const percent = (value: number) => `${(value * 100).toFixed(2)}%`

export default function Since({ lang, builtDay }: { lang: Lang; builtDay: number }) {
  const root = useRef<HTMLElement>(null)
  const minute = useMinute()
  const today = minute > 0 ? dubaiDayNumber(minute * 60_000) : builtDay
  const sun = useMemo(() => yearsOfSun(today), [today])
  const copy = home.since
  const [before, after] = copy.body[lang].split('{count}')

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const q = gsap.utils.selector(root.current)
      const chart = q('.since-chart')[0] as HTMLElement
      const marks = q('[data-at]') as HTMLElement[]
      const progress = { value: 0 }
      const draw = () => {
        chart.style.setProperty('--drawn', percent(progress.value))
        for (const mark of marks) mark.toggleAttribute('data-on', Number(mark.dataset.at) <= progress.value + 0.001)
      }
      draw()
      gsap.set(q('.since-beam'), { opacity: 1 })
      gsap.set(q('.since-sun'), { opacity: 0, scale: 0.4 })
      gsap
        .timeline({ scrollTrigger: { trigger: chart, start: 'top 96%', end: 'top 60%', scrub: 0.8 } })
        .to(progress, { value: 1, duration: 1, ease: 'none', onUpdate: draw })
        .to(q('.since-beam'), { opacity: 0, duration: 0.12 }, 0.94)
        .to(q('.since-sun'), { opacity: 1, scale: 1, duration: 0.16, ease: 'power2.out' }, 0.92)
      gsap.from(q('.since-digit'), {
        yPercent: 105,
        duration: 1.6,
        ease: 'expo.out',
        stagger: 0.09,
        scrollTrigger: { trigger: q('.since-digits')[0], start: 'top 88%', once: true },
      })
      return () => {
        chart.style.setProperty('--drawn', '100%')
        for (const mark of marks) mark.toggleAttribute('data-on', true)
      }
    },
    { scope: root, dependencies: [today], revertOnUpdate: true },
  )

  const digits = (
    <span className="since-digits -ml-[0.065em] flex overflow-hidden pt-[0.06em] text-[clamp(8rem,38vw,16rem)] font-extralight leading-[0.78] tracking-[-0.06em] lg:text-[clamp(14rem,22vw,21rem)]">
      {[...String(site.since)].map((digit, index) => (
        <span key={index} className="since-digit block">
          {digit}
        </span>
      ))}
    </span>
  )
  const words = (
    <span data-reveal className="serif-accent block text-[clamp(2.6rem,11.4vw,5rem)] leading-[0.98] text-[#fde9cf] lg:text-[clamp(3.6rem,6.4vw,6.4rem)]">
      {copy.words[lang].map((line) => (
        <span key={line} className="lg:block">
          {line}{' '}
        </span>
      ))}
    </span>
  )

  return (
    <section ref={root} aria-labelledby="since-title" className="relative overflow-clip bg-night text-sand">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_82%_78%,rgba(242,166,90,0.16),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-[1440px] px-5 pb-24 pt-8 sm:px-8 lg:px-12 lg:pb-32 lg:pt-10">
        <p className="eyebrow mb-8 text-clay/60" data-reveal>
          {copy.eyebrow[lang]}
        </p>
        <h2 id="since-title">
          <span className="sr-only">{copy.title[lang]}</span>
          <span aria-hidden="true" className="flex flex-col gap-x-[2.4vw] gap-y-6 lg:flex-row lg:items-end">
            {lang === 'tr' ? digits : words}
            {lang === 'tr' ? words : digits}
          </span>
        </h2>
        <div className="mt-10 lg:mt-14 lg:grid lg:grid-cols-12">
          <p data-reveal className="max-w-xl text-lg leading-relaxed text-clay/90 lg:col-span-5 lg:col-start-7 lg:text-xl">
            {before}
            <span className="tabular text-ember">{sun.equinoxes.length}</span>
            {after}
          </p>
        </div>

        <div className="since-chart relative mt-14 lg:mt-16" style={{ ['--drawn' as string]: '100%' }} aria-hidden="true">
          <div className="relative h-28 sm:h-36 lg:h-52">
            <span className="absolute inset-x-[-50vw] top-1/2 h-px bg-sand/20" />
            <svg
              viewBox="0 0 1000 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full overflow-visible"
              style={{ clipPath: 'inset(-20% calc(100% - var(--drawn)) -20% -2%)' }}
            >
              <defs>
                <linearGradient id="since-stroke" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="100">
                  <stop offset="0" stopColor="#ffe6bd" />
                  <stop offset="0.48" stopColor="#f2a65a" />
                  <stop offset="0.52" stopColor="#9eb5a4" stopOpacity="0.6" />
                  <stop offset="1" stopColor="#9eb5a4" stopOpacity="0.25" />
                </linearGradient>
                <linearGradient id="since-fill" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2={HORIZON}>
                  <stop offset="0" stopColor="#f2a65a" stopOpacity="0.4" />
                  <stop offset="1" stopColor="#f2a65a" stopOpacity="0.02" />
                </linearGradient>
                <clipPath id="since-day">
                  <rect x="0" y="0" width="1000" height={HORIZON} />
                </clipPath>
              </defs>
              <path d={`${sun.curve}L1000,${HORIZON}L0,${HORIZON}Z`} fill="url(#since-fill)" clipPath="url(#since-day)" />
              <path d={sun.curve} fill="none" stroke="url(#since-stroke)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            </svg>
            {sun.equinoxes.map((at) => (
              <span
                key={at}
                data-at={at}
                data-on=""
                className="absolute top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-sand transition-transform duration-700 data-on:scale-100 lg:h-1.5 lg:w-1.5"
                style={{ left: percent(at) }}
              />
            ))}
            <span
              className="since-beam absolute inset-y-[-12%] w-px -translate-x-1/2 bg-[linear-gradient(180deg,transparent,rgba(255,236,210,0.9)_30%,rgba(255,236,210,0.9)_70%,transparent)] opacity-0 shadow-[0_0_24px_6px_rgba(242,166,90,0.35)]"
              style={{ left: 'var(--drawn)' }}
            />
            <span className="absolute left-full" style={{ top: sun.end }}>
              <span className="since-sun absolute -translate-x-1/2 -translate-y-1/2">
                <span className="block h-4 w-4 rounded-full bg-[#fff4e0] shadow-[0_0_28px_10px_rgba(242,166,90,0.55),0_0_90px_40px_rgba(242,166,90,0.22)]" />
              </span>
            </span>
          </div>
          <div className="tabular relative mt-6 h-8 text-sm text-clay/70">
            {sun.years.map(({ year, at }, index) => (
              <span
                key={year}
                data-at={at}
                data-on=""
                className={`absolute top-0 opacity-20 transition-opacity duration-700 data-on:opacity-100 ${
                  index === 0 ? 'text-lg leading-none text-ember lg:text-2xl' : 'hidden lg:block'
                }`}
                style={{ left: percent(at) }}
              >
                {year}
              </span>
            ))}
            <span className="absolute right-0 top-0 text-sand">{copy.today[lang]}</span>
          </div>
        </div>
        <p data-reveal className="mt-6 max-w-md text-sm leading-relaxed text-clay/60">
          {copy.chart[lang]}
        </p>
      </div>
    </section>
  )
}
