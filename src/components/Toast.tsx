import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Info, RotateCcw } from 'lucide-react'

export interface ToastMessage {
  id: number
  text: string
  tone?: 'success' | 'info' | 'undo'
  actionLabel?: string
  onAction?: () => void
}

export function Toast({
  toast,
  onDismiss,
}: {
  toast: ToastMessage | null
  onDismiss: () => void
}) {
  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 justify-center px-4 sm:bottom-6">
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-white/14 bg-[#17171c]/95 px-4 py-2 text-xs font-medium text-zinc-100 shadow-2xl shadow-black/70 backdrop-blur-xl"
          >
            {toast.tone === 'info' ? (
              <Info className="h-3.5 w-3.5 shrink-0 text-sky-400" />
            ) : toast.tone === 'undo' ? (
              <RotateCcw className="h-3.5 w-3.5 shrink-0 text-amber-300" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            )}
            <span>{toast.text}</span>
            {toast.actionLabel && toast.onAction && (
              <button
                type="button"
                onClick={() => {
                  toast.onAction?.()
                  onDismiss()
                }}
                className="ml-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-white transition-colors hover:bg-white/20 cursor-pointer"
              >
                {toast.actionLabel}
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
