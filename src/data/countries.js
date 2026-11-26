import { dialCodes } from './dialCodes.js'

// Country calling codes for phone fields, with country names from the browser, sorted by name.
// The flag is the country's flag emoji, built from its two-letter code (NP -> the Nepal flag).
export const flag = (region) => String.fromCodePoint(...[...region].map((letter) => 0x1f1a5 + letter.charCodeAt(0)))
const countryName = new Intl.DisplayNames(['en'], { type: 'region' })
export const countries = dialCodes
  .map(([region, code]) => [region, `+${code}`, countryName.of(region)])
  .sort((a, b) => a[2].localeCompare(b[2]))
