export type ReleaseType = 'film' | 'music'

export type ReleaseStatus =
  | 'idea'
  | 'in_production'
  | 'final_review'
  | 'scheduled'
  | 'released'

export type ViewMode = 'list' | 'board' | 'gallery'

export type SortOption = 'date_asc' | 'date_desc' | 'updated_desc' | 'title_asc' | 'status'

export interface CreditItem {
  id: string
  role: string
  name: string
}

export interface ReleaseLink {
  id: string
  label: string
  url: string
}

export interface ChecklistItem {
  id: string
  label: string
  done: boolean
}

export interface Release {
  id: string
  code: string
  title: string
  type: ReleaseType
  format: string
  status: ReleaseStatus
  releaseDate: string // YYYY-MM-DD
  logline: string
  coverUrl: string
  accent: string // hex color for subtle ambient wash
  runtime: string // e.g., "14:20" or "03:48"
  spec: string // e.g., "4K · 2.39:1" or "118 BPM · F#m"
  platforms: string[]
  credits: CreditItem[]
  links: ReleaseLink[]
  checklist: ChecklistItem[]
  notes: string
  updatedAt: string // ISO string
}

export type ReleaseDraft = Omit<Release, 'id' | 'updatedAt'>

export interface StatusMeta {
  id: ReleaseStatus
  label: string
  shortLabel: string
  description: string
  dot: string
  text: string
  bg: string
  border: string
  order: number
}

export const STATUS_ORDER: ReleaseStatus[] = [
  'idea',
  'in_production',
  'final_review',
  'scheduled',
  'released',
]

export const STATUS_META: Record<ReleaseStatus, StatusMeta> = {
  idea: {
    id: 'idea',
    label: 'Concept',
    shortLabel: 'Concept',
    description: 'Treatment, demo, or early pitch',
    dot: 'bg-zinc-400',
    text: 'text-zinc-300',
    bg: 'bg-zinc-500/12',
    border: 'border-zinc-500/25',
    order: 0,
  },
  in_production: {
    id: 'in_production',
    label: 'In Production',
    shortLabel: 'Production',
    description: 'Active filming, AI rendering, or tracking',
    dot: 'bg-sky-400',
    text: 'text-sky-300',
    bg: 'bg-sky-500/12',
    border: 'border-sky-400/25',
    order: 1,
  },
  final_review: {
    id: 'final_review',
    label: 'Final Cut / Mix',
    shortLabel: 'Final Cut',
    description: 'Grade, master, sound design & QA',
    dot: 'bg-amber-400',
    text: 'text-amber-300',
    bg: 'bg-amber-500/12',
    border: 'border-amber-400/25',
    order: 2,
  },
  scheduled: {
    id: 'scheduled',
    label: 'Scheduled',
    shortLabel: 'Scheduled',
    description: 'Locked & queued for premiere',
    dot: 'bg-violet-400',
    text: 'text-violet-300',
    bg: 'bg-violet-500/12',
    border: 'border-violet-400/25',
    order: 3,
  },
  released: {
    id: 'released',
    label: 'Released',
    shortLabel: 'Released',
    description: 'Live across studio channels',
    dot: 'bg-emerald-400',
    text: 'text-emerald-300',
    bg: 'bg-emerald-500/12',
    border: 'border-emerald-400/25',
    order: 4,
  },
}

export const FORMAT_SUGGESTIONS: Record<ReleaseType, string[]> = {
  film: ['Short Film', 'Music Video', 'Animated Short', 'Visual Essay', 'Teaser'],
  music: ['Single', 'EP', 'Album', 'Original Score', 'Remix'],
}

export const PLATFORM_SUGGESTIONS: Record<ReleaseType, string[]> = {
  film: ['YouTube', 'Vimeo', 'Festival Run', 'Instagram Reels', 'TikTok'],
  music: ['Spotify', 'Apple Music', 'YouTube Music', 'Bandcamp', 'SoundCloud'],
}

export const ACCENT_SWATCHES = [
  { name: 'Lunar Silver', value: '#94a3b8' },
  { name: 'Harbor Cyan', value: '#38bdf8' },
  { name: 'Electric Violet', value: '#a78bfa' },
  { name: 'Tungsten Amber', value: '#f59e0b' },
  { name: 'Sea Glass', value: '#2dd4bf' },
  { name: 'Rose Dusk', value: '#fb7185' },
  { name: 'Jade Mist', value: '#34d399' },
  { name: 'Indigo Night', value: '#818cf8' },
]

export const COVER_PRESETS = [
  { label: 'Midnight Transit', url: '/covers/midnight-transit.jpg', accent: '#38bdf8' },
  { label: 'Velvet Signal', url: '/covers/velvet-signal.jpg', accent: '#a78bfa' },
  { label: 'Saltwater Echo', url: '/covers/saltwater-echo.jpg', accent: '#2dd4bf' },
  { label: 'Nocturne 04', url: '/covers/nocturne-04.jpg', accent: '#f59e0b' },
  { label: 'Paper Orbit', url: '/covers/paper-orbit.jpg', accent: '#818cf8' },
  { label: 'Glass Meridian', url: '/covers/glass-meridian.jpg', accent: '#34d399' },
  { label: 'Static Lullaby', url: '/covers/static-lullaby.jpg', accent: '#fb7185' },
  { label: 'Afterimage', url: '/covers/afterimage.jpg', accent: '#94a3b8' },
]
