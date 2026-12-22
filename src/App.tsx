import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SearchX } from 'lucide-react'
import { createSeedReleases } from './data/seed'
import {
  Release,
  ReleaseDraft,
  ReleaseStatus,
  ReleaseType,
  STATUS_META,
  STATUS_ORDER,
  SortOption,
  ViewMode,
} from './types'
import { nextCatalogCode, uid } from './utils/format'
import { Header } from './components/Header'
import { OverviewStrip } from './components/OverviewStrip'
import { FilterBar } from './components/FilterBar'
import { ListView } from './components/ListView'
import { BoardView } from './components/BoardView'
import { GalleryView } from './components/GalleryView'
import { DetailDrawer } from './components/DetailDrawer'
import { ReleaseModal } from './components/ReleaseModal'
import { Toast, ToastMessage } from './components/Toast'

const STORAGE_KEY = 'moond_devs_releases_v1'
const VIEW_STORAGE_KEY = 'moond_devs_view_v1'

function loadInitialReleases(): Release[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return createSeedReleases()
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed) && parsed.length >= 0) {
      return parsed as Release[]
    }
  } catch {
    // ignore storage errors and fall back to seed data
  }
  return createSeedReleases()
}

function loadInitialView(): ViewMode {
  try {
    const raw = window.localStorage.getItem(VIEW_STORAGE_KEY)
    if (raw === 'list' || raw === 'board' || raw === 'gallery') return raw
  } catch {
    // ignore
  }
  return 'gallery'
}

export function App() {
  const [releases, setReleases] = useState<Release[]>(loadInitialReleases)
  const [viewMode, setViewMode] = useState<ViewMode>(loadInitialView)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState<ReleaseType | 'all'>('all')
  const [statusFilter, setStatusFilter] = useState<ReleaseStatus | 'all' | 'upcoming'>('all')
  const [sortBy, setSortBy] = useState<SortOption>('date_desc')

  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingRelease, setEditingRelease] = useState<Release | null>(null)
  const [defaultNewStatus, setDefaultNewStatus] = useState<ReleaseStatus>('idea')
  const [toast, setToast] = useState<ToastMessage | null>(null)

  const searchRef = useRef<HTMLInputElement | null>(null)
  const toastTimerRef = useRef<number | null>(null)

  // Persist releases
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(releases))
    } catch {
      // ignore quota errors
    }
  }, [releases])

  // Persist preferred view
  useEffect(() => {
    try {
      window.localStorage.setItem(VIEW_STORAGE_KEY, viewMode)
    } catch {
      // ignore
    }
  }, [viewMode])

  const notify = useCallback(
    (
      text: string,
      tone: 'success' | 'info' | 'undo' = 'success',
      action?: { label: string; onAction: () => void },
    ) => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
      setToast({
        id: Date.now(),
        text,
        tone,
        actionLabel: action?.label,
        onAction: action?.onAction,
      })
      toastTimerRef.current = window.setTimeout(
        () => setToast(null),
        action ? 4800 : 2400,
      )
    },
    [],
  )

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)

      if (e.key === '/' && !isTyping && !modalOpen) {
        e.preventDefault()
        searchRef.current?.focus()
        return
      }
      if (isTyping || modalOpen || e.metaKey || e.ctrlKey || e.altKey) return

      if (e.key === 'n' || e.key === 'N') {
        e.preventDefault()
        setEditingRelease(null)
        setDefaultNewStatus('idea')
        setModalOpen(true)
      } else if (e.key === '1') {
        setViewMode('list')
      } else if (e.key === '2') {
        setViewMode('board')
      } else if (e.key === '3') {
        setViewMode('gallery')
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [modalOpen])

  const countsByStatus = useMemo(() => {
    const counts: Record<ReleaseStatus, number> = {
      idea: 0,
      in_production: 0,
      final_review: 0,
      scheduled: 0,
      released: 0,
    }
    for (const r of releases) {
      counts[r.status] += 1
    }
    return counts
  }, [releases])

  const upcomingCount = useMemo(
    () => releases.filter((r) => r.status !== 'released').length,
    [releases],
  )

  const filteredReleases = useMemo(() => {
    const q = search.trim().toLowerCase()
    const list = releases.filter((r) => {
      if (typeFilter !== 'all' && r.type !== typeFilter) return false
      if (statusFilter === 'upcoming' && r.status === 'released') return false
      if (
        statusFilter !== 'all' &&
        statusFilter !== 'upcoming' &&
        r.status !== statusFilter
      ) {
        return false
      }
      if (q) {
        const haystack = [
          r.title,
          r.code,
          r.format,
          r.logline,
          r.notes,
          ...r.platforms,
          ...r.credits.map((c) => `${c.role} ${c.name}`),
        ]
          .join(' ')
          .toLowerCase()
        if (!haystack.includes(q)) return false
      }
      return true
    })

    const sorted = [...list]
    sorted.sort((a, b) => {
      switch (sortBy) {
        case 'date_asc':
          return a.releaseDate.localeCompare(b.releaseDate)
        case 'date_desc':
          return b.releaseDate.localeCompare(a.releaseDate)
        case 'updated_desc':
          return b.updatedAt.localeCompare(a.updatedAt)
        case 'title_asc':
          return a.title.localeCompare(b.title)
        case 'status':
          return (
            STATUS_META[a.status].order - STATUS_META[b.status].order ||
            a.releaseDate.localeCompare(b.releaseDate)
          )
        default:
          return 0
      }
    })
    return sorted
  }, [releases, search, typeFilter, statusFilter, sortBy])

  const selectedRelease = useMemo(
    () => releases.find((r) => r.id === selectedId) ?? null,
    [releases, selectedId],
  )

  const hasActiveFilters =
    search.trim().length > 0 || typeFilter !== 'all' || statusFilter !== 'all'

  const clearFilters = () => {
    setSearch('')
    setTypeFilter('all')
    setStatusFilter('all')
  }

  const handleStatusChange = (id: string, nextStatus: ReleaseStatus) => {
    const target = releases.find((r) => r.id === id)
    setReleases((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, status: nextStatus, updatedAt: new Date().toISOString() }
          : r,
      ),
    )
    if (target) {
      notify(`${target.title} → ${STATUS_META[nextStatus].label}`, 'success')
    }
  }

  const handleToggleChecklist = (releaseId: string, itemId: string) => {
    setReleases((prev) =>
      prev.map((r) =>
        r.id === releaseId
          ? {
              ...r,
              checklist: r.checklist.map((c) =>
                c.id === itemId ? { ...c, done: !c.done } : c,
              ),
              updatedAt: new Date().toISOString(),
            }
          : r,
      ),
    )
  }

  const handleAddChecklistItem = (
    releaseId: string,
    item: { id: string; label: string; done: boolean },
  ) => {
    setReleases((prev) =>
      prev.map((r) =>
        r.id === releaseId
          ? {
              ...r,
              checklist: [...r.checklist, item],
              updatedAt: new Date().toISOString(),
            }
          : r,
      ),
    )
  }

  const handleRemoveChecklistItem = (releaseId: string, itemId: string) => {
    setReleases((prev) =>
      prev.map((r) =>
        r.id === releaseId
          ? {
              ...r,
              checklist: r.checklist.filter((c) => c.id !== itemId),
              updatedAt: new Date().toISOString(),
            }
          : r,
      ),
    )
  }

  const handleOpenNew = (status: ReleaseStatus = 'idea') => {
    setEditingRelease(null)
    setDefaultNewStatus(status)
    setModalOpen(true)
  }

  const handleOpenEdit = (release: Release) => {
    setEditingRelease(release)
    setModalOpen(true)
  }

  const handleSaveRelease = (draft: ReleaseDraft, existingId?: string) => {
    const now = new Date().toISOString()
    if (existingId) {
      setReleases((prev) =>
        prev.map((r) =>
          r.id === existingId ? { ...draft, id: existingId, updatedAt: now } : r,
        ),
      )
      setSelectedId(existingId)
      notify(`Updated ${draft.title}`, 'success')
    } else {
      const created: Release = {
        ...draft,
        id: uid('rel'),
        updatedAt: now,
      }
      setReleases((prev) => [created, ...prev])
      setSelectedId(created.id)
      notify(`Added ${draft.title} to slate`, 'success')
    }
    setModalOpen(false)
    setEditingRelease(null)
  }

  const handleDeleteRelease = (id: string) => {
    const removed = releases.find((r) => r.id === id)
    if (!removed) return
    setReleases((prev) => prev.filter((r) => r.id !== id))
    setSelectedId(null)
    notify(`Removed ${removed.title}`, 'undo', {
      label: 'Undo',
      onAction: () => {
        setReleases((prev) => [removed, ...prev])
      },
    })
  }

  const handleExportJson = () => {
    const payload = JSON.stringify(
      {
        studio: 'The Moond Devs',
        exportedAt: new Date().toISOString(),
        releases,
      },
      null,
      2,
    )
    const blob = new Blob([payload], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'the-moond-devs-release-slate.json'
    a.click()
    URL.revokeObjectURL(url)
    notify('Exported release slate JSON', 'info')
  }

  const handleResetDemo = () => {
    const seeded = createSeedReleases()
    setReleases(seeded)
    clearFilters()
    setSelectedId(null)
    notify('Restored sample slate', 'info')
  }

  const suggestedCode = useMemo(() => nextCatalogCode(releases), [releases])

  return (
    <div className="relative min-h-screen bg-[#09090b] text-zinc-100">
      {/* Subtle atmospheric sheen & film grain */}
      <div className="studio-ambient" aria-hidden="true" />
      <div className="studio-grain" aria-hidden="true" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Header
          totalCount={releases.length}
          onNewRelease={() => handleOpenNew('idea')}
          onExportJson={handleExportJson}
          onResetDemo={handleResetDemo}
        />

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 pt-8 pb-16 sm:px-6 sm:pt-10 lg:px-8">
          <OverviewStrip
            releases={releases}
            activeStatus={statusFilter}
            onSelectStatus={(s) => setStatusFilter(s)}
            onOpenRelease={(r) => setSelectedId(r.id)}
          />

          <FilterBar
            search={search}
            onSearchChange={setSearch}
            searchRef={searchRef}
            typeFilter={typeFilter}
            onTypeChange={setTypeFilter}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            sortBy={sortBy}
            onSortChange={setSortBy}
            viewMode={viewMode}
            onViewChange={setViewMode}
            countsByStatus={countsByStatus}
            totalCount={releases.length}
            upcomingCount={upcomingCount}
            resultCount={filteredReleases.length}
            hasActiveFilters={hasActiveFilters}
            onClearFilters={clearFilters}
          />

          {filteredReleases.length === 0 && viewMode !== 'board' ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.015] px-6 py-20 text-center">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-400">
                <SearchX className="h-5 w-5" />
              </div>
              <h2 className="text-sm font-semibold text-zinc-100">
                No releases match those filters
              </h2>
              <p className="mt-1 max-w-xs text-xs text-zinc-500">
                Try clearing your search or switching back to all stages.
              </p>
              <div className="mt-5 flex items-center gap-2.5">
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="h-8 rounded-lg border border-white/12 bg-white/[0.05] px-3.5 text-xs font-medium text-zinc-100 transition-colors hover:bg-white/[0.1] cursor-pointer"
                  >
                    Clear filters
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleOpenNew('idea')}
                  className="h-8 rounded-lg bg-zinc-100 px-3.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-white cursor-pointer"
                >
                  New release
                </button>
              </div>
            </div>
          ) : viewMode === 'list' ? (
            <ListView
              releases={filteredReleases}
              selectedId={selectedId}
              onSelect={(r) => setSelectedId(r.id)}
              onStatusChange={handleStatusChange}
            />
          ) : viewMode === 'board' ? (
            <BoardView
              releases={filteredReleases}
              selectedId={selectedId}
              onSelect={(r) => setSelectedId(r.id)}
              onStatusChange={handleStatusChange}
              onQuickCreate={(status) => handleOpenNew(status)}
            />
          ) : (
            <GalleryView
              releases={filteredReleases}
              selectedId={selectedId}
              onSelect={(r) => setSelectedId(r.id)}
              onStatusChange={handleStatusChange}
            />
          )}
        </main>

        <footer className="border-t border-white/[0.06] py-6">
          <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-4 text-[11px] text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
            <span>
              <strong className="font-medium text-zinc-300">The Moond Devs</strong> · Studio Release Slate
            </span>
            <span className="font-mono text-[10px] text-zinc-600">
              {STATUS_ORDER.length} stages · Changes save locally in your browser
            </span>
          </div>
        </footer>
      </div>

      <DetailDrawer
        release={selectedRelease}
        onClose={() => setSelectedId(null)}
        onStatusChange={handleStatusChange}
        onToggleChecklist={handleToggleChecklist}
        onAddChecklistItem={handleAddChecklistItem}
        onRemoveChecklistItem={handleRemoveChecklistItem}
        onEdit={handleOpenEdit}
        onDelete={handleDeleteRelease}
        onNotify={(text, tone) => notify(text, tone)}
      />

      <ReleaseModal
        open={modalOpen}
        initialRelease={editingRelease}
        defaultStatus={defaultNewStatus}
        suggestedCode={suggestedCode}
        onClose={() => {
          setModalOpen(false)
          setEditingRelease(null)
        }}
        onSave={handleSaveRelease}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  )
}

export default App
