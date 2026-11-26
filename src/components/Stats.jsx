import Icon from './Icon.jsx'
import { stats } from '../data/content.js'

// The row of headline numbers (projects, team size, countries, retention).
// Each one shows an icon, the number, then its label.
export default function Stats() {
  return (
    <dl className="stats">
      {stats.map(([number, label, icon]) => (
        <div key={label}>
          <dt>
            <span className="icon-box"><Icon name={icon} /></span>
            {number}
          </dt>
          <dd>{label}</dd>
        </div>
      ))}
    </dl>
  )
}
