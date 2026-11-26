import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import useOnScreen from './useOnScreen.js'
import { demo } from '../data/content.js'

// Hero animation: five product scenes that rotate inside one window tilted in CSS 3D.
// Each scene remounts when it becomes active, so its entry animations replay.
// `at(i)` staggers an element: it appears i steps after the scene opens.
// All text and numbers come from `demo` in data/content.js.

const SCENE_MS = 7000
const at = (i) => ({ '--i': i })
// Badge colour by status: amber while in progress, green when done.
const badge = (status) => (/^(Pending|Processing|Preparing|On the way)/.test(status) ? 'badge' : 'badge ok')

function Ocr() {
  const { bill, fields } = demo
  return (
    <div className="duo">
      <div className="bill">
        <span className="scan" />
        <strong>{bill.vendor}</strong>
        <small>{bill.address}</small>
        <p className="bill-meta"><span>Invoice {bill.no}</span><span>{bill.date}</span></p>
        <small>Bill to: {bill.billTo}</small>
        <table>
          <thead>
            <tr><th>Item</th><th>Qty</th><th>Amount</th></tr>
          </thead>
          <tbody>
            {bill.items.map(([item, qty, amount]) => (
              <tr key={item}><td>{item}</td><td>{qty}</td><td>{amount}</td></tr>
            ))}
          </tbody>
          <tfoot>
            <tr><td colSpan="2">Subtotal</td><td>{bill.subtotal}</td></tr>
            <tr><td colSpan="2">Tax 20%</td><td>{bill.tax}</td></tr>
            <tr className="total"><td colSpan="2">Total</td><td>{bill.total}</td></tr>
          </tfoot>
        </table>
      </div>
      <div className="extract lift in" style={at(2)}>
        <p className="x-head">Extracted data <em className="badge ok">{fields.length} fields</em></p>
        <table className="t">
          <thead>
            <tr><th>Field</th><th>Value</th><th className="r">Conf.</th></tr>
          </thead>
          <tbody>
            {fields.map(([label, value, confidence], i) => (
              <tr key={label} className="in" style={at(i + 3)}>
                <td>{label}</td>
                <td className="strong">{value}</td>
                <td className="r good">{confidence}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Chatbot() {
  return (
    <div className="solo">
      <div className="call lift">
        <span className="avatar ring"><Icon name="phone" /></span>
        <strong>AI voice agent</strong>
        <small>On call · 00:42</small>
        <div className="wave">
          {Array.from({ length: 14 }, (_, i) => <i key={i} style={at(i)} />)}
        </div>
        {demo.call.map(([who, line], i) => (
          <p key={line} className={`transcript in ${who}`} style={at(i * 2.5 + 1)}>
            <b>{who === 'ai' ? 'AI' : 'User'}</b>{line}
          </p>
        ))}
      </div>
    </div>
  )
}

// The agent generates one post (left), then a pipeline carries that same post to every network (right).
// Streams text one word at a time, like an AI reply being written.
// "from" is the position of its first word in the whole stream.
function Stream({ text, from }) {
  return text.split(' ').map((word, n) => (
    <span key={n} className="w" style={{ '--w': from + n }}>{word} </span>
  ))
}

const count = (text) => text.split(' ').length

function Social() {
  const { post, networks, agentNote } = demo
  // Stream positions: caption first, then the graphic and its headline, then the hashtags.
  const image = count(post.text) + 1
  const headline = image + 1
  const tags = headline + count(post.headline) + 1
  const done = tags + count(post.tags) + 2
  // The pipeline starts once the stream has finished (one stream word = 0.125 of an at() step).
  const p = done * 0.125 + 2
  return (
    <div className="social">
      <p className="agent-note in" style={at(0)}><Icon name="spark" />{agentNote}</p>
      <div className="feed">
        {/* Step 1: the post is generated piece by piece */}
        <article className="sp in" style={at(1)}>
          <header>
            <span className="net net-ai"><Icon name="spark" /></span>
            <span><strong>AI agent</strong><small>Writing a post for FORTHZEN</small></span>
            <span className="status" style={{ '--w': done }}>
              <em className="badge gen">Generating<i /><i /><i /></em>
              <em className="badge ok s">Generated</em>
            </span>
          </header>
          <p><Stream text={post.text} from={0} /></p>
          <div className="post-img s" style={{ '--w': image, '--img': `url(${post.image})` }}>
            <span><Stream text={post.headline} from={headline} /></span>
          </div>
          <footer><Stream text={post.tags} from={tags} /></footer>
        </article>

        {/* Step 2: pipeline. One wire from the post into the agent hub, then one wire out to each network.
            The drawing is 70 x 250; each wire ends level with its network row. */}
        <div className="pipe">
          <svg className="in" style={at(p)} viewBox="0 0 70 250" preserveAspectRatio="none">
            <path className="wire" d="M0,125 H18" />
            <path className="flow" d="M0,125 H18" pathLength="1" style={at(p)} />
            {networks.map(([name], i) => {
              const y = ((i + 0.5) * 250) / networks.length
              const d = `M18,125 C48,125 40,${y} 70,${y}`
              return (
                <g key={name}>
                  <path className="wire" d={d} />
                  <path className="flow" d={d} pathLength="1" style={at(p + 1.5 + i)} />
                </g>
              )
            })}
          </svg>
          <span className="hub in" style={at(p + 0.5)}><Icon name="ai" /></span>
        </div>

        {/* Step 3: each network confirms the post, one after another */}
        <ul className="nets in" style={at(p + 1)}>
          {networks.map(([name, glyph], i) => (
            <li key={name}>
              <span className={`net net-${name.toLowerCase()}`}>{glyph}</span>
              {name}
              <em className="badge ok in" style={at(p + 2.5 + i)}>Posted</em>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

// One order: photos of what was ordered, then the order name with the item names underneath.
// `catalog` is the list the names come from, as [name, price, photo] rows.
function Order({ title, names, catalog }) {
  const photo = (name) => catalog.find(([n]) => n === name)?.[2]
  return (
    <span className="order">
      <span className="thumbs">
        {names.map((name) => <img key={name} src={photo(name)} alt="" />)}
      </span>
      <span><b>{title}</b><small>{names.join(', ')}</small></span>
    </span>
  )
}

function WebApp() {
  return (
    <div className="browser">
      <p className="url"><i /><i /><i /><span>{demo.url}</span></p>
      <div className="shop">
        <div>
          <p className="chart-label">Store</p>
          <ul className="products">
            {demo.products.map(([name, price, image], i) => (
              <li key={name} className="in" style={at(i)}><img src={image} alt="" />{name}<small>{price}</small></li>
            ))}
          </ul>
          <p className="cart in" style={at(5)}>{demo.cart}<span>Checkout</span></p>
        </div>
        <div>
          <ul className="subnav">
            {demo.shopNav.map((s, i) => <li key={s} className={i ? '' : 'on'}>{s}</li>)}
          </ul>
          <ul className="kpis">
            {demo.kpis.map(([label, value], i) => (
              <li key={label} className="in" style={at(i + 6)}><small>{label}</small>{value}</li>
            ))}
          </ul>
          <table className="t">
            <thead>
              <tr><th>Order</th><th>Status</th><th className="r">Total</th></tr>
            </thead>
            <tbody>
              {demo.orders.map(([order, names, status, total], i) => (
                <tr key={order} className="in" style={at(i + 8)}>
                  <td><Order title={order} names={names} catalog={demo.products} /></td>
                  <td><em className={badge(status)}>{status}</em></td>
                  <td className="r">{total}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="chart-label">Reports · weekly revenue</p>
          <div className="bars">
            {demo.bars.map((h, i) => <i key={i} style={{ '--h': `${h}%`, '--i': i + 26 }} />)}
          </div>
        </div>
      </div>
    </div>
  )
}

function MobileApp() {
  const { name, menu, cart, kitchen, toast } = demo.restaurant
  return (
    <div className="phones">
      <div className="phone">
        <p className="phone-bar">Customer app<span>9:41</span></p>
        <strong>{name}<small>Menu · delivery in 25 min</small></strong>
        {menu.map(([dish, price, image], i) => (
          <p key={dish} className="row in" style={at(i + 1)}>
            <img src={image} alt="" /><span>{dish}<small>{price}</small></span><span className="add">+</span>
          </p>
        ))}
        <p className="cart in" style={at(4)}>{cart}<span>Order</span></p>
        <p className="tabbar"><i /><i /><i /><i /></p>
      </div>
      <div className="tablet lift">
        <p className="phone-bar">Kitchen tablet<span>9:41</span></p>
        <strong>Kitchen orders<small>{kitchen.length} active</small></strong>
        <table className="t">
          <thead>
            <tr><th>Order</th><th className="r">Status</th></tr>
          </thead>
          <tbody>
            {kitchen.map(([where, names, status], i) => (
              <tr key={where} className="in" style={at(i * 1.5 + 6)}>
                <td><Order title={where} names={names} catalog={menu} /></td>
                <td className="r"><em className={badge(status)}>{status}</em></td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="chart-label">Average prep time · 12 min</p>
      </div>
      <p className="toast push lift in" style={at(5)}><Icon name="check" />{toast}</p>
    </div>
  )
}

// Same order as demo.titles in data/content.js.
const scenes = [Ocr, Chatbot, Social, WebApp, MobileApp]

export default function Stage() {
  const box = useRef(null)
  const onScreen = useOnScreen(box) // false while the hero is scrolled out of view
  const [active, setActive] = useState(0)
  const Scene = scenes[active]

  // Move on to the next scene after a while. Nothing happens while the stage is off screen:
  // the scenes stop changing and (through the "asleep" class) their animations pause.
  useEffect(() => {
    if (!onScreen) return
    const t = setTimeout(() => setActive((active + 1) % scenes.length), SCENE_MS)
    return () => clearTimeout(t)
  }, [active, onScreen])

  // Slow connections: once the page itself has loaded, fetch the pictures used by the later
  // scenes in the background. Each scene is then complete the moment it appears.
  useEffect(() => {
    const pictures = [demo.post.image, ...demo.products.map((p) => p[2]), ...demo.restaurant.menu.map((d) => d[2])]
    const preload = () => pictures.forEach((src) => { new Image().src = src })
    if (document.readyState === 'complete') return preload()
    window.addEventListener('load', preload, { once: true })
    return () => window.removeEventListener('load', preload)
  }, [])

  const tilt = (e) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 16}deg`)
    el.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 12}deg`)
  }
  const reset = (e) => {
    e.currentTarget.style.removeProperty('--ry')
    e.currentTarget.style.removeProperty('--rx')
  }

  return (
    <div className={onScreen ? 'stage' : 'stage asleep'} ref={box} aria-hidden="true" onPointerMove={tilt} onPointerLeave={reset}>
      <div className="scene">
        <div className="window" key={active}>
          <p className="p-head"><b />{demo.titles[active]}</p>
          <Scene />
        </div>
      </div>
    </div>
  )
}
