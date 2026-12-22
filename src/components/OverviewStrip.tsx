import { ArrowUpRight, Film, Music2 } from 'lucide-react'
import { Release, ReleaseStatus } from '../types'
import { daysUntil, formatReleaseDate } from '../utils/format'

interface OverviewStripProps {
  releases: Release[]
  activeStatus: ReleaseStatus | 'all' | 'upcoming'
  onSelectStatus: (status: ReleaseStatus | 'all' | 'upcoming') => void
  onOpenRelease: (release: Release) => void
}

export function OverviewStrip({
  releases,
  activeStatus,
  onSelectStatus,
  onOpenRelease,
}: OverviewStripProps) {
  const upcoming = releases
    .filter((r) => r.status !== 'released')
    .sort((a, b) => a.releaseDate.localeCompare(b.releaseDate))
  const released = releases.filter((r) => r.status === 'released')
  const inProgress = releases.filter(
    (r) => r.status === 'in_production' || r.status === 'final_review',
  )
  const filmCount = releases.filter((r) => r.type === 'film').length
  const musicCount = releases.filter((r) => r.type === 'music').length

  const nextDrop = upcoming[0]
  const nextDays = nextDrop ? daysUntil(nextDrop.releaseDate) : null

  return (
    <section className="mb-8 flex flex-col gap-6 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
      {/* Left: editorial heading */}
      <div className="min-w-0">
        <div className="mb-2 flex items-center gap-3 text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
          <span className="inline-flex items-center gap-1.5">
            <Film className="h-3 w-3 text-zinc-400" />
            {filmCount} {filmCount === 1 ? 'film' : 'films'}
          </span>
          <span className="text-zinc-700">/</span>
          <span className="inline-flex items-center gap-1.5">
            <Music2 className="h-3 w-3 text-zinc-400" />
            {musicCount} {musicCount === 1 ? 'track' : 'tracks'}
          </span>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
          Release{' '}
          <span className="font-serif text-[1.12em] font-normal italic text-zinc-300">
            slate
          </span>
        </h1>
        <p className="mt-1.5 max-w-md text-sm leading-relaxed text-zinc-400">
          Every upcoming cut, single, and archive drop across the studio—kept quiet, current, and ready to ship.
        </p>

        {/* Quiet clickable summary metrics */}
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2.5">
          <button
            type="button"
            onClick={() =>
              onSelectStatus(activeStatus === 'upcoming' ? 'all' : 'upcoming')
            }
            className={`group flex items-baseline gap-2 text-left transition-opacity cursor-pointer ${
              activeStatus === 'all' || activeStatus === 'upcoming'
                ? 'opacity-100'
                : 'opacity-55 hover:opacity-90'
            }`}
          >
            <span className="font-mono text-xl font-medium text-zinc-50 tabular-nums">
              {upcoming.length}
            </span>
            <span className="text-xs font-medium text-zinc-400 underline-offset-4 group-hover:text-zinc-200 group-hover:underline">
              Upcoming
            </span>
          </button>

          <span className="h-4 w-px bg-white/10" />

          <button
            type="button"
            onClick={() =>
              onSelectStatus(activeStatus === 'in_production' ? 'all' : 'in_production')
            }
            className={`group flex items-baseline gap-2 text-left transition-opacity cursor-pointer ${
              activeStatus === 'all' || activeStatus === 'in_production'
                ? 'opacity-100'
                : 'opacity-55 hover:opacity-90'
            }`}
          >
            <span className="font-mono text-xl font-medium text-sky-300 tabular-nums">
              {inProgress.length}
            </span>
            <span className="text-xs font-medium text-zinc-400 underline-offset-4 group-hover:text-zinc-200 group-hover:underline">
              Active
            </span>
          </button>

          <span className="h-4 w-px bg-white/10" />

          <button
            type="button"
            onClick={() =>
              onSelectStatus(activeStatus === 'released' ? 'all' : 'released')
            }
            className={`group flex items-baseline gap-2 text-left transition-opacity cursor-pointer ${
              activeStatus === 'all' || activeStatus === 'released'
                ? 'opacity-100'
                : 'opacity-55 hover:opacity-90'
            }`}
          >
            <span className="font-mono text-xl font-medium text-emerald-300 tabular-nums">
              {released.length}
            </span>
            <span className="text-xs font-medium text-zinc-400 underline-offset-4 group-hover:text-zinc-200 group-hover:underline">
              Released
            </span>
          </button>
        </div>
      </div>

      {/* Right: compact "Next up" premiere card */}
      {nextDrop && (
        <button
          type="button"
          onClick={() => onOpenRelease(nextDrop)}
          className="group relative flex w-full max-w-md items-center gap-4 overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.03] p-3 pr-4 text-left transition-all hover:border-white/20 hover:bg-white/[0.05] lg:w-[370px] cursor-pointer"
        >
          <div
            className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-35"
            style={{ backgroundColor: nextDrop.accent }}
          />
          <img
            src={nextDrop.coverUrl}
            alt={nextDrop.title}
            className="relative h-16 w-16 shrink-0 rounded-xl object-cover ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div className="relative min-w-0 flex-1">
            <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider uppercase text-zinc-400">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: nextDrop.accent }}
              />
              <span>Next Drop</span>
              <span className="text-zinc-600">·</span>
              <span className="text-zinc-200 tabular-nums">
                {nextDays === 0
                  ? 'Today'
                  : nextDays === 1
                    ? 'Tomorrow'
                    : nextDays !== null && nextDays > 1
                      ? `In ${nextDays}d`
                      : formatReleaseDate(nextDrop.releaseDate, true)}
              </span>
            </div>
            <p className="mt-1 truncate text-sm font-semibold text-zinc-50">
              {nextDrop.title}
            </p>
            <p className="mt-0.5 truncate text-xs text-zinc-400">
              {nextDrop.format} · {formatReleaseDate(nextDrop.releaseDate)}
            </p>
          </div>
          <ArrowUpRight className="relative h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200" />
        </button>
      )}
    </section>
  )
}
