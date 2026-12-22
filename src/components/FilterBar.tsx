import {
  ArrowUpDown,
  Columns3,
  Film,
  LayoutGrid,
  List,
  Music2,
  Search,
  X,
} from 'lucide-react'
import {
  ReleaseStatus,
  ReleaseType,
  STATUS_META,
  STATUS_ORDER,
  SortOption,
  ViewMode,
} from '../types'

interface FilterBarProps {
  search: string
  onSearchChange: (val: string) => void
  searchRef: React.RefObject<HTMLInputElement | null>
  typeFilter: ReleaseType | 'all'
  onTypeChange: (val: ReleaseType | 'all') => void
  statusFilter: ReleaseStatus | 'all' | 'upcoming'
  onStatusChange: (val: ReleaseStatus | 'all' | 'upcoming') => void
  sortBy: SortOption
  onSortChange: (val: SortOption) => void
  viewMode: ViewMode
  onViewChange: (val: ViewMode) => void
  countsByStatus: Record<ReleaseStatus, number>
  totalCount: number
  upcomingCount: number
  resultCount: number
  hasActiveFilters: boolean
  onClearFilters: () => void
}

export function FilterBar({
  search,
  onSearchChange,
  searchRef,
  typeFilter,
  onTypeChange,
  statusFilter,
  onStatusChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewChange,
  countsByStatus,
  totalCount,
  upcomingCount,
  resultCount,
  hasActiveFilters,
  onClearFilters,
}: FilterBarProps) {
  return (
    <div className="mb-6 space-y-3">
      {/* Row 1: Search, Type toggle, Sort, View switch */}
      <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-2.5 sm:flex-row sm:items-center">
          {/* Search */}
          <div className="relative min-w-0 flex-1 sm:min-w-[220px] sm:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
            <input
              ref={searchRef}
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search title, credit, format…"
              className="h-9 w-full rounded-lg border border-white/[0.09] bg-white/[0.03] pr-8 pl-9 text-xs text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-white/25 focus:bg-white/[0.05] focus:outline-none sm:text-[13px] lg:pr-9"
            />
            {search ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-zinc-500 hover:text-zinc-200 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <kbd className="pointer-events-none absolute top-1/2 right-2.5 hidden -translate-y-1/2 rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 lg:inline-block">
                /
              </kbd>
            )}
          </div>

          {/* Segmented Type Filter */}
          <div
            role="tablist"
            aria-label="Filter by release type"
            className="inline-flex h-9 w-fit shrink-0 items-center rounded-lg border border-white/[0.09] bg-white/[0.025] p-0.5"
          >
            {(
              [
                { id: 'all', label: 'All', icon: null },
                { id: 'film', label: 'Film', icon: Film },
                { id: 'music', label: 'Music', icon: Music2 },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const active = typeFilter === id
              return (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => onTypeChange(id)}
                  className={`inline-flex h-full items-center gap-1.5 whitespace-nowrap rounded-md px-3 text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-white/[0.11] text-white shadow-sm'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {Icon && <Icon className="h-3.5 w-3.5" />}
                  {label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Sort + View switch */}
        <div className="flex shrink-0 items-center justify-between gap-2 sm:justify-start lg:justify-end">
          {/* Sort dropdown */}
          <div className="relative flex shrink-0 items-center">
            <ArrowUpDown className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-zinc-500" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Sort releases"
              className="studio-select h-9 w-[192px] shrink-0 whitespace-nowrap rounded-lg border border-white/[0.09] bg-[#111114] pr-8 pl-8 text-xs font-medium text-zinc-200 transition-colors hover:border-white/20 focus:border-white/25 focus:outline-none cursor-pointer"
            >
              <option value="date_desc" className="bg-[#141418]">
                Date · Newest first
              </option>
              <option value="date_asc" className="bg-[#141418]">
                Date · Soonest first
              </option>
              <option value="status" className="bg-[#141418]">
                Stage · Pipeline order
              </option>
              <option value="updated_desc" className="bg-[#141418]">
                Recently updated
              </option>
              <option value="title_asc" className="bg-[#141418]">
                Title · A to Z
              </option>
            </select>
            <svg
              className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-zinc-500"
              viewBox="0 0 12 12"
              fill="none"
            >
              <path
                d="M3 4.5L6 7.5L9 4.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* View Switcher */}
          <div
            role="group"
            aria-label="Switch layout view"
            className="inline-flex h-9 shrink-0 items-center rounded-lg border border-white/[0.09] bg-white/[0.025] p-0.5"
          >
            {(
              [
                { id: 'list', label: 'List', icon: List },
                { id: 'board', label: 'Board', icon: Columns3 },
                { id: 'gallery', label: 'Gallery', icon: LayoutGrid },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const active = viewMode === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onViewChange(id)}
                  title={`${label} view`}
                  aria-label={`${label} view`}
                  aria-pressed={active}
                  className={`inline-flex h-full items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-white/[0.11] text-white shadow-sm'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Row 2: Status filter rail */}
      <div className="flex flex-wrap items-center gap-1.5 pb-1">
        <button
          type="button"
          onClick={() => onStatusChange('all')}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
            statusFilter === 'all'
              ? 'border-zinc-200/30 bg-zinc-100 text-zinc-950'
              : 'border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
          }`}
        >
          All stages
          <span
            className={`font-mono text-[10px] tabular-nums ${
              statusFilter === 'all' ? 'text-zinc-600' : 'text-zinc-500'
            }`}
          >
            {totalCount}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onStatusChange('upcoming')}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
            statusFilter === 'upcoming'
              ? 'border-white/30 bg-white/[0.14] text-white'
              : 'border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
          }`}
        >
          Upcoming
          <span className="font-mono text-[10px] tabular-nums opacity-70">
            {upcomingCount}
          </span>
        </button>

        <span className="mx-1 h-3.5 w-px shrink-0 bg-white/10" />

        {STATUS_ORDER.map((id) => {
          const meta = STATUS_META[id]
          const active = statusFilter === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => onStatusChange(active ? 'all' : id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
                active
                  ? `${meta.bg} ${meta.border} ${meta.text}`
                  : 'border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
              {meta.shortLabel}
              <span className="font-mono text-[10px] tabular-nums opacity-65">
                {countsByStatus[id]}
              </span>
            </button>
          )
        })}

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-100 cursor-pointer"
          >
            <X className="h-3 w-3" />
            Clear ({resultCount})
          </button>
        )}
      </div>
    </div>
  )
}
