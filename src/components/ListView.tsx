import { ChevronRight, Film, Link2, Music2 } from 'lucide-react'
import { Release, ReleaseStatus } from '../types'
import {
  formatRelativeRelease,
  formatReleaseDate,
  getChecklistProgress,
} from '../utils/format'
import { StatusControl } from './StatusControl'

interface ListViewProps {
  releases: Release[]
  selectedId: string | null
  onSelect: (release: Release) => void
  onStatusChange: (id: string, status: ReleaseStatus) => void
}

export function ListView({
  releases,
  selectedId,
  onSelect,
  onStatusChange,
}: ListViewProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.018]">
      {/* Desktop header row */}
      <div className="hidden grid-cols-[minmax(260px,2.2fr)_110px_150px_140px_130px_72px] items-center gap-4 border-b border-white/[0.07] bg-white/[0.02] px-5 py-2.5 text-[11px] font-medium tracking-wider text-zinc-500 uppercase md:grid">
        <span>Release</span>
        <span>Type</span>
        <span>Stage</span>
        <span>Release Date</span>
        <span>Readiness</span>
        <span className="text-right">Links</span>
      </div>

      <div className="divide-y divide-white/[0.06]">
        {releases.map((release) => {
          const isSelected = release.id === selectedId
          const progress = getChecklistProgress(release)
          const relative = formatRelativeRelease(release.releaseDate, release.status)
          const isOverdue =
            release.status !== 'released' && relative.includes('overdue')
          const isSoon =
            release.status !== 'released' &&
            (relative === 'Drops today' || relative === 'Tomorrow')

          return (
            <div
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
              className={`group relative cursor-pointer transition-colors focus:outline-none focus-visible:bg-white/[0.06] ${
                isSelected ? 'bg-white/[0.06]' : 'hover:bg-white/[0.035]'
              }`}
            >
              {/* Subtle left accent bar on selection */}
              {isSelected && (
                <span
                  className="absolute inset-y-2 left-0 w-[2px] rounded-full"
                  style={{ backgroundColor: release.accent }}
                />
              )}

              {/* Desktop row */}
              <div className="hidden grid-cols-[minmax(260px,2.2fr)_110px_150px_140px_130px_72px] items-center gap-4 px-5 py-3.5 md:grid">
                {/* Title + cover */}
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-zinc-900 ring-1 ring-white/10">
                    <img
                      src={release.coverUrl}
                      alt={release.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-semibold text-zinc-100 group-hover:text-white">
                        {release.title}
                      </span>
                      <span className="hidden shrink-0 font-mono text-[10px] text-zinc-500 lg:inline">
                        {release.code}
                      </span>
                    </div>
                    <div className="mt-0.5 flex items-center gap-2 text-xs text-zinc-400">
                      <span className="truncate">{release.format}</span>
                      {release.runtime && (
                        <>
                          <span className="text-zinc-700">·</span>
                          <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                            {release.runtime}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Type */}
                <div className="flex items-center gap-1.5 text-xs text-zinc-300">
                  {release.type === 'film' ? (
                    <Film className="h-3.5 w-3.5 text-zinc-400" />
                  ) : (
                    <Music2 className="h-3.5 w-3.5 text-zinc-400" />
                  )}
                  <span className="capitalize">{release.type}</span>
                </div>

                {/* Status */}
                <div>
                  <StatusControl
                    status={release.status}
                    onChange={(next) => onStatusChange(release.id, next)}
                  />
                </div>

                {/* Release date */}
                <div className="min-w-0">
                  <div className="text-xs font-medium text-zinc-200 tabular-nums">
                    {formatReleaseDate(release.releaseDate)}
                  </div>
                  <div
                    className={`mt-0.5 font-mono text-[11px] tabular-nums ${
                      isOverdue
                        ? 'text-rose-400'
                        : isSoon
                          ? 'text-amber-300'
                          : release.status === 'released'
                            ? 'text-emerald-400/75'
                            : 'text-zinc-500'
                    }`}
                  >
                    {relative}
                  </div>
                </div>

                {/* Checklist readiness */}
                <div className="pr-2">
                  {progress.total > 0 ? (
                    <div>
                      <div className="mb-1 flex items-center justify-between text-[10px] font-mono text-zinc-400 tabular-nums">
                        <span>
                          {progress.done}/{progress.total}
                        </span>
                        <span className="text-zinc-500">{progress.pct}%</span>
                      </div>
                      <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${progress.pct}%`,
                            backgroundColor:
                              progress.pct === 100 ? '#34d399' : release.accent,
                          }}
                        />
                      </div>
                    </div>
                  ) : (
                    <span className="text-xs text-zinc-600">—</span>
                  )}
                </div>

                {/* Links + chevron */}
                <div className="flex items-center justify-end gap-2">
                  {release.links.length > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 tabular-nums">
                      <Link2 className="h-3 w-3" />
                      {release.links.length}
                    </span>
                  )}
                  <ChevronRight className="h-4 w-4 text-zinc-600 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-zinc-300" />
                </div>
              </div>

              {/* Mobile card layout */}
              <div className="flex items-start gap-3.5 p-4 md:hidden">
                <img
                  src={release.coverUrl}
                  alt={release.title}
                  loading="lazy"
                  className="h-14 w-14 shrink-0 rounded-xl object-cover ring-1 ring-white/10"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold text-zinc-100">
                        {release.title}
                      </h3>
                      <p className="mt-0.5 flex items-center gap-1.5 text-xs text-zinc-400">
                        {release.type === 'film' ? (
                          <Film className="h-3 w-3" />
                        ) : (
                          <Music2 className="h-3 w-3" />
                        )}
                        <span>{release.format}</span>
                        <span className="text-zinc-700">·</span>
                        <span className="font-mono text-[11px] tabular-nums">
                          {formatReleaseDate(release.releaseDate, true)}
                        </span>
                      </p>
                    </div>
                    <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-zinc-600" />
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <StatusControl
                      status={release.status}
                      compact
                      onChange={(next) => onStatusChange(release.id, next)}
                    />
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isOverdue
                          ? 'text-rose-400'
                          : isSoon
                            ? 'text-amber-300'
                            : 'text-zinc-500'
                      }`}
                    >
                      {relative}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
