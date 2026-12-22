import { Film, Music2 } from 'lucide-react'
import { Release, ReleaseStatus } from '../types'
import {
  formatRelativeRelease,
  formatReleaseDate,
  getChecklistProgress,
} from '../utils/format'
import { StatusControl } from './StatusControl'

interface GalleryViewProps {
  releases: Release[]
  selectedId: string | null
  onSelect: (release: Release) => void
  onStatusChange: (id: string, status: ReleaseStatus) => void
}

export function GalleryView({
  releases,
  selectedId,
  onSelect,
  onStatusChange,
}: GalleryViewProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {releases.map((release) => {
        const isSelected = release.id === selectedId
        const progress = getChecklistProgress(release)
        const relative = formatRelativeRelease(release.releaseDate, release.status)
        const isOverdue =
          release.status !== 'released' && relative.includes('overdue')

        return (
          <article
            key={release.id}
            onClick={() => onSelect(release)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onSelect(release)
              }
            }}
            className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border bg-[#0f0f13] transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30 ${
              isSelected ? 'border-white/35 ring-1 ring-white/15' : 'border-white/[0.08]'
            }`}
          >
            {/* Subtle ambient glow behind card on hover */}
            <div
              className="pointer-events-none absolute -top-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25"
              style={{ backgroundColor: release.accent }}
            />

            {/* Cover Art */}
            <div className="relative aspect-square w-full overflow-hidden bg-zinc-950">
              <img
                src={release.coverUrl}
                alt={release.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              {/* Soft bottom vignette for contrast */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0f0f13] via-[#0f0f13]/40 to-transparent" />

              {/* Top floating status + code */}
              <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                <span className="rounded-full border border-white/15 bg-black/55 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-200 backdrop-blur-md">
                  {release.code}
                </span>
                <div className="rounded-full bg-black/65 backdrop-blur-md">
                  <StatusControl
                    status={release.status}
                    compact
                    align="right"
                    onChange={(next) => onStatusChange(release.id, next)}
                  />
                </div>
              </div>

              {/* Readiness sliver along bottom edge of art */}
              {progress.total > 0 && (
                <div className="absolute inset-x-0 bottom-0 h-[2px] bg-white/10">
                  <div
                    className="h-full transition-all duration-300"
                    style={{
                      width: `${progress.pct}%`,
                      backgroundColor:
                        progress.pct === 100 ? '#34d399' : release.accent,
                    }}
                  />
                </div>
              )}
            </div>

            {/* Metadata */}
            <div className="relative flex flex-1 flex-col p-4 pt-3">
              <div className="flex items-center justify-between gap-2 text-[11px] text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  {release.type === 'film' ? (
                    <Film className="h-3 w-3 text-zinc-400" />
                  ) : (
                    <Music2 className="h-3 w-3 text-zinc-400" />
                  )}
                  <span>{release.format}</span>
                </span>
                {release.runtime && (
                  <span className="font-mono text-[10px] text-zinc-500 tabular-nums">
                    {release.runtime}
                  </span>
                )}
              </div>

              <h3 className="mt-1.5 truncate text-[16px] font-semibold tracking-tight text-zinc-50 group-hover:text-white">
                {release.title}
              </h3>

              <p className="mt-1 mb-4 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                {release.logline || 'No logline added yet.'}
              </p>

              <div className="mt-auto flex items-center justify-between border-t border-white/[0.06] pt-3 text-[11px]">
                <span className="font-mono text-zinc-300 tabular-nums">
                  {formatReleaseDate(release.releaseDate)}
                </span>
                <span
                  className={`font-mono tabular-nums ${
                    isOverdue
                      ? 'text-rose-400'
                      : release.status === 'released'
                        ? 'text-emerald-400/80'
                        : 'text-zinc-500'
                  }`}
                >
                  {relative}
                </span>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
