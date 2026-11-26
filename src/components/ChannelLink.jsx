// A link to one of our contact channels (email or a social profile).
// Web links open in a new tab; an email link opens the visitor's mail app instead.
export default function ChannelLink({ href, children, ...rest }) {
  const web = href.startsWith('http')
  return (
    <a href={href} target={web ? '_blank' : undefined} rel={web ? 'noopener noreferrer' : undefined} {...rest}>
      {children}
    </a>
  )
}
