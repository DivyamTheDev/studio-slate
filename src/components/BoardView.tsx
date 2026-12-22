import { useState } from 'react'
import { Film, Music2, Plus } from 'lucide-react'
import { Release, ReleaseStatus, STATUS_META, STATUS_ORDER } from '../types'
import {
  formatRelativeRelease,
  formatReleaseDate,
  getChecklistProgress,
} from '../utils/format'
import { StatusControl } from './StatusControl'

interface BoardViewProps {
  releases: Release[]
  selectedId: string | null
  onSelect: (release: Release) => void
  onStatusChange: (id: string, status: ReleaseStatus) => void
  onQuickCreate: (status: ReleaseStatus) => void
}

export function BoardView({
  releases,
  selectedId,
  onSelect,
  onStatusChange,
  onQuickCreate,
}: BoardViewProps) {
  const [dragId, setDragId] = useState<string | null>(null)
  const [overColumn, setOverColumn] = useState<ReleaseStatus | null>(null)

  const handleDrop = (e: React.DragEvent, targetStatus: ReleaseStatus) => {
    e.preventDefault()
    const id = e.dataTransfer.getData('text/plain') || dragId
    setOverColumn(null)
    setDragId(null)
    if (!id) return
    const item = releases.find((r) => r.id === id)
    if (item && item.status !== targetStatus) {
      onStatusChange(id, targetStatus)
    }
  }

  return (
    <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
      {STATUS_ORDER.map((statusId) => {
        const meta = STATUS_META[statusId]
        const columnItems = releases.filter((r) => r.status === statusId)
        const isOver = overColumn === statusId

        return (
          <div
            key={statusId}
            onDragOver={(e) => {
              e.preventDefault()
              if (overColumn !== statusId) setOverColumn(statusId)
            }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                setOverColumn(null)
              }
            }}
            onDrop={(e) => handleDrop(e, statusId)}
            className={`flex min-h-[380px] w-[272px] shrink-0 flex-col rounded-2xl border p-2.5 transition-colors lg:w-auto lg:min-w-0 ${
              isOver
                ? 'border-white/30 bg-white/[0.06]'
                : 'border-white/[0.07] bg-white/[0.018]'
            }`}
          >
            {/* Column Header */}
            <div className="mb-3 flex items-center justify-between px-1.5 pt-1">
              <div className="flex items-center gap-2 min-w-0">
                <span className={`h-2 w-2 shrink-0 rounded-full ${meta.dot}`} />
                <h2 className="truncate text-xs font-semibold tracking-tight text-zinc-200">
                  {meta.label}
                </h2>
                <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                  {columnItems.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onQuickCreate(statusId)}
                title={`Add release to ${meta.label}`}
                aria-label={`Add release to ${meta.label}`}
                className="flex h-6 w-6 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-white/[0.08] hover:text-zinc-200 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Cards */}
            <div className="flex flex-1 flex-col gap-2.5">
              {columnItems.map((release) => {
                const progress = getChecklistProgress(release)
                const relative = formatRelativeRelease(
                  release.releaseDate,
                  release.status,
                )
                const isDragging = dragId === release.id
                const isSelected = selectedId === release.id

                return (
                  <article
                    key={release.id}
                    draggable
                    onDragStart={(e) => {
                      setDragId(release.id)
                      e.dataTransfer.setData('text/plain', release.id)
                      e.dataTransfer.effectAllowed = 'move'
                    }}
                    onDragEnd={() => {
                      setDragId(null)
                      setOverColumn(null)
                    }}
                    onClick={() => onSelect(release)}
                    className={`group relative cursor-pointer overflow-hidden rounded-xl border bg-[#111115] p-3 transition-all hover:border-white/20 hover:bg-[#15151a] ${
                      isDragging ? 'opacity-40 scale-[0.98]' : ''
                    } ${
                      isSelected ? 'border-white/30 ring-1 ring-white/15' : 'border-white/[0.08]'
                    }`}
                  >
                    {/* Cover strip */}
                    <div className="flex items-start gap-2.5">
                      <img
                        src={release.coverUrl}
                        alt={release.title}
                        loading="lazy"
                        draggable={false}
                        className="h-11 w-11 shrink-0 rounded-lg object-cover ring-1 ring-white/10"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-mono text-[10px] text-zinc-500">
                            {release.code}
                          </span>
                          <span className="text-zinc-500">
                            {release.type === 'film' ? (
                              <Film className="h-3 w-3" />
                            ) : (
                              <Music2 className="h-3 w-3" />
                            )}
                          </span>
                        </div>
                        <h3 className="mt-0.5 truncate text-[13px] font-semibold text-zinc-100 group-hover:text-white">
                          {release.title}
                        </h3>
                        <p className="truncate text-[11px] text-zinc-400">
                          {release.format}
                        </p>
                      </div>
                    </div>

                    {/* Progress bar */}
                    {progress.total > 0 && (
                      <div className="mt-3">
                        <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.07]">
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
                    )}

                    {/* Meta footer */}
                    <div className="mt-3 flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-mono text-zinc-400 tabular-nums">
                        {formatReleaseDate(release.releaseDate, true)}
                      </span>
                      <span className="truncate font-mono text-[10px] text-zinc-500 tabular-nums">
                        {relative}
                      </span>
                    </div>

                    {/* Mobile/quick move menu */}
                    <div className="mt-2.5 flex items-center justify-between border-t border-white/[0.06] pt-2 lg:hidden">
                      <StatusControl
                        status={release.status}
                        compact
                        onChange={(next) => onStatusChange(release.id, next)}
                      />
                    </div>
                  </article>
                )
              })}

              {columnItems.length === 0 && (
                <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-white/[0.07] px-3 py-8 text-center">
                  <p className="text-[11px] text-zinc-600">Drop a release here</p>
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
