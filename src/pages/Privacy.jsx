import Legal from '../components/Legal.jsx'
import { privacy } from '../data/legal.js'

// Privacy Policy page (/privacy). The text lives in data/legal.js.
export default function Privacy() {
  return <Legal doc={privacy} />
}
