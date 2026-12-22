import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Film, ImagePlus, Music2, Plus, Trash2, X } from 'lucide-react'
import {
  ACCENT_SWATCHES,
  COVER_PRESETS,
  CreditItem,
  FORMAT_SUGGESTIONS,
  PLATFORM_SUGGESTIONS,
  Release,
  ReleaseDraft,
  ReleaseLink,
  ReleaseStatus,
  ReleaseType,
  STATUS_META,
  STATUS_ORDER,
} from '../types'
import { defaultChecklist, futureInputDate, uid } from '../utils/format'

interface ReleaseModalProps {
  open: boolean
  initialRelease: Release | null
  defaultStatus?: ReleaseStatus
  suggestedCode: string
  onClose: () => void
  onSave: (draft: ReleaseDraft, existingId?: string) => void
}

export function ReleaseModal({
  open,
  initialRelease,
  defaultStatus = 'idea',
  suggestedCode,
  onClose,
  onSave,
}: ReleaseModalProps) {
  const [title, setTitle] = useState('')
  const [code, setCode] = useState(suggestedCode)
  const [type, setType] = useState<ReleaseType>('film')
  const [format, setFormat] = useState('Short Film')
  const [status, setStatus] = useState<ReleaseStatus>(defaultStatus)
  const [releaseDate, setReleaseDate] = useState(futureInputDate(21))
  const [runtime, setRuntime] = useState('')
  const [spec, setSpec] = useState('')
  const [logline, setLogline] = useState('')
  const [coverUrl, setCoverUrl] = useState(COVER_PRESETS[0].url)
  const [customCoverInput, setCustomCoverInput] = useState('')
  const [accent, setAccent] = useState(COVER_PRESETS[0].accent)
  const [platforms, setPlatforms] = useState<string[]>(['YouTube'])
  const [credits, setCredits] = useState<CreditItem[]>([])
  const [links, setLinks] = useState<ReleaseLink[]>([])
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open) return
    setError('')
    setCustomCoverInput('')

    if (initialRelease) {
      setTitle(initialRelease.title)
      setCode(initialRelease.code)
      setType(initialRelease.type)
      setFormat(initialRelease.format)
      setStatus(initialRelease.status)
      setReleaseDate(initialRelease.releaseDate)
      setRuntime(initialRelease.runtime)
      setSpec(initialRelease.spec)
      setLogline(initialRelease.logline)
      setCoverUrl(initialRelease.coverUrl)
      setAccent(initialRelease.accent)
      setPlatforms(initialRelease.platforms)
      setCredits(initialRelease.credits)
      setLinks(initialRelease.links)
      setNotes(initialRelease.notes)
    } else {
      const preset =
        COVER_PRESETS[Math.floor(Math.random() * COVER_PRESETS.length)]
      setTitle('')
      setCode(suggestedCode)
      setType('film')
      setFormat('Short Film')
      setStatus(defaultStatus)
      setReleaseDate(futureInputDate(21))
      setRuntime('')
      setSpec('4K · 2.39:1')
      setLogline('')
      setCoverUrl(preset.url)
      setAccent(preset.accent)
      setPlatforms(['YouTube', 'Vimeo'])
      setCredits([{ id: uid('cr'), role: 'Production', name: 'The Moond Devs' }])
      setLinks([])
      setNotes('')
    }
  }, [open, initialRelease, defaultStatus, suggestedCode])

  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  const switchType = (nextType: ReleaseType) => {
    setType(nextType)
    if (!initialRelease) {
      setFormat(FORMAT_SUGGESTIONS[nextType][0])
      setSpec(nextType === 'film' ? '4K · 2.39:1' : '112 BPM · Am')
      setPlatforms(nextType === 'film' ? ['YouTube', 'Vimeo'] : ['Spotify', 'Apple Music'])
    }
  }

  const togglePlatform = (p: string) => {
    setPlatforms((prev) =>
      prev.includes(p) ? prev.filter((item) => item !== p) : [...prev, p],
    )
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 2.5 * 1024 * 1024) {
      setError('Cover image must be under 2.5 MB for local storage.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCoverUrl(reader.result)
        setError('')
      }
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) {
      setError('Give this release a title before saving.')
      return
    }
    if (!releaseDate) {
      setError('Pick a target release date.')
      return
    }

    const cleanCredits = credits.filter((c) => c.role.trim() || c.name.trim())
    const cleanLinks = links.filter((l) => l.label.trim() && l.url.trim())

    const draft: ReleaseDraft = {
      code: code.trim() || suggestedCode,
      title: title.trim(),
      type,
      format: format.trim() || FORMAT_SUGGESTIONS[type][0],
      status,
      releaseDate,
      logline: logline.trim(),
      coverUrl: coverUrl.trim() || COVER_PRESETS[0].url,
      accent,
      runtime: runtime.trim(),
      spec: spec.trim(),
      platforms,
      credits: cleanCredits,
      links: cleanLinks,
      checklist: initialRelease ? initialRelease.checklist : defaultChecklist(type),
      notes: notes.trim(),
    }

    onSave(draft, initialRelease?.id)
  }

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={initialRelease ? 'Edit release' : 'New release'}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-white/12 bg-[#0f0f13] shadow-2xl shadow-black/80 sm:rounded-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4 sm:px-6">
              <div>
                <h2 className="text-base font-semibold text-white">
                  {initialRelease ? 'Edit release' : 'New release'}
                </h2>
                <p className="mt-0.5 text-xs text-zinc-400">
                  Saved straight to your studio slate in this browser.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/[0.08] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
              {error && (
                <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200">
                  {error}
                </div>
              )}

              {/* Type toggle + Catalog code */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex h-9 items-center rounded-lg border border-white/10 bg-white/[0.03] p-0.5">
                  <button
                    type="button"
                    onClick={() => switchType('film')}
                    className={`inline-flex h-full items-center gap-1.5 rounded-md px-3.5 text-xs font-medium transition-all cursor-pointer ${
                      type === 'film'
                        ? 'bg-white/[0.12] text-white'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <Film className="h-3.5 w-3.5" />
                    Film
                  </button>
                  <button
                    type="button"
                    onClick={() => switchType('music')}
                    className={`inline-flex h-full items-center gap-1.5 rounded-md px-3.5 text-xs font-medium transition-all cursor-pointer ${
                      type === 'music'
                        ? 'bg-white/[0.12] text-white'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <Music2 className="h-3.5 w-3.5" />
                    Music
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <label className="text-[11px] font-mono text-zinc-500 uppercase">
                    Code
                  </label>
                  <input
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="h-8 w-24 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 font-mono text-xs text-zinc-100 focus:border-white/25 focus:outline-none"
                  />
                </div>
              </div>

              {/* Title + Format */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1.5fr_1fr]">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Title
                  </label>
                  <input
                    type="text"
                    autoFocus
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={
                      type === 'film' ? 'e.g., Lunar Static' : 'e.g., Midnight Echo'
                    }
                    className="h-10 w-full rounded-lg border border-white/10 bg-white/[0.03] px-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-white/30 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Format
                  </label>
                  <input
                    type="text"
                    value={format}
                    onChange={(e) => setFormat(e.target.value)}
                    className="h-10 w-full rounded-lg border border-white/10 bg-white/[0.03] px-3 text-sm text-zinc-100 focus:border-white/30 focus:outline-none"
                  />
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {FORMAT_SUGGESTIONS[type].map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => setFormat(suggestion)}
                        className={`rounded-md px-2 py-0.5 text-[10px] transition-colors cursor-pointer ${
                          format === suggestion
                            ? 'bg-white/15 text-white'
                            : 'bg-white/[0.04] text-zinc-500 hover:text-zinc-200'
                        }`}
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Status + Date + Runtime + Spec */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Stage
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as ReleaseStatus)}
                    className="h-9 w-full rounded-lg border border-white/10 bg-[#141418] px-2.5 text-xs text-zinc-100 focus:border-white/30 focus:outline-none"
                  >
                    {STATUS_ORDER.map((id) => (
                      <option key={id} value={id}>
                        {STATUS_META[id].label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Release date
                  </label>
                  <input
                    type="date"
                    value={releaseDate}
                    onChange={(e) => setReleaseDate(e.target.value)}
                    className="h-9 w-full rounded-lg border border-white/10 bg-[#141418] px-2.5 font-mono text-xs text-zinc-100 focus:border-white/30 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Runtime
                  </label>
                  <input
                    type="text"
                    value={runtime}
                    onChange={(e) => setRuntime(e.target.value)}
                    placeholder={type === 'film' ? '08:30' : '03:45'}
                    className="h-9 w-full rounded-lg border border-white/10 bg-white/[0.03] px-2.5 font-mono text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-white/30 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                    {type === 'film' ? 'Resolution / AR' : 'BPM / Key'}
                  </label>
                  <input
                    type="text"
                    value={spec}
                    onChange={(e) => setSpec(e.target.value)}
                    placeholder={type === 'film' ? '4K · 2.39:1' : '116 BPM · F#m'}
                    className="h-9 w-full rounded-lg border border-white/10 bg-white/[0.03] px-2.5 font-mono text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-white/30 focus:outline-none"
                  />
                </div>
              </div>

              {/* Cover Art Picker */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-xs font-medium text-zinc-300">
                    Cover artwork
                  </label>
                  <label className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition-colors hover:bg-white/[0.09] hover:text-white cursor-pointer">
                    <ImagePlus className="h-3.5 w-3.5" />
                    Upload image
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                  {COVER_PRESETS.map((preset) => {
                    const active = coverUrl === preset.url
                    return (
                      <button
                        key={preset.url}
                        type="button"
                        onClick={() => {
                          setCoverUrl(preset.url)
                          setAccent(preset.accent)
                        }}
                        title={preset.label}
                        className={`relative aspect-square overflow-hidden rounded-lg transition-all cursor-pointer ${
                          active
                            ? 'ring-2 ring-white ring-offset-2 ring-offset-[#0f0f13]'
                            : 'opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={preset.url}
                          alt={preset.label}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    )
                  })}
                </div>

                <div className="mt-2.5 flex flex-col gap-2 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    value={customCoverInput}
                    onChange={(e) => setCustomCoverInput(e.target.value)}
                    onBlur={() => {
                      if (customCoverInput.trim()) setCoverUrl(customCoverInput.trim())
                    }}
                    placeholder="Or paste a custom image URL…"
                    className="h-8 flex-1 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 text-xs text-zinc-200 placeholder:text-zinc-600 focus:border-white/25 focus:outline-none"
                  />

                  <div className="flex items-center gap-1.5">
                    {ACCENT_SWATCHES.map((sw) => (
                      <button
                        key={sw.value}
                        type="button"
                        onClick={() => setAccent(sw.value)}
                        title={sw.name}
                        aria-label={`Accent color ${sw.name}`}
                        className={`h-5 w-5 rounded-full transition-transform cursor-pointer ${
                          accent === sw.value
                            ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-[#0f0f13]'
                            : 'opacity-70 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: sw.value }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Logline */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Logline / description
                </label>
                <textarea
                  rows={2}
                  value={logline}
                  onChange={(e) => setLogline(e.target.value)}
                  placeholder="One or two sentences that capture the world or sound…"
                  className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs leading-relaxed text-zinc-100 placeholder:text-zinc-600 focus:border-white/30 focus:outline-none"
                />
              </div>

              {/* Platforms */}
              <div>
                <label className="mb-2 block text-xs font-medium text-zinc-300">
                  Channels
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {PLATFORM_SUGGESTIONS[type].map((p) => {
                    const active = platforms.includes(p)
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => togglePlatform(p)}
                        className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'border-white/25 bg-white/[0.12] text-white'
                            : 'border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                        }`}
                      >
                        {p}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Credits */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-xs font-medium text-zinc-300">Credits</label>
                  <button
                    type="button"
                    onClick={() =>
                      setCredits((prev) => [...prev, { id: uid('cr'), role: '', name: '' }])
                    }
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-400 hover:text-zinc-100 cursor-pointer"
                  >
                    <Plus className="h-3 w-3" />
                    Add credit
                  </button>
                </div>
                <div className="space-y-2">
                  {credits.map((credit) => (
                    <div key={credit.id} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={credit.role}
                        onChange={(e) =>
                          setCredits((prev) =>
                            prev.map((c) =>
                              c.id === credit.id ? { ...c, role: e.target.value } : c,
                            ),
                          )
                        }
                        placeholder="Role (e.g., Director)"
                        className="h-8 w-2/5 rounded-lg border border-white/[0.09] bg-white/[0.025] px-2.5 text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-white/25 focus:outline-none"
                      />
                      <input
                        type="text"
                        value={credit.name}
                        onChange={(e) =>
                          setCredits((prev) =>
                            prev.map((c) =>
                              c.id === credit.id ? { ...c, name: e.target.value } : c,
                            ),
                          )
                        }
                        placeholder="Name"
                        className="h-8 flex-1 rounded-lg border border-white/[0.09] bg-white/[0.025] px-2.5 text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-white/25 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setCredits((prev) => prev.filter((c) => c.id !== credit.id))
                        }
                        aria-label="Remove credit"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-zinc-500 hover:bg-white/[0.06] hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="text-xs font-medium text-zinc-300">
                    Links & Assets
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setLinks((prev) => [...prev, { id: uid('ln'), label: '', url: '' }])
                    }
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-400 hover:text-zinc-100 cursor-pointer"
                  >
                    <Plus className="h-3 w-3" />
                    Add link
                  </button>
                </div>
                <div className="space-y-2">
                  {links.map((link) => (
                    <div key={link.id} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={link.label}
                        onChange={(e) =>
                          setLinks((prev) =>
                            prev.map((l) =>
                              l.id === link.id ? { ...l, label: e.target.value } : l,
                            ),
                          )
                        }
                        placeholder="Label (e.g., YouTube)"
                        className="h-8 w-2/5 rounded-lg border border-white/[0.09] bg-white/[0.025] px-2.5 text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-white/25 focus:outline-none"
                      />
                      <input
                        type="text"
                        value={link.url}
                        onChange={(e) =>
                          setLinks((prev) =>
                            prev.map((l) =>
                              l.id === link.id ? { ...l, url: e.target.value } : l,
                            ),
                          )
                        }
                        placeholder="https://…"
                        className="h-8 flex-1 rounded-lg border border-white/[0.09] bg-white/[0.025] px-2.5 font-mono text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-white/25 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setLinks((prev) => prev.filter((l) => l.id !== link.id))
                        }
                        aria-label="Remove link"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-zinc-500 hover:bg-white/[0.06] hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                  {links.length === 0 && (
                    <p className="text-[11px] text-zinc-600">
                      Add YouTube, Spotify, Drive, or press kit links anytime.
                    </p>
                  )}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Studio notes
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Rollout timing, technical notes, playlist pitch ideas…"
                  className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs leading-relaxed text-zinc-100 placeholder:text-zinc-600 focus:border-white/30 focus:outline-none"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-2.5 border-t border-white/[0.08] bg-[#0f0f13] px-5 py-3.5 sm:px-6">
              <button
                type="button"
                onClick={onClose}
                className="h-9 rounded-lg px-3.5 text-xs font-medium text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-zinc-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-9 rounded-lg bg-zinc-100 px-4 text-xs font-semibold text-zinc-950 transition-colors hover:bg-white cursor-pointer"
              >
                {initialRelease ? 'Save changes' : 'Add to slate'}
              </button>
            </div>
          </motion.form>
        </div>
      )}
    </AnimatePresence>
  )
}
