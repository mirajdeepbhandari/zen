import { logo } from '../data/content.js'

export default function Logo() {
  return (
    <a href="/" className="logo">
      <img src={logo} alt="Forth Zen Technology" width="879" height="193" />
    </a>
  )
}
