import { NextResponse } from 'next/server'

export interface AppLookupCandidate {
  trackId: number
  trackName: string
  sellerName: string
  bundleId: string
  version: string
  minimumOsVersion: string
  releaseDate: string
  artworkUrl100: string
  hasIpadScreenshots: boolean
  cohort: 'blocked_now' | 'spring_2027' | 'april_2027_sdk' | 'low_risk'
}

const IOS_27_SDK_CUTOFF_ISO = '2026-09-15T00:00:00Z'
const MAX_QUERY_LENGTH = 160

function parseOsVersionNumber(raw: string): number | null {
  const match = raw.match(/^(\d+(?:\.\d+)?)/)
  if (!match) {
    return null
  }
  const parsed = Number.parseFloat(match[1])
  return Number.isFinite(parsed) ? parsed : null
}

function classifyCohort(
  minimumOsVersion: string,
  currentVersionReleaseDate: string
): AppLookupCandidate['cohort'] {
  const minOs = parseOsVersionNumber(minimumOsVersion)
  if (minOs !== null && minOs < 13) {
    return 'blocked_now'
  }
  if (minOs !== null && minOs < 15) {
    return 'spring_2027'
  }
  const releaseTime = Date.parse(currentVersionReleaseDate)
  const cutoffTime = Date.parse(IOS_27_SDK_CUTOFF_ISO)
  if (Number.isFinite(releaseTime) && releaseTime < cutoffTime) {
    return 'april_2027_sdk'
  }
  return 'low_risk'
}

function extractTrackId(input: string): string | null {
  const trimmed = input.trim()
  if (/^\d{6,15}$/.test(trimmed)) {
    return trimmed
  }
  const urlMatch = trimmed.match(/\/id(\d{6,15})(?:\D|$)/)
  if (urlMatch) {
    return urlMatch[1]
  }
  const queryIdMatch = trimmed.match(/[?&]id=(\d{6,15})(?:\D|$)/)
  if (queryIdMatch) {
    return queryIdMatch[1]
  }
  return null
}

function normalizeRecord(raw: unknown): AppLookupCandidate | null {
  if (typeof raw !== 'object' || raw === null) {
    return null
  }
  const item = raw as Record<string, unknown>
  if (typeof item.trackId !== 'number' || typeof item.trackName !== 'string') {
    return null
  }
  const minimumOsVersion =
    typeof item.minimumOsVersion === 'string' ? item.minimumOsVersion : '不明'
  const currentVersionReleaseDate =
    typeof item.currentVersionReleaseDate === 'string'
      ? item.currentVersionReleaseDate
      : '2025-01-01T00:00:00Z'
  const ipadScreenshots = Array.isArray(item.ipadScreenshotUrls)
    ? item.ipadScreenshotUrls.filter((u): u is string => typeof u === 'string')
    : []
  const artworkUrl100 =
    typeof item.artworkUrl100 === 'string'
      ? item.artworkUrl100
      : typeof item.artworkUrl512 === 'string'
        ? item.artworkUrl512
        : '/assets/openhealth/openhealth-logo-icon.png'

  return {
    trackId: item.trackId,
    trackName: item.trackName,
    sellerName: typeof item.sellerName === 'string' ? item.sellerName : '',
    bundleId: typeof item.bundleId === 'string' ? item.bundleId : 'unknown',
    version: typeof item.version === 'string' ? item.version : '1.0',
    minimumOsVersion,
    releaseDate: currentVersionReleaseDate.slice(0, 10),
    artworkUrl100,
    hasIpadScreenshots: ipadScreenshots.length > 0,
    cohort: classifyCohort(minimumOsVersion, currentVersionReleaseDate),
  }
}

export async function GET(request: Request): Promise<NextResponse> {
  const { searchParams } = new URL(request.url)
  const rawQuery = (searchParams.get('q') ?? '').trim().slice(0, MAX_QUERY_LENGTH)

  if (rawQuery.length < 2) {
    return NextResponse.json({ items: [] })
  }

  const directId = extractTrackId(rawQuery)
  const upstreamUrl = directId
    ? `https://itunes.apple.com/lookup?id=${encodeURIComponent(directId)}&country=jp`
    : `https://itunes.apple.com/search?term=${encodeURIComponent(rawQuery)}&country=jp&entity=software&limit=5`

  const upstream = await fetch(upstreamUrl, {
    next: { revalidate: 600 },
  })

  if (!upstream.ok) {
    return NextResponse.json(
      { error: 'App Store lookup failed', items: [] },
      { status: 502 }
    )
  }

  const payload: unknown = await upstream.json()
  if (typeof payload !== 'object' || payload === null || !('results' in payload)) {
    return NextResponse.json({ items: [] })
  }

  const rawResults = (payload as { results: unknown }).results
  if (!Array.isArray(rawResults)) {
    return NextResponse.json({ items: [] })
  }

  const items = rawResults
    .map(normalizeRecord)
    .filter((entry): entry is AppLookupCandidate => entry !== null)
    .slice(0, 5)

  return NextResponse.json(
    { items },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=1800',
      },
    }
  )
}
