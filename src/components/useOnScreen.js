import { useEffect, useState } from 'react'

// Tells a component whether its element is currently on screen.
// Used to stop animations that nobody can see, so they cost nothing while scrolled away.
//
//   const box = useRef(null)
//   const onScreen = useOnScreen(box)
//   ...
//   <div ref={box} className={onScreen ? 'stage' : 'stage asleep'}>
//
// The class "asleep" pauses every CSS animation inside the element (see index.css).
export default function useOnScreen(ref) {
  const [onScreen, setOnScreen] = useState(true)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting))
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref])

  return onScreen
}
