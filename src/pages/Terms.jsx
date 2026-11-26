import Legal from '../components/Legal.jsx'
import { terms } from '../data/legal.js'

// Terms & Conditions page (/terms). The text lives in data/legal.js.
export default function Terms() {
  return <Legal doc={terms} />
}
