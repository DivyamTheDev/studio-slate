import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Calendar,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Film,
  Music2,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react'
import { Release, ReleaseStatus } from '../types'
import {
  formatCreditsText,
  formatRelativeRelease,
  formatReleaseDate,
  getChecklistProgress,
  safeExternalUrl,
  uid,
} from '../utils/format'
import { StatusControl } from './StatusControl'

interface DetailDrawerProps {
  release: Release | null
  onClose: () => void
  onStatusChange: (id: string, status: ReleaseStatus) => void
  onToggleChecklist: (releaseId: string, itemId: string) => void
  onAddChecklistItem: (releaseId: string, item: { id: string; label: string; done: boolean }) => void
  onRemoveChecklistItem: (releaseId: string, itemId: string) => void
  onEdit: (release: Release) => void
  onDelete: (id: string) => void
  onNotify: (text: string, tone?: 'success' | 'info') => void
}

export function DetailDrawer({
  release,
  onClose,
  onStatusChange,
  onToggleChecklist,
  onAddChecklistItem,
  onRemoveChecklistItem,
  onEdit,
  onDelete,
  onNotify,
}: DetailDrawerProps) {
  const [newTask, setNewTask] = useState('')
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  useEffect(() => {
    setConfirmDelete(false)
    setNewTask('')
    setCopiedKey(null)
  }, [release?.id])

  useEffect(() => {
    if (!release) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [release, onClose])

  const copyText = async (value: string, key: string, message: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      onNotify(message, 'success')
      window.setTimeout(() => setCopiedKey(null), 1600)
    } catch {
      onNotify('Could not copy to clipboard', 'info')
    }
  }

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault()
    if (!release) return
    const label = newTask.trim()
    if (!label) return
    onAddChecklistItem(release.id, { id: uid('chk'), label, done: false })
    setNewTask('')
  }

  return (
    <AnimatePresence>
      {release && (
        <div
          className="fixed inset-0 z-40 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={release.title}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/65 backdrop-blur-[2px]"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            className="relative flex h-full w-full max-w-[540px] flex-col overflow-hidden border-l border-white/10 bg-[#0d0d11] shadow-2xl shadow-black/80"
          >
            {/* Ambient color wash matching release artwork */}
            <div
              className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full opacity-25 blur-3xl transition-colors duration-500"
              style={{ backgroundColor: release.accent }}
            />

            {/* Drawer top bar */}
            <div className="relative flex items-center justify-between border-b border-white/[0.07] px-5 py-3.5 sm:px-6">
              <div className="flex items-center gap-2.5 text-xs">
                <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                  {release.code}
                </span>
                <span className="inline-flex items-center gap-1.5 text-zinc-400">
                  {release.type === 'film' ? (
                    <Film className="h-3.5 w-3.5" />
                  ) : (
                    <Music2 className="h-3.5 w-3.5" />
                  )}
                  {release.format}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onEdit(release)}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/20 hover:bg-white/[0.08] cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close release drawer"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/[0.08] hover:text-zinc-100 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable body */}
            <div className="relative flex-1 overflow-y-auto px-5 py-6 sm:px-6">
              {/* Hero header */}
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl bg-zinc-950 shadow-2xl shadow-black/60 ring-1 ring-white/12 sm:h-36 sm:w-36">
                  <img
                    src={release.coverUrl}
                    alt={release.title}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h2 className="text-2xl font-semibold tracking-tight text-white">
                    {release.title}
                  </h2>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <StatusControl
                      status={release.status}
                      onChange={(next) => onStatusChange(release.id, next)}
                    />
                  </div>

                  {release.logline && (
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {release.logline}
                    </p>
                  )}
                </div>
              </div>

              {/* Meta grid */}
              <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 sm:grid-cols-3">
                <div>
                  <span className="flex items-center gap-1.5 text-[10px] font-mono tracking-wider text-zinc-500 uppercase">
                    <Calendar className="h-3 w-3" />
                    Release
                  </span>
                  <p className="mt-1 text-xs font-semibold text-zinc-100 tabular-nums">
                    {formatReleaseDate(release.releaseDate)}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-zinc-500 tabular-nums">
                    {formatRelativeRelease(release.releaseDate, release.status)}
                  </p>
                </div>

                <div>
                  <span className="flex items-center gap-1.5 text-[10px] font-mono tracking-wider text-zinc-500 uppercase">
                    <Clock className="h-3 w-3" />
                    Runtime
                  </span>
                  <p className="mt-1 font-mono text-xs font-medium text-zinc-100 tabular-nums">
                    {release.runtime || 'TBD'}
                  </p>
                  <p className="mt-0.5 text-[10px] text-zinc-500 capitalize">
                    {release.type} master
                  </p>
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <span className="flex items-center gap-1.5 text-[10px] font-mono tracking-wider text-zinc-500 uppercase">
                    <Sparkles className="h-3 w-3" />
                    Spec
                  </span>
                  <p className="mt-1 font-mono text-xs font-medium text-zinc-100">
                    {release.spec || 'Standard'}
                  </p>
                  <p className="mt-0.5 truncate text-[10px] text-zinc-500">
                    {release.platforms.slice(0, 2).join(', ') || 'Channels TBD'}
                  </p>
                </div>
              </div>

              {/* Platforms */}
              {release.platforms.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {release.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-zinc-300"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              )}

              {/* Release Checklist */}
              <div className="mt-7">
                {(() => {
                  const progress = getChecklistProgress(release)
                  return (
                    <>
                      <div className="mb-3 flex items-center justify-between">
                        <h3 className="text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                          Release Checklist
                        </h3>
                        <span className="font-mono text-[11px] text-zinc-400 tabular-nums">
                          {progress.done}/{progress.total} · {progress.pct}%
                        </span>
                      </div>

                      <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${progress.pct}%`,
                            backgroundColor:
                              progress.pct === 100 ? '#34d399' : release.accent,
                          }}
                        />
                      </div>

                      <div className="space-y-1.5">
                        {release.checklist.map((item) => (
                          <div
                            key={item.id}
                            className="group flex items-center gap-3 rounded-xl border border-white/[0.05] bg-white/[0.015] px-3 py-2 transition-colors hover:border-white/[0.1] hover:bg-white/[0.03]"
                          >
                            <button
                              type="button"
                              onClick={() => onToggleChecklist(release.id, item.id)}
                              aria-label={
                                item.done
                                  ? `Mark "${item.label}" incomplete`
                                  : `Mark "${item.label}" complete`
                              }
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-all cursor-pointer ${
                                item.done
                                  ? 'border-emerald-400/70 bg-emerald-400/20 text-emerald-300'
                                  : 'border-white/25 bg-transparent hover:border-white/50'
                              }`}
                            >
                              {item.done && <Check className="h-3 w-3 stroke-[2.75]" />}
                            </button>
                            <span
                              onClick={() => onToggleChecklist(release.id, item.id)}
                              className={`flex-1 cursor-pointer text-xs transition-colors ${
                                item.done
                                  ? 'text-zinc-500 line-through'
                                  : 'text-zinc-200'
                              }`}
                            >
                              {item.label}
                            </span>
                            <button
                              type="button"
                              onClick={() => onRemoveChecklistItem(release.id, item.id)}
                              aria-label={`Remove "${item.label}"`}
                              className="opacity-0 transition-opacity group-hover:opacity-100 rounded p-1 text-zinc-500 hover:text-rose-400 cursor-pointer"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        ))}
                      </div>

                      <form onSubmit={handleAddTask} className="mt-2.5 flex gap-2">
                        <input
                          type="text"
                          value={newTask}
                          onChange={(e) => setNewTask(e.target.value)}
                          placeholder="Add checklist item…"
                          className="h-8 flex-1 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-white/25 focus:outline-none"
                        />
                        <button
                          type="submit"
                          disabled={!newTask.trim()}
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/10 bg-white/[0.05] px-2.5 text-xs font-medium text-zinc-200 transition-colors hover:bg-white/[0.1] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          Add
                        </button>
                      </form>
                    </>
                  )
                })()}
              </div>

              {/* Credits */}
              <div className="mt-7">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                    Credits
                  </h3>
                  {release.credits.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          formatCreditsText(release),
                          'credits',
                          'Credits copied for description',
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.09] bg-white/[0.03] px-2 py-1 text-[11px] font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-white cursor-pointer"
                    >
                      {copiedKey === 'credits' ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy credits
                        </>
                      )}
                    </button>
                  )}
                </div>

                {release.credits.length > 0 ? (
                  <div className="divide-y divide-white/[0.06] rounded-xl border border-white/[0.07] bg-white/[0.015]">
                    {release.credits.map((credit) => (
                      <div
                        key={credit.id}
                        className="flex items-center justify-between gap-4 px-3.5 py-2.5 text-xs"
                      >
                        <span className="text-zinc-500">{credit.role}</span>
                        <span className="text-right font-medium text-zinc-100">
                          {credit.name}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-zinc-500">No credits listed yet.</p>
                )}
              </div>

              {/* Links */}
              <div className="mt-7">
                <h3 className="mb-3 text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                  Links & Assets
                </h3>

                {release.links.length > 0 ? (
                  <div className="space-y-2">
                    {release.links.map((link) => (
                      <div
                        key={link.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5 transition-colors hover:border-white/15"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-medium text-zinc-100">
                            {link.label}
                          </p>
                          <p className="truncate font-mono text-[10px] text-zinc-500">
                            {link.url}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              copyText(link.url, link.id, `Copied ${link.label} URL`)
                            }
                            aria-label={`Copy ${link.label} URL`}
                            className="flex h-7 w-7 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-white/[0.08] hover:text-zinc-100 cursor-pointer"
                          >
                            {copiedKey === link.id ? (
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                          <a
                            href={safeExternalUrl(link.url)}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Open ${link.label}`}
                            className="flex h-7 w-7 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-white/[0.08] hover:text-zinc-100"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-zinc-500">
                    No links attached yet. Click Edit to add premiere or master URLs.
                  </p>
                )}
              </div>

              {/* Studio Notes */}
              {release.notes && (
                <div className="mt-7">
                  <h3 className="mb-2.5 text-xs font-semibold tracking-wider text-zinc-300 uppercase">
                    Studio Notes
                  </h3>
                  <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5 text-xs leading-relaxed whitespace-pre-wrap text-zinc-300">
                    {release.notes}
                  </div>
                </div>
              )}
            </div>

            {/* Footer danger / edit bar */}
            <div className="relative flex items-center justify-between border-t border-white/[0.07] bg-[#0d0d11]/95 px-5 py-3.5 sm:px-6">
              {confirmDelete ? (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-rose-300">Remove release?</span>
                  <button
                    type="button"
                    onClick={() => onDelete(release.id)}
                    className="rounded-lg bg-rose-500/90 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-rose-500 cursor-pointer"
                  >
                    Yes, delete
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-100 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-500 transition-colors hover:bg-rose-500/10 hover:text-rose-400 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              )}

              <button
                type="button"
                onClick={() => onEdit(release)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-white cursor-pointer"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit release
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
