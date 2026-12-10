import { org } from './organization'

const isOnline = (location: string) => /^online$|zoom|meet\.|discord|youtube|kick/i.test(location.trim())
const isHQ = (location: string) => /happy hacking space hq|^hq$/i.test(location.trim())

/**
 * A maps search for where an event happens, or null when it is online. The map
 * app resolves the address; we do not have exact coordinates to pin.
 */
export function directionsUrl(location: string | null | undefined): string | null {
  if (!location || isOnline(location)) return null
  const query = isHQ(location) ? org.address.lines.join(', ') : /diyarbak/i.test(location) ? location : `${location}, Diyarbakır`
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}

/** An event's place as a reader in this language names the city: Amed in English and Kurdish. */
export const placeName = (location: string, city: string) => location.replace(/Diyarbak[ıi]r/gi, city)
