import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check, ChevronDown } from 'lucide-react'
import { ReleaseStatus, STATUS_META, STATUS_ORDER } from '../types'

interface StatusControlProps {
  status: ReleaseStatus
  onChange: (next: ReleaseStatus) => void
  compact?: boolean
  align?: 'left' | 'right'
}

export function StatusBadge({ status, compact = false }: { status: ReleaseStatus; compact?: boolean }) {
  const meta = STATUS_META[status]
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${meta.bg} ${meta.border} ${meta.text} ${
        compact ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'
      } font-medium leading-none whitespace-nowrap`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
      {compact ? meta.shortLabel : meta.label}
    </span>
  )
}

export function StatusControl({
  status,
  onChange,
  compact = false,
  align = 'left',
}: StatusControlProps) {
  const [open, setOpen] = useState(false)
  const [coords, setCoords] = useState<{ top: number; left: number; openUp: boolean } | null>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const meta = STATUS_META[status]

  const updatePosition = () => {
    const btn = triggerRef.current
    if (!btn) return
    const rect = btn.getBoundingClientRect()
    const menuWidth = 216
    const menuHeight = 256
    const spaceBelow = window.innerHeight - rect.bottom
    const openUp = spaceBelow < menuHeight && rect.top > menuHeight

    let left = align === 'right' ? rect.right - menuWidth : rect.left
    left = Math.max(8, Math.min(left, window.innerWidth - menuWidth - 8))

    const top = openUp ? rect.top - 6 : rect.bottom + 6
    setCoords({ top, left, openUp })
  }

  useLayoutEffect(() => {
    if (!open) return
    updatePosition()
  }, [open, align])

  useEffect(() => {
    if (!open) return
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node
      if (
        triggerRef.current &&
        !triggerRef.current.contains(target) &&
        menuRef.current &&
        !menuRef.current.contains(target)
      ) {
        setOpen(false)
      }
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        setOpen(false)
      }
    }
    const handleScrollOrResize = () => updatePosition()

    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleKey, true)
    window.addEventListener('scroll', handleScrollOrResize, true)
    window.addEventListener('resize', handleScrollOrResize)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleKey, true)
      window.removeEventListener('scroll', handleScrollOrResize, true)
      window.removeEventListener('resize', handleScrollOrResize)
    }
  }, [open, align])

  return (
    <div
      className="relative inline-block"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Change status (currently ${meta.label})`}
        className={`group inline-flex items-center gap-1.5 rounded-full border transition-all cursor-pointer whitespace-nowrap ${
          meta.bg
        } ${meta.border} ${meta.text} hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30 ${
          compact ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'
        } font-medium leading-none`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
        <span>{compact ? meta.shortLabel : meta.label}</span>
        <ChevronDown
          className={`h-3 w-3 opacity-60 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open &&
        coords &&
        createPortal(
          <div
            ref={menuRef}
            role="listbox"
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'fixed',
              top: coords.top,
              left: coords.left,
              width: 216,
              transform: coords.openUp ? 'translateY(-100%)' : undefined,
            }}
            className="z-[90] rounded-xl border border-white/14 bg-[#141418]/98 p-1 shadow-2xl shadow-black/80 backdrop-blur-xl"
          >
            {STATUS_ORDER.map((id) => {
              const option = STATUS_META[id]
              const active = id === status
              return (
                <button
                  key={id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    setOpen(false)
                    if (id !== status) onChange(id)
                  }}
                  className={`flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer ${
                    active ? 'bg-white/[0.09] text-white' : 'text-zinc-300 hover:bg-white/[0.05]'
                  }`}
                >
                  <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${option.dot}`} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-medium text-zinc-100">
                      {option.label}
                    </span>
                    <span className="block truncate text-[11px] text-zinc-500">
                      {option.description}
                    </span>
                  </span>
                  {active && <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-zinc-200" />}
                </button>
              )
            })}
          </div>,
          document.body,
        )}
    </div>
  )
}
