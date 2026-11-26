// All site copy and figures live here. They are placeholders: replace with real ones.

// The company logo files, in public/media/. `logo` is the full logo with the name (header, footer,
// admin screens). `logoMark` is the symbol alone (round hub of the Services page animation, browser tab icon).
export const logo = '/media/logo.png'
export const logoMark = '/media/logo-mark.png'

export const nav = [
  ['Services', '/services'],
  ['About', '/about'],
  ['Careers', '/careers'],
]

// Ways to reach us: shown as cards on the Contact us page and as round icons in the footer.
// The three social links are PLACEHOLDERS (guessed addresses): replace them with your real profile links.
export const contact = {
  email: 'info@forthzen.com',
  // [icon name in components/Icon.jsx, label, text shown on the card, link]
  channels: [
    ['mail', 'Email', 'info@forthzen.com', 'mailto:info@forthzen.com'],
    ['linkedin', 'LinkedIn', 'FORTHZEN', 'https://www.linkedin.com/company/forthzen'],
    ['facebook', 'Facebook', 'FORTHZEN', 'https://www.facebook.com/forthzen'],
    ['instagram', 'Instagram', '@forthzen', 'https://www.instagram.com/forthzen'],
  ],
  // Short reassurances listed under the cards
  promises: ['Reply within one working day', 'A call with an engineer, not a salesperson', 'No obligation'],
}

// "What you get" strip under the home page hero
export const trust = [
  'The latest AI stack',
  'AI agents integrated into all your software',
  'Timely maintenance',
  'Support after launch',
]

// "Trusted by leading organizations" panel on the home page (components/Clients.jsx).
export const clientsIntro = {
  title: 'Trusted by leading organizations',
  text: 'Building smarter businesses across finance, technology, government, and global development.',
  // [icon name from components/Icon.jsx, label]
  badges: [
    ['shield', 'SOC 2 ready'],
    ['cloud', 'Private deployment'],
    ['users', 'Global support'],
  ],
}

// Clients in the sliding row: [name, logo file]. Logo files live in public/media/clients/.
// Use logos with a transparent background (SVG or PNG): they are drawn in white on the dark panel.
// The name is only used as the image description, and is shown if a logo file is missing.
//
// TEMPORARY: the brands below are sample logos for layout only. They are NOT clients.
// Before the site goes live, delete them and use the real client list underneath.
export const clients = [
  ['Nike', '/media/clients/nike.svg'],
  ['Jordan', '/media/clients/jordan.svg'],
  ['Adidas', '/media/clients/adidas.svg'],
  ['Puma', '/media/clients/puma.svg'],
  ['New Balance', '/media/clients/newbalance.svg'],
  ['Under Armour', '/media/clients/underarmour.svg'],
  ['Reebok', '/media/clients/reebok.svg'],
  ['Fila', '/media/clients/fila.svg'],
]

// The real clients. Add each logo file to public/media/clients/ under the name shown,
// then replace the sample list above with these rows.
//   ['Laxmi Sunrise Bank', '/media/clients/laxmi-sunrise-bank.png'],
//   ['CG Digital', '/media/clients/cg-digital.png'],
//   ['IME Life Insurance', '/media/clients/ime-life-insurance.png'],
//   ['Kathmandu Metropolitan City', '/media/clients/kathmandu-metropolitan-city.png'],
//   ['Laxmi Hyundai', '/media/clients/laxmi-hyundai.png'],
//   ['WVI', '/media/clients/wvi.png'],
//   ['The Asia Foundation', '/media/clients/the-asia-foundation.png'],

// "What we solve" cards on the home page: [icon, problem, what it looks like day to day, how we fix it].
export const problems = [
  [
    'ai',
    'Too much manual work',
    'Your team spends hours on repetitive tasks that software could do for them.',
    'We handle the automation, with AI built around the way you work.',
  ],
  [
    'layers',
    'Technology that slows you down',
    'Slow, outdated or disconnected systems make everyday work harder than it should be.',
    'We handle your software, building, updating and connecting every system.',
  ],
  [
    'users',
    'No in-house IT team',
    'There is nobody to plan, build or look after the technology your business depends on.',
    'We handle your IT, from advice and planning to daily support.',
  ],
  [
    'clock',
    'Projects that never finish',
    'Deadlines slip, costs grow, and the finished product never quite arrives.',
    'We handle the whole project, from the first idea to launch and beyond.',
  ],
]

// [icon, title, summary, bullet points]
export const services = [
  ['ai', 'AI & Automation', 'We handle all of your AI work, from agents and chatbots to AI digital marketing, document OCR and process automation.', ['AI agents and assistants', 'Chatbots for chat and voice', 'AI digital marketing', 'Document and invoice OCR', 'Process automation']],
  ['code', 'Software Development', 'We handle all of your software needs, from web platforms and internal tools to APIs and integrations.', ['Web applications and portals', 'APIs and system integrations', 'Legacy modernisation', 'QA and test automation']],
  ['mobile', 'Mobile Apps', 'We handle all of your mobile apps, from design and development to release and maintenance on iOS and Android.', ['React Native and Flutter', 'Native iOS and Android', 'Offline-first design', 'App store release management']],
  ['cloud', 'Cloud & Data Engineering', 'We handle all of your cloud and data needs, from setup and migration to data pipelines, reports and dashboards.', ['Cloud setup and migration', 'Hosting, deployment and CI/CD', 'Data pipelines and warehouses', 'Reports and dashboards']],
  ['shield', 'Managed IT & Security', 'We handle all of your IT operations, from support and monitoring to security and maintenance.', ['24/7 monitoring and support', 'Security audits', 'Backup and recovery', 'Compliance readiness']],
  ['users', 'IT & Financial Consulting', 'We handle all of your technology and finance planning, from strategy and system reviews to accounting and financial advice.', ['Technology strategy and roadmaps', 'System and architecture reviews', 'Tool and vendor selection', 'Accounting and financial advice']],
]

// Services page, "We start with your problem" section (components/ProblemToService.jsx).
// The three steps: [title, text, icon name from components/Icon.jsx]
export const approach = [
  [
    'Listen',
    'We sit with your team and learn how the business really runs: your people, processes, systems and numbers.',
    'users',
  ],
  [
    'Define',
    'We look past the symptom to the real problem, and agree with you what solving it is worth.',
    'search',
  ],
  [
    'Shape',
    'We turn it into a service: the right mix of AI, software, cloud and support, with a fixed scope and price.',
    'layers',
  ],
]

// Problems in a client's own words, each with the service that answers it.
// [what the client says, service title (must match one in `services`), what we deliver]
export const problemMap = [
  [
    'My team spends hours on bills, forms and repeat replies.',
    'AI & Automation',
    'AI agents, OCR and chatbots take over the routine work, and your people focus on decisions.',
  ],
  [
    'Our systems do not talk to each other.',
    'Software Development',
    'One connected platform, with integrations that keep every system up to date.',
  ],
  [
    'Our customers keep asking for an app.',
    'Mobile Apps',
    'iOS and Android apps, designed, released and looked after by one team.',
  ],
  [
    'Our reports arrive late and I do not trust the numbers.',
    'Cloud & Data Engineering',
    'One clean source of data and live dashboards, running on dependable cloud systems.',
  ],
  [
    'We have no IT team to look after our systems.',
    'Managed IT & Security',
    'Support, monitoring and security handled for you, with fast responses and clear reports.',
  ],
  [
    'I am not sure which technology is right for us.',
    'IT & Financial Consulting',
    'A clear plan covering technology and finance, before you spend anything on building.',
  ],
]

// Services page hero animation: the services in the order they light up, top to bottom.
// Each name must match a title in `services` above (that is where its icon comes from).
export const pipeline = [
  'IT & Financial Consulting',
  'Software Development',
  'Mobile Apps',
  'AI & Automation',
  'Cloud & Data Engineering',
  'Managed IT & Security',
]

// Forth Ledger: shown as the wide card at the end of "What we do" on the home page. The card opens its website.
export const forthLedger = {
  intro: 'We also provide', // shown before the name on the card
  name: 'Forth Ledger',
  title: 'Accounting & Finance Consulting',
  text: 'Bookkeeping, financial reporting, payroll and CFO-level advice, led by financial professionals.',
  linkText: 'Visit forthledger.com',
  url: 'https://www.forthledger.com/',
}

export const why = [
  ['users', 'A seamless extension of your team', 'Our engineers join your stand-ups, your tools and your way of working.'],
  ['check', 'Reviewed before it reaches you', 'Every release passes code review, automated tests and a security check.'],
  ['shield', 'Security you can trust', 'Access controls, encrypted data and clear ownership of everything we build.'],
  ['layers', 'Full-spectrum support', 'Strategy, design, engineering and operations from a single partner.'],
]

// "How we work" stages on the About page (components/Process.jsx).
// [name, headline, paragraph, highlighted takeaway, icon name from components/Icon.jsx]
export const steps = [
  [
    'Discover',
    'We start by understanding your business.',
    'Before anything is built, we sit with your team to learn how work really gets done: your systems, your goals and where time is lost.',
    'You get a clear picture of what to fix first, and what success looks like in numbers.',
    'search',
  ],
  [
    'Design',
    'A plan you can read before any code is written.',
    'We turn what we learned into a scope, an architecture, a timeline and a price, covering software, cloud, data and AI together.',
    'Scope and price are agreed up front, so there are no surprises later.',
    'layers',
  ],
  [
    'Build',
    'Working software every two weeks.',
    'Our engineers build your web and mobile apps, AI agents, chatbots and integrations in short cycles, and you review real progress at the end of each one.',
    'You steer the work while it takes shape, not after it is finished.',
    'code',
  ],
  [
    'UAT',
    'Test it with your own team first.',
    'Once the product is ready, your people try it in real situations. This is user acceptance testing (UAT). We fix everything they find, until they are happy with it.',
    'Nothing goes live until you have tested it and said yes.',
    'check',
  ],
  [
    'Agreement',
    'Both sides sign off, together.',
    'When the product has passed testing, both parties sign the agreement: what was delivered, the final price, and the support and maintenance terms that follow.',
    'Everything is written down and agreed before launch, so everyone knows where they stand.',
    'ledger',
  ],
  [
    'Go live',
    'Launch with confidence.',
    'We release the system, watch it closely on day one, train your team, and connect it to the software you already run.',
    'Take it over yourselves, or have us stay on and run it for you.',
    'rocket',
  ],
  [
    'Maintenance',
    'Timely maintenance, so it keeps working.',
    'After launch we stay on: monitoring, fixes, security updates and upgrades on an agreed schedule, with response times in writing. As your business grows, we add features and automation.',
    'One partner, from the first idea to everyday operations.',
    'clock',
  ],
]

// Headline numbers: [number, label, icon name from components/Icon.jsx]
export const stats = [
  ['140+', 'Projects delivered', 'rocket'],
  ['60', 'Engineers and designers', 'users'],
  ['24/7', 'Monitoring and support', 'clock'],
  ['96%', 'Client retention', 'heart'],
]

// "Testimonials" slider on the home page: [quote, name, role and organisation, photo in public/media/people/].
// PLACEHOLDERS: the people, quotes and photos (stock portraits) are samples.
// Replace them with real, approved client testimonials before the site goes live.
export const testimonials = [
  [
    'Invoice matching used to take our team two full days every month. The agent now does it overnight, and we only look at the exceptions.',
    'Anita Sharma',
    'Head of Finance Operations, commercial bank',
    '/media/people/person-1.jpg',
  ],
  [
    'They joined our stand-ups from the first week and shipped the first release within a month. It felt like working with our own team.',
    'Daniel Reed',
    'Chief Technology Officer, technology company',
    '/media/people/person-2.jpg',
  ],
  [
    'The new service portal replaced three old systems. Our staff needed almost no training, and citizens now finish in minutes what used to take a visit.',
    'Sara Mendes',
    'Programme Director, public sector',
    '/media/people/person-3.jpg',
  ],
  [
    'Their chatbot answers most customer questions before they reach our agents, in two languages, at any hour. Call volume dropped in the first quarter.',
    'James Carter',
    'Customer Operations Manager, insurance company',
    '/media/people/person-4.jpg',
  ],
]

// "Frequently Asked Questions" accordion: [question, answer, icon name from components/Icon.jsx].
// Each answer is written to run about five to six lines on a desktop screen.
export const faqs = [
  [
    'How do we get started?',
    'Start by booking a free consultation on the Contact us page. You will speak directly with an engineer, who will ask about your current systems, your goals and where your team loses the most time. Within a few days we send a written proposal covering scope, team, timeline and a fixed price. Once you approve it, discovery begins straight away, and most projects are under way within two weeks of the first call.',
    'spark',
  ],
  [
    'What does FORTHZEN build?',
    'We design, build and run the software your business needs, with or without AI. That means web applications, mobile apps, dashboards, integrations and cloud systems, built around how your team actually works. Where AI helps, we add it: agents that complete tasks across your systems, OCR that turns bills and documents into structured data, voice and chat bots for customer service, and social media agents that write and publish posts. You get one working product, built, launched and looked after by one team.',
    'code',
  ],
  [
    'Can AI agents work with the software we already have?',
    'Yes. Agents are connected to the systems you already use, such as your ERP, CRM, core banking, accounting, email and messaging tools, through their APIs. Nothing has to be replaced to get started. We begin with one process, for example invoice matching or customer replies, prove that it works with your real data, and then extend the agent to more systems. Your team keeps working in the tools they know while the agent handles the repetitive steps.',
    'layers',
  ],
  [
    'Is our data secure?',
    'Your data stays in your environment. We offer private deployment in your own cloud or on your own servers, so information never has to leave your control. Data is encrypted in transit and at rest, access is limited to the people who need it, and every action an agent takes is logged for review. We never use your data to train public models, and our delivery process is built to be SOC 2 ready.',
    'shield',
  ],
  [
    'Do you maintain the system after launch?',
    'Yes. After launch we stay on to keep the system healthy under a monthly maintenance plan. That covers monitoring, bug fixes, security patches and updates on an agreed schedule, with response times set out in writing. AI tools change quickly, so the plan also includes moving to newer models and features when they bring a clear benefit. Each month you receive a short report showing what was done and what is planned next.',
    'clock',
  ],
]

// Content of the animated hero scenes (components/Stage.jsx). All sample data.
export const demo = {
  // Window heading of each scene, in the order the scenes play
  titles: [
    'Bill OCR · reading invoice.pdf',
    'Chatbot · voice call',
    'AI agent · social media',
    'Web app · online store and dashboard',
    'Mobile app · restaurant ordering',
  ],

  // 1. OCR
  bill: {
    vendor: 'Acme Supplies Ltd',
    address: '14 Harbour Road, Leeds',
    no: 'INV-4821',
    date: '12 Nov 2026',
    billTo: 'Northwind Traders',
    items: [
      ['Printer paper A4', '20', '180.00'],
      ['Toner cartridge', '4', '312.00'],
      ['Delivery', '1', '28.00'],
    ],
    subtotal: '520.00',
    tax: '104.00',
    total: '$624.00',
  },
  // [field, value read from the bill, confidence]
  fields: [
    ['Vendor', 'Acme Supplies Ltd', '99%'],
    ['Invoice no.', 'INV-4821', '99%'],
    ['Date', '12 Nov 2026', '98%'],
    ['Bill to', 'Northwind Traders', '97%'],
    ['Subtotal', '$520.00', '99%'],
    ['Tax', '$104.00', '99%'],
    ['Total', '$624.00', '99%'],
  ],

  // 2. Chatbot
  // Voice call transcript, [who, line]: who is 'user' or 'ai'
  call: [
    ['user', 'I would like to book a demo.'],
    ['ai', 'Of course. Is Thursday at 10 suitable?'],
    ['user', 'Yes, Thursday works.'],
    ['ai', 'Booked. I have sent you an invite.'],
  ],

  // 3. Social posts written by the agent. `headline` is the text on the post graphic (omit for a text-only post).
  agentNote: "AI agent researches the latest updates and posts them automatically",
  // The one post the agent writes. `headline` is the text on the post graphic.
  post: {
    text: "This week in AI: three updates that matter for your business, and what to do about each one.",
    headline: "This week in AI: 3 updates that matter",
    image: '/media/post.jpg', // picture behind the headline, in public/media/
    tags: "#AI #Automation #News",
  },
  // Networks the same post is uploaded to, in order: [name, short badge text]
  networks: [
    ['LinkedIn', 'in'],
    ['X', 'X'],
    ['Instagram', 'IG'],
    ['Facebook', 'f'],
  ],

  // 4. Web app
  // The online store on the left, its admin dashboard on the right.
  url: 'shop.forthzen.com',
  // [product, price, photo in public/media/]
  products: [
    ['Running shoes', '$89.00', '/media/product-shoes.jpg'],
    ['Backpack', '$54.00', '/media/product-backpack.jpg'],
    ['Headphones', '$129.00', '/media/product-headphones.jpg'],
    ['Water bottle', '$19.00', '/media/product-bottle.jpg'],
  ],
  cart: '3 items · $162.00',
  shopNav: ['Orders', 'Billing', 'Reports'],
  kpis: [
    ['Sales today', '$8,420'],
    ['Billing due', '$12,480'],
  ],
  // [order, products ordered (names from `products` above), status, total]
  orders: [
    ['#2291', ['Running shoes', 'Backpack'], 'Shipped', '$143.00'],
    ['#2292', ['Headphones'], 'Processing', '$129.00'],
    ['#2293', ['Water bottle', 'Backpack'], 'Delivered', '$73.00'],
  ],
  bars: [40, 65, 50, 80, 60, 95, 75], // weekly revenue chart, bar heights in percent

  // 5. Mobile app: restaurant ordering, customer phone and kitchen tablet
  restaurant: {
    name: 'Bella Cucina',
    // [dish, price, photo in public/media/]
    menu: [
      ['Margherita pizza', '$12.50', '/media/dish-pizza.jpg'],
      ['Burger', '$10.00', '/media/dish-burger.jpg'],
      ['Caesar salad', '$8.00', '/media/dish-salad.jpg'],
    ],
    cart: '2 items · $22.50',
    // [table or delivery, dishes ordered (names from `menu` above), status]
    kitchen: [
      ['Table 4', ['Margherita pizza', 'Caesar salad'], 'Preparing'],
      ['Table 7', ['Burger', 'Caesar salad'], 'Ready'],
      ['Delivery #318', ['Margherita pizza', 'Burger'], 'On the way'],
    ],
    toast: 'Order #318 sent to kitchen',
  },
}

// Careers page text (the jobs themselves come from the admin dashboard).
export const careers = {
  eyebrow: 'Careers',
  title: 'Build the next system with us.',
  lede: 'We are a team doing serious AI, software and IT work. See what is open and apply in a minute.',
  empty: {
    title: 'No open positions right now',
    text: 'Send us your details and we will contact you when one opens.',
    button: 'Send your details',
  },
  search: 'Search by title, location or type',
  noMatch: {
    title: 'No position matches your search',
    text: 'Try a different word, or send us your details below.',
  },
  // The form at the bottom of the page, for people who want to work with us but see no fitting job.
  general: {
    title: 'Do not see the right role?',
    text: 'Tell us who you are and send your CV. We read every application and get in touch when a role fits.',
    role: 'a future role', // shown as "Apply for a future role"
  },
}
