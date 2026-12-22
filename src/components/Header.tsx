import { useEffect, useRef, useState } from 'react'
import { Download, MoreHorizontal, Plus, RotateCcw } from 'lucide-react'
import { StudioMark } from './StudioMark'

interface HeaderProps {
  onNewRelease: () => void
  onExportJson: () => void
  onResetDemo: () => void
  totalCount: number
}

export function Header({
  onNewRelease,
  onExportJson,
  onResetDemo,
  totalCount,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#09090b]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Studio identity */}
        <div className="flex min-w-0 items-center gap-3">
          <StudioMark className="h-8 w-8 shrink-0" />
          <div className="flex min-w-0 items-baseline gap-2.5">
            <span className="truncate text-sm font-semibold tracking-tight text-zinc-100 sm:text-[15px]">
              The Moond Devs
            </span>
            <span className="hidden h-3.5 w-px bg-white/15 sm:inline-block" />
            <span className="hidden font-mono text-[11px] tracking-wider text-zinc-500 uppercase sm:inline-block">
              Release Slate
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <span className="mr-1 hidden rounded-full border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-400 tabular-nums md:inline-flex">
            {totalCount} {totalCount === 1 ? 'release' : 'releases'}
          </span>

          <div ref={menuRef} className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Workspace actions"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.09] bg-white/[0.03] text-zinc-400 transition-colors hover:border-white/20 hover:bg-white/[0.07] hover:text-zinc-100 cursor-pointer"
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-52 rounded-xl border border-white/12 bg-[#141418]/95 p-1 shadow-2xl shadow-black/70 backdrop-blur-xl">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false)
                    onExportJson()
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-zinc-200 transition-colors hover:bg-white/[0.06] cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5 text-zinc-400" />
                  Export slate (.json)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false)
                    onResetDemo()
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-zinc-200 transition-colors hover:bg-white/[0.06] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-zinc-400" />
                  Restore sample slate
                </button>
                <div className="my-1 border-t border-white/[0.06]" />
                <div className="px-3 py-1.5 text-[10px] leading-relaxed text-zinc-500">
                  Shortcuts: <kbd className="font-mono text-zinc-400">N</kbd> new ·{' '}
                  <kbd className="font-mono text-zinc-400">/</kbd> search ·{' '}
                  <kbd className="font-mono text-zinc-400">1 2 3</kbd> views
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onNewRelease}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-zinc-100 px-3.5 text-xs font-semibold text-zinc-950 shadow-sm transition-all hover:bg-white active:scale-[0.98] cursor-pointer sm:text-[13px]"
          >
            <Plus className="h-4 w-4 stroke-[2.25]" />
            <span>New release</span>
          </button>
        </div>
      </div>
    </header>
  )
}
