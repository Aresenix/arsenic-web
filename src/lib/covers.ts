// Custom covers for the music card. A song listed here always uses your cover,
// even if Spotify or the Cover Art Archive has one.
//
// 1. Put the image in public/covers/ (square works best, e.g. 600x600).
// 2. Add a line below: "Artist - Song": "/covers/your-file.png",
//    Artist and song must match what ListenBrainz shows (capitalisation doesn't matter).
//
// Songs with no cover anywhere show DEFAULT_COVER.
export const DEFAULT_COVER = "/covers/no-cover.png"

const COVERS: Record<string, string> = {
  // "idreamu - WANT iT GIRL+++": "/covers/want-it-girl.png",
}

const normalize = (s: string) => s.trim().toLowerCase()

const lookup = new Map(
  Object.entries(COVERS).map(([key, path]) => [normalize(key), path]),
)

export function customCover(artist: string, song: string): string | undefined {
  return lookup.get(normalize(`${artist} - ${song}`))
}
