import { useState } from 'react'

// A picture slot: shows the image at `src` (a file in public/media/).
// If the file is missing, the slot shows nothing instead of a broken-image icon,
// and the layout around it closes up.
export default function Media({ src, alt = '', className }) {
  const [ok, setOk] = useState(true)
  if (!ok) return null
  return <img className={className} src={src} alt={alt} decoding="async" onError={() => setOk(false)} />
}
