/* ════════════════════════════════════════════════════════════
   SITE CONFIG — saari text / links / video yahin se badlo.
   Component files ko haath lagane ki zaroorat nahi.
   ════════════════════════════════════════════════════════════ */

export const SITE = {
  brand: 'ZARRAR',
  url: 'https://zarrar.co', // canonical, sitemap aur share links isi domain se bante hain
  year: new Date().getFullYear(),
  email: 'luna@zarrar.co',
  form: 'https://formspree.io/f/mjyrpdoo', // ← contact form
  cta: { label: 'Talk to an expert', href: '#talk' }, // '#talk' = popup form (ExpertModal)
}

/* Hero — 3 lines jo rotate hoti hain.
   icon: footprint | linkedin | seal | instagram | growth | chat | search | mail */
export const HEADLINE = {
  lead: 'We build your',
  interval: 2900, // ms
  items: [
    { text: 'digital footprint', icon: 'footprint' },
    { text: 'client pipeline', icon: 'linkedin' },
    { text: 'authority', icon: 'seal' },
  ],
}

/* Social links — href khali ('') ho to icon / card website par nahi dikhta.
   Instagram ya X ka link milte hi yahan paste kar do, khud nazar aa jayega. */
export const SOCIALS = [
  { name: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/luna-ray-69b680458/' },
  { name: 'instagram', label: 'Instagram', href: '' },
  { name: 'x', label: 'X', href: '' },
  { name: 'mail', label: 'Email', href: `mailto:${SITE.email}` },
]

/* Nav links */
export const NAV = [
  { label: 'About', href: '/about' },
]

/* Showcase — har project ek pinned section hai: video scroll par phailta hai, click par live site khulti hai.
   Naya client add karna ho to WORK mein ek object aur daal do (video `public/` mein rakho). */
export const SHOWCASE = { title: 'Selected work' }
export const WORK = [
  {
    client: 'Ali Chowdhury',
    title: 'Ali Chowdhury',
    kind: 'Portfolio website',
    url: 'https://alichowdhury.com/',
    video: '/work-ali-chowdhury.mp4',
    poster: '/work-ali-chowdhury.webp',
    blurb: 'A type-led portfolio that walks through a career in power-system reliability.',
    /* scroll par peeche se nikalne wali 2 videos: [0] = left, [1] = right (clickable nahi) */
    more: [
      { video: '/work-side-a.mp4', poster: '/work-side-a.webp' },
      { video: '/work-side-b.mp4', poster: '/work-side-b.webp' },
    ],
  },
]

/* ════════════════════════════════════════════════════════════
   ABOUT page (/about) — founder ka vision.
   ⚠ SAARA TEXT DRAFT HAI, founder ki taraf se "I" mein likha gaya hai.
     Live karne se pehle Luna khud parhe aur apne alfaaz mein theek kare.
   Bari headline FOUNDER.statement se aati hai.
   ════════════════════════════════════════════════════════════ */
export const ABOUT = {
  story: {
    title: 'Why I started ZARRAR',
    lead: 'The best person for the job is not always the one who gets the call.',
    search: 'who can help me with this?',
    note: 'An example, not a real search.',
    chapters: [
      { t: 'What I kept seeing', d: 'Some of the best people in their field are the hardest to find. Search their name and you get an old profile, or nothing at all. Meanwhile, someone with half the experience and a clearer website gets the call.' },
      { t: 'Why it bothered me', d: 'I do not think that is fair. Years of careful work should count for more than who posts the loudest. The skill is already there. What is missing is a way to see it.' },
      { t: 'What I built', d: 'ZARRAR takes what you have actually done and puts it where the right people can see it: a website that tells your story, a LinkedIn profile that says who you help, and emails that start a conversation.' },
    ],
    promise: 'I do not want to make anyone look bigger than they are. I want them to be seen at their real size.',
  },
  connectTitle: 'Talk to me directly',
  visionTitle: 'My vision',
  vision: 'A market where good work decides who gets chosen, not who shouts the loudest.',
  goals: [
    { t: 'Easy to find', d: 'When someone searches your name or your skill, you are there, and what they see is yours.' },
    { t: 'Easy to trust', d: 'Your story and your proof answer their doubts before the first call.' },
    { t: 'Easy to choose', d: 'It is obvious who you help, how you help and how to reach you.' },
  ],
  neverTitle: 'What we will never do',
  never: ['Invent reviews or results', 'Send emails to a bought list', 'Publish words you have not approved', 'Promise a number of clients'],
  closing: 'If your work deserves to be seen, let’s talk.',
}

/* ════════════════════════════════════════════════════════════
   FOUNDER section — pinned scroll story (laal gola + portrait).
   photo  : `public/founder.jpg` (+ optional founder.webp) — ABHI YE TEMPLATE KI PHOTO HAI, apni lagao.
   cutout : background-hata portrait (transparent webp/png), `public/founder-cutout.webp`.
            Ye ho to portrait gole ke saamne khara hota hai aur bara shabd uske peeche se guzarta hai.
            Nahi hai (khali chhodo) to normal photo gol-kone wale card mein dikhti hai.
            Apni photo se banane ke liye: `python scripts/make-cutout.py apni-photo.jpg` (README dekho).
   statement : ek line. `hide` wala lafz pehle kale bar ke neeche chhupa hota hai, scroll par khulta hai.
   giant  : peeche ka bara shabd (khali = role).
   ════════════════════════════════════════════════════════════ */
export const FOUNDER = {
  name: 'Luna Ray',
  role: 'Founder',
  kicker: 'Meet the founder',
  photo: '/founder.jpg',
  photoWebp: '/founder.webp',
  cutout: '/founder-cutout.webp',
  alt: 'Portrait of Luna Ray, founder',
  giant: 'Founder',
  statement: 'Good work should never stay hidden.',
  hide: 'hidden.',
  /* ⚠ DRAFT — apni bio / facts likho */
  bio: 'I help founders and experts become easy to find, easy to trust and easy to choose, with a sharp website, a profile that sells and outreach that starts real conversations.',
  facts: [
    { k: 'Focus', v: 'Websites, LinkedIn, outreach' },
    { k: 'Best for', v: 'Founders and experts' },
  ],
}

/* ════════════════════════════════════════════════════════════
   REVIEWS — "What people say". Har review ek stacked card hai.
   ⚠ Neeche ke saare naam / quotes PLACEHOLDER hain — site live karne se pehle
     apne asli clients ke reviews (unki ijazat se) daalo. Average score bhi inhi se banta hai.

   quote   : chhoti, bold line (1 jumla best)
   text    : optional, quote ke neeche supporting 1–2 jumle (khali chhod sakte ho)
   rating  : 1–5 (optional)
   tone    : card ka rang → 'ink' | 'red' | 'paper' | 'sand'
             (dark / light bari bari lagao, taake stack mein har card alag dikhe)
   project : chhota tag (optional)
   Naya review = ek object aur daal do. 3 se 6 reviews best lagte hain.
   ════════════════════════════════════════════════════════════ */
export const REVIEWS = {
  kicker: 'Reviews',
  title: ['Kind', 'words'],
  sub: 'Short notes from founders and experts we have built for.',
  items: [
    {
      tone: 'ink',
      name: 'Amelia Hart',
      role: 'Founder',
      company: 'Hart & Rowe Advisory',
      project: 'Brand website',
      rating: 5,
      quote: 'The new site is live, and it finally feels like us.',
      text: 'Every template made us look like someone else. This one reads like a conversation with us.',
    },
    {
      tone: 'paper',
      name: 'Daniel Okafor',
      role: 'Independent consultant',
      company: 'Okafor Studio',
      project: 'Portfolio website',
      rating: 5,
      quote: 'It does the introducing for me now.',
      text: 'Opened it on my phone first, then on my laptop. Both feel considered, nothing is rushed or crowded.',
    },
    {
      tone: 'red',
      name: 'Priya Menon',
      role: 'Head of Growth',
      company: 'Northfield',
      project: 'Expert website',
      rating: 5,
      quote: 'They understood our story before we had written a single word.',
    },
    {
      tone: 'sand',
      name: 'Omar Siddiqui',
      role: 'Founder',
      company: 'Studio Noor',
      project: 'Portfolio website',
      rating: 5,
      quote: 'A site that moves the way we talk about our work.',
      text: 'Clear process and calm communication. I would recommend ZARRAR to any founder who wants to be found and trusted.',
    },
    {
      tone: 'ink',
      name: 'Sara Lindqvist',
      role: 'Podcast host',
      company: 'Slow Signal',
      project: 'Show website',
      rating: 5,
      quote: 'Fast, quiet and easy for listeners to navigate.',
      text: 'Everything arrived exactly as promised. Already planning what we build next.',
    },
  ],
}

/* ════════════════════════════════════════════════════════════
   SERVICES — home par 3 rows (white), har row click par apna page: /services/<id>
   id       : URL (/services/linkedin)
   title / tagline / outcome : row + page ka hero
   art      : 'linkedin' | 'portfolio' | 'outreach'  (SVG icon-art — src/components/ServiceArt.jsx)
   intro    : page ke hero ka paragraph
   items    : "What's included" — { t: title, d: ek line }
   steps    : "How it works" — { t, d }
   ⚠ Saara text DRAFT hai — apni asli deliverables se badal lo.
   ════════════════════════════════════════════════════════════ */
export const SERVICES = {
  kicker: 'What we do',
  sub: 'Three focused services. One goal: you get found, trusted and chosen.',
  foot: { text: 'Not sure where to start?', note: 'Tell us your goal and we will point you to the right one.' },
  items: [
    {
      id: 'linkedin',
      title: 'LinkedIn growth',
      tagline: 'A profile and presence that builds authority.',
      ogImage: '/og-linkedin.jpg', // WhatsApp / LinkedIn preview image (1200x630)
      seoTitle: 'LinkedIn growth for founders and experts', // sirf Google / link preview
      seoDescription: 'We rewrite your LinkedIn profile, turn your experience into posts you approve and start conversations with people who can hire you.',
      outcome: 'Authority',
      art: 'linkedin',
      img: '/services/lead-generation.webp', // hover image (3:2, 1080x720)
      intro: 'People look you up before they reply. We make your value obvious on your profile, then keep you in front of the right people with posts and conversations that sound like you.',
      items: [
        { t: 'A profile that makes your case', d: 'Every part answers one question: why you?' },
        { t: 'Your experience, turned into posts', d: 'A month of posts and carousels from your own stories, written the way you talk.' },
        { t: 'Nothing goes out without your yes', d: 'You approve it. We schedule and publish it on time.' },
        { t: 'From stranger to conversation', d: 'Useful comments and careful connection requests, aimed at people who can actually hire you.' },
      ],
      steps: [
        { t: 'Discover', d: 'One short call. We learn what you sell, who buys it and how you speak.' },
        { t: 'Build', d: 'We rewrite your profile and write month one. You approve every post.' },
        { t: 'Grow', d: 'We publish, engage and report what is working, then do more of it.' },
      ],
    },
    {
      id: 'portfolio',
      title: 'Personal website',
      ogImage: '/og-personal.jpg', // WhatsApp / LinkedIn preview image (1200x630)
      seoTitle: 'Personal websites for founders, CEOs and authors', // link share karne par ye dikhta hai
      seoDescription: 'Your story, your work and your proof in one place. See the sites we built and how a website builds trust.',
      tagline: 'A website that introduces you before you do.',
      outcome: 'Digital footprint',
      art: 'portfolio',
      img: '/services/web-development.webp', // hover image (3:2, 1080x720)
      intro: 'Your website should do the introducing for you. We design a story-led personal site that shows your work and your proof, and gives every visitor one clear next step.',
      items: [
        { t: 'Story-led design and copy', d: 'A layout and words built around your career, not a template.' },
        { t: 'Fast, mobile-first build', d: 'Smooth, light and sharp on every screen, with motion that helps instead of distracts.' },
        { t: 'Proof and case studies', d: 'Results, testimonials and projects placed where they persuade.' },
        { t: 'Booking and contact built in', d: 'A calendar link and contact form so interest turns into a conversation.' },
      ],
      steps: [
        { t: 'Discover', d: 'We learn your story, your offer and the people you want to reach.' },
        { t: 'Design', d: 'Copy and design in review rounds, so you see it take shape early.' },
        { t: 'Launch', d: 'A fast site on your own domain, with hosting and a clean handover.' },
      ],
    },
    {
      id: 'outreach',
      title: 'Cold outreach',
      tagline: 'Targeted outreach that starts real conversations.',
      ogImage: '/og-outreach.jpg', // WhatsApp / LinkedIn preview image (1200x630)
      seoTitle: 'Cold email outreach for coaches and consultants', // sirf Google / link preview
      seoDescription: 'We research the people who can hire you, verify their emails and write short cold emails you approve, then handle replies until they become calls.',
      outcome: 'Client pipeline',
      art: 'outreach',
      img: '/services/cold-email.webp', // hover image (3:2, 1080x720)
      intro: 'Good outreach is research first and writing second. We find the people who need what you offer and reach them with short, relevant emails, then handle replies until they turn into calls.',
      items: [
        { t: 'Ideal-client research and lists', d: 'Verified contacts that match your offer, not a bought list.' },
        { t: 'Cold email copy and sequences', d: 'Short, relevant emails and follow-ups that you approve before anything is sent.' },
        { t: 'Inbox setup and deliverability', d: 'Warm-up and sending set-up so your emails reach the inbox, not spam.' },
        { t: 'Follow-ups and reply handling', d: 'We manage replies and pass the warm ones to you, ready to book.' },
      ],
      steps: [
        { t: 'Target', d: 'We define your ideal client and build a verified list.' },
        { t: 'Write', d: 'Short sequences written in your voice and approved by you.' },
        { t: 'Send', d: 'We send, follow up and hand you the warm replies.' },
      ],
    },
  ],
}

/* ════════════════════════════════════════════════════════════
   GROWTH — bare ZARRAR ke PEECHE chalne wala graph (src/components/Wordmark.jsx).
   ⚠ Ye ILLUSTRATIVE numbers hain (sirf design ke liye). Asli results ho to `values` badlo.
   values : har mahine ki value (graph pehli value se "×" multiple banata hai)
   unit   : badge ke number ke saath lagne wala nishan
   ════════════════════════════════════════════════════════════ */
export const GROWTH = {
  unit: '×',
  values: [10, 15, 14, 24, 33, 31, 47, 58, 56, 75, 86, 100],
}
