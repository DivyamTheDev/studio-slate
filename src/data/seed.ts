import { Release } from '../types'

/**
 * Helper to keep seeded dates relative to today so the tracker always feels
 * alive with upcoming countdowns and recent releases regardless of when opened.
 */
function offsetDate(daysFromToday: number): string {
  const date = new Date()
  date.setHours(12, 0, 0, 0)
  date.setDate(date.getDate() + daysFromToday)
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function isoOffset(hoursAgo: number): string {
  return new Date(Date.now() - hoursAgo * 3600_000).toISOString()
}

export function createSeedReleases(): Release[] {
  return [
    {
      id: 'rel-midnight-transit',
      code: 'MD-014',
      title: 'Midnight Transit',
      type: 'film',
      format: 'Short Film',
      status: 'scheduled',
      releaseDate: offsetDate(5),
      logline:
        'A sleepless commuter catches the last elevated train across the harbor and finds every carriage holds a different memory of the same city.',
      coverUrl: '/covers/midnight-transit.jpg',
      accent: '#38bdf8',
      runtime: '11:42',
      spec: '4K · 2.39:1',
      platforms: ['YouTube', 'Vimeo', 'Festival Run'],
      credits: [
        { id: 'c1', role: 'Director', name: 'Aarav Mehta' },
        { id: 'c2', role: 'Visual Systems', name: 'The Moond Devs' },
        { id: 'c3', role: 'Original Score', name: 'Nadia Chen' },
        { id: 'c4', role: 'Sound Design', name: 'Devon Brooks' },
        { id: 'c5', role: 'Color Grade', name: 'Sora Takahashi' },
      ],
      links: [
        { id: 'l1', label: 'YouTube Premiere', url: 'https://youtube.com/@themoonddevs' },
        { id: 'l2', label: 'Final Master (Drive)', url: 'https://drive.google.com' },
        { id: 'l3', label: 'Press Stills & Poster', url: 'https://vimeo.com' },
      ],
      checklist: [
        { id: 'k1', label: 'Picture lock & 4K ProRes export', done: true },
        { id: 'k2', label: 'Dolby loudness mix (-14 LUFS)', done: true },
        { id: 'k3', label: 'Subtitles (EN / JP / ES)', done: true },
        { id: 'k4', label: 'Thumbnail & teaser cutdown', done: true },
        { id: 'k5', label: 'Schedule YouTube premiere post', done: false },
      ],
      notes:
        'Premiere goes live at 9:00 PM IST / 10:30 AM EST. Hold the 45-second vertical teaser for 4 hours after drop to ride initial watch-time.',
      updatedAt: isoOffset(3),
    },
    {
      id: 'rel-velvet-signal',
      code: 'MD-015',
      title: 'Velvet Signal',
      type: 'music',
      format: 'Single',
      status: 'final_review',
      releaseDate: offsetDate(12),
      logline:
        'Late-night modular synth pulse wrapped in processed cello harmonics and whisper-close vocal chops.',
      coverUrl: '/covers/velvet-signal.jpg',
      accent: '#a78bfa',
      runtime: '03:46',
      spec: '116 BPM · F#m',
      platforms: ['Spotify', 'Apple Music', 'YouTube Music'],
      credits: [
        { id: 'c1', role: 'Producer', name: 'Nadia Chen' },
        { id: 'c2', role: 'Co-Production', name: 'Kian Patel' },
        { id: 'c3', role: 'Mastering', name: 'Glasshouse Audio' },
        { id: 'c4', role: 'Artwork', name: 'The Moond Devs' },
      ],
      links: [
        { id: 'l1', label: 'Master WAV Check', url: 'https://soundcloud.com' },
        { id: 'l2', label: 'Spotify Pre-save', url: 'https://open.spotify.com' },
      ],
      checklist: [
        { id: 'k1', label: 'Final vocal stem polish', done: true },
        { id: 'k2', label: 'Stereo & Atmos masters', done: true },
        { id: 'k3', label: '3000×3000 cover art locked', done: true },
        { id: 'k4', label: 'Canvas loop (8s vertical)', done: false },
        { id: 'k5', label: 'Upload via distributor', done: false },
      ],
      notes:
        'Check sub-bass translation on phone speakers before approving v4 master. Pitch editorial playlists once uploaded.',
      updatedAt: isoOffset(9),
    },
    {
      id: 'rel-nocturne-04',
      code: 'MD-016',
      title: 'Nocturne 04',
      type: 'music',
      format: 'EP',
      status: 'in_production',
      releaseDate: offsetDate(29),
      logline:
        'Four architectural ambient pieces recorded with concrete hall impulses, felt piano, and subtle AI-morphed rain textures.',
      coverUrl: '/covers/nocturne-04.jpg',
      accent: '#f59e0b',
      runtime: '16:18',
      spec: '88 BPM · Dm',
      platforms: ['Spotify', 'Apple Music', 'Bandcamp'],
      credits: [
        { id: 'c1', role: 'Composer', name: 'Rohan Kulkarni' },
        { id: 'c2', role: 'Mix Engineer', name: 'Nadia Chen' },
        { id: 'c3', role: 'Visual Identity', name: 'The Moond Devs' },
      ],
      links: [
        { id: 'l1', label: 'Tracklist & Roughs', url: 'https://bandcamp.com' },
      ],
      checklist: [
        { id: 'k1', label: 'Track 1–3 arrangements', done: true },
        { id: 'k2', label: 'Track 4 felt piano overdub', done: false },
        { id: 'k3', label: 'Sequence transitions & fades', done: false },
        { id: 'k4', label: 'Full-EP visualizer loop', done: false },
      ],
      notes:
        'Track 3 ends on a resonant low D—crossfade directly into Track 4 rain bed with zero dead air.',
      updatedAt: isoOffset(22),
    },
    {
      id: 'rel-paper-orbit',
      code: 'MD-017',
      title: 'Paper Orbit',
      type: 'film',
      format: 'Animated Short',
      status: 'in_production',
      releaseDate: offsetDate(44),
      logline:
        'A handmade paper satellite wakes up above a sleeping planet and tries to mail a single folded postcard back home.',
      coverUrl: '/covers/paper-orbit.jpg',
      accent: '#818cf8',
      runtime: '06:15',
      spec: '4K · 16:9',
      platforms: ['YouTube', 'Vimeo', 'Festival Run'],
      credits: [
        { id: 'c1', role: 'Direction & Lookdev', name: 'Maya Lin' },
        { id: 'c2', role: 'Animation Pipeline', name: 'The Moond Devs' },
        { id: 'c3', role: 'Foley & Sound', name: 'Devon Brooks' },
      ],
      links: [
        { id: 'l1', label: 'Animatic v2', url: 'https://vimeo.com' },
      ],
      checklist: [
        { id: 'k1', label: 'Storyboard & timing animatic', done: true },
        { id: 'k2', label: 'Act I renders (shots 01–18)', done: true },
        { id: 'k3', label: 'Act II renders (shots 19–34)', done: false },
        { id: 'k4', label: 'Paper crinkle foley session', done: false },
        { id: 'k5', label: 'End titles & festival DCP', done: false },
      ],
      notes:
        'Keep frame-rate subtly stepped at 12fps on the origami wings while camera moves stay smooth 24fps.',
      updatedAt: isoOffset(36),
    },
    {
      id: 'rel-static-lullaby',
      code: 'MD-018',
      title: 'Static Lullaby',
      type: 'music',
      format: 'Single',
      status: 'idea',
      releaseDate: offsetDate(62),
      logline:
        'Rainy-windshield dream pop built around detuned cassette loops, dusty drums, and half-remembered radio voices.',
      coverUrl: '/covers/static-lullaby.jpg',
      accent: '#fb7185',
      runtime: '03:18',
      spec: '94 BPM · Ab',
      platforms: ['Spotify', 'YouTube Music', 'SoundCloud'],
      credits: [
        { id: 'c1', role: 'Songwriter', name: 'Kian Patel' },
        { id: 'c2', role: 'Creative Direction', name: 'The Moond Devs' },
      ],
      links: [],
      checklist: [
        { id: 'k1', label: 'Lock chorus hook & tempo', done: true },
        { id: 'k2', label: 'Record wet-street ambience', done: false },
        { id: 'k3', label: 'Write verse 2 lyrics', done: false },
        { id: 'k4', label: 'Commission cover treatment', done: false },
      ],
      notes:
        'Pair release with a 60-second loop of rain droplets moving across neon glass for YouTube Shorts.',
      updatedAt: isoOffset(60),
    },
    {
      id: 'rel-saltwater-echo',
      code: 'MD-013',
      title: 'Saltwater Echo',
      type: 'film',
      format: 'Short Film',
      status: 'released',
      releaseDate: offsetDate(-14),
      logline:
        'At first tide, a coastal archivist records disappearing lighthouse foghorns and discovers a voice answering from across the bay.',
      coverUrl: '/covers/saltwater-echo.jpg',
      accent: '#2dd4bf',
      runtime: '09:08',
      spec: '4K · 2.00:1',
      platforms: ['YouTube', 'Vimeo', 'Instagram Reels'],
      credits: [
        { id: 'c1', role: 'Director', name: 'Aarav Mehta' },
        { id: 'c2', role: 'Cinematography', name: 'Maya Lin' },
        { id: 'c3', role: 'Sound & Mix', name: 'Devon Brooks' },
        { id: 'c4', role: 'Production', name: 'The Moond Devs' },
      ],
      links: [
        { id: 'l1', label: 'Watch on YouTube', url: 'https://youtube.com' },
        { id: 'l2', label: 'Vimeo Staff Pick Cut', url: 'https://vimeo.com' },
        { id: 'l3', label: 'Behind the Scenes', url: 'https://instagram.com' },
      ],
      checklist: [
        { id: 'k1', label: '4K master uploaded', done: true },
        { id: 'k2', label: 'Chapters & credits added', done: true },
        { id: 'k3', label: 'Launch reel published', done: true },
        { id: 'k4', label: 'Archive project files', done: true },
      ],
      notes:
        'Passed 48K views in the first week with 64% average retention. Highest-performing comment thread asks for the ambient stems.',
      updatedAt: isoOffset(168),
    },
    {
      id: 'rel-glass-meridian',
      code: 'MD-012',
      title: 'Glass Meridian',
      type: 'music',
      format: 'Album',
      status: 'released',
      releaseDate: offsetDate(-41),
      logline:
        'Nine nocturnal instrumentals exploring liquid percussion, shimmering FM glass tones, and deep wide-screen sub bass.',
      coverUrl: '/covers/glass-meridian.jpg',
      accent: '#34d399',
      runtime: '38:52',
      spec: '104 BPM · Em',
      platforms: ['Spotify', 'Apple Music', 'Bandcamp'],
      credits: [
        { id: 'c1', role: 'Executive Producer', name: 'The Moond Devs' },
        { id: 'c2', role: 'Lead Artist', name: 'Nadia Chen' },
        { id: 'c3', role: 'Mastering', name: 'Glasshouse Audio' },
        { id: 'c4', role: 'Cover Art', name: 'Sora Takahashi' },
      ],
      links: [
        { id: 'l1', label: 'Stream on Spotify', url: 'https://open.spotify.com' },
        { id: 'l2', label: 'Apple Music', url: 'https://music.apple.com' },
        { id: 'l3', label: 'Bandcamp Deluxe', url: 'https://bandcamp.com' },
      ],
      checklist: [
        { id: 'k1', label: 'All 9 tracks cleared & live', done: true },
        { id: 'k2', label: 'Bandcamp liner notes PDF', done: true },
        { id: 'k3', label: 'Vinyl test press sign-off', done: true },
      ],
      notes:
        'Featured on two late-night editorial playlists. Track 04 ("Mercury Drift") accounts for 42% of total streams.',
      updatedAt: isoOffset(420),
    },
    {
      id: 'rel-afterimage',
      code: 'MD-011',
      title: 'Afterimage',
      type: 'film',
      format: 'Music Video',
      status: 'released',
      releaseDate: offsetDate(-68),
      logline:
        'Single-take silhouette choreography shot through volumetric fog and slow-shutter moonlight bursts.',
      coverUrl: '/covers/afterimage.jpg',
      accent: '#94a3b8',
      runtime: '04:05',
      spec: '4K · 1.66:1',
      platforms: ['YouTube', 'Instagram Reels', 'TikTok'],
      credits: [
        { id: 'c1', role: 'Director', name: 'Maya Lin' },
        { id: 'c2', role: 'Choreography', name: 'Elena Novak' },
        { id: 'c3', role: 'AI Lighting Pass', name: 'The Moond Devs' },
        { id: 'c4', role: 'Track', name: 'Nadia Chen' },
      ],
      links: [
        { id: 'l1', label: 'YouTube Video', url: 'https://youtube.com' },
        { id: 'l2', label: 'Director Cut (Vimeo)', url: 'https://vimeo.com' },
      ],
      checklist: [
        { id: 'k1', label: 'Master delivery', done: true },
        { id: 'k2', label: 'Vertical cutdowns shipped', done: true },
        { id: 'k3', label: 'Credits pinned in comments', done: true },
      ],
      notes:
        'Reference look for future live-session collaborations. Slow-shutter silk motif became a signature frame in our studio reel.',
      updatedAt: isoOffset(760),
    },
  ]
}
