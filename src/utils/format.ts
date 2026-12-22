import { Release, ReleaseType } from '../types'

export function parseLocalDate(isoDate: string): Date {
  const [y, m, d] = isoDate.split('-').map(Number)
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0, 0)
}

export function todayMidday(): Date {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0)
}

export function daysUntil(isoDate: string): number {
  const target = parseLocalDate(isoDate)
  const today = todayMidday()
  return Math.round((target.getTime() - today.getTime()) / 86_400_000)
}

export function formatReleaseDate(isoDate: string, compact = false): string {
  if (!isoDate) return 'TBD'
  const date = parseLocalDate(isoDate)
  if (compact) {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })
  }
  const sameYear = date.getFullYear() === new Date().getFullYear()
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    ...(sameYear ? {} : { year: 'numeric' }),
  })
}

export function formatRelativeRelease(isoDate: string, status: Release['status']): string {
  if (!isoDate) return 'Date TBD'
  const diff = daysUntil(isoDate)

  if (status === 'released') {
    if (diff === 0) return 'Dropped today'
    if (diff > 0) return `In ${diff}d`
    const abs = Math.abs(diff)
    if (abs < 7) return `${abs}d ago`
    if (abs < 60) return `${Math.round(abs / 7)}w ago`
    return `${Math.round(abs / 30)}mo ago`
  }

  if (diff === 0) return 'Drops today'
  if (diff === 1) return 'Tomorrow'
  if (diff > 1) return `In ${diff} days`
  const abs = Math.abs(diff)
  return `${abs}d overdue`
}

export function getChecklistProgress(release: Release): { done: number; total: number; pct: number } {
  const total = release.checklist.length
  const done = release.checklist.filter((c) => c.done).length
  return {
    done,
    total,
    pct: total === 0 ? 0 : Math.round((done / total) * 100),
  }
}

export function formatCreditsText(release: Release): string {
  const header = `${release.title} — ${release.format} (${release.code})\nThe Moond Devs\n`
  const lines = release.credits.map((c) => `${c.role}: ${c.name}`).join('\n')
  return lines ? `${header}\n${lines}` : header
}

export function nextCatalogCode(releases: Release[]): string {
  let maxNum = 0
  for (const r of releases) {
    const match = r.code.match(/(\d+)$/)
    if (match) {
      const n = parseInt(match[1], 10)
      if (n > maxNum) maxNum = n
    }
  }
  return `MD-${String(maxNum + 1).padStart(3, '0')}`
}

export function defaultChecklist(type: ReleaseType) {
  const items =
    type === 'film'
      ? [
          'Picture lock & master export',
          'Sound design & loudness mix',
          'Subtitles & accessibility pass',
          'Thumbnail & key art locked',
          'Schedule premiere & teaser',
        ]
      : [
          'Final mix & stereo master',
          '3000×3000 cover art locked',
          'Canvas / visualizer loop',
          'Metadata & ISRC check',
          'Upload to distributor',
        ]
  return items.map((label, idx) => ({
    id: `chk-${Date.now()}-${idx}`,
    label,
    done: false,
  }))
}

export function uid(prefix = 'id'): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`
}

export function safeExternalUrl(raw: string): string {
  const trimmed = raw.trim()
  if (!trimmed) return '#'
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  return `https://${trimmed}`
}

export function todayInputDate(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function futureInputDate(daysAhead: number): string {
  const now = new Date()
  now.setDate(now.getDate() + daysAhead)
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}
