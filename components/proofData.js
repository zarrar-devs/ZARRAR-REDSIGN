/* "Proof it works" ka saara text yahan. Facts public sources se hain — badlo to pehle official website par check karo. */

/* har website ke 4 hisse */
export const PARTS = ['Who', 'Journey', 'Work', 'Next step']

/* work: [label, art] — art: 'lines' | 'books' | 'wave' | 'grid' | 'book' */
export const PEOPLE = [
  {
    id: 'branson', name: 'Richard Branson', short: 'Branson', initials: 'RB', role: 'Founder, Virgin Group', domain: 'virgin.com',
    url: 'https://www.virgin.com/branson-family/richard-branson',
    lesson: 'The company is huge. He still has his own story page.',
    note: 'His pages live on Virgin.com.',
    line: 'Entrepreneur. Founder of the Virgin Group.',
    finds: [
      ['Who he is, at once', 'No guessing. The visitor knows they are in the right place.'],
      ['His story, start to today', 'People trust a person when they can see the road behind them.'],
      ['His blog, in his words', 'Visitors hear how he thinks, not only what others write.'],
      ['Where to follow him', 'Interest does not end on the page. It has somewhere to go.'],
    ],
    journey: [['Teens', 'Starts Student magazine'], ['1970', 'Starts Virgin, selling records by mail'], ['1984', 'Launches Virgin Atlantic'], ['2021', 'Flies to space with Virgin Galactic']],
    work: [['Story', 'lines'], ['Blog', 'lines'], ['Books', 'books'], ['Virgin companies', 'grid']],
    next: 'Follow Richard',
  },
  {
    id: 'vee', name: 'Gary Vaynerchuk', short: 'Gary Vee', initials: 'GV', role: 'Entrepreneur & Author', domain: 'garyvaynerchuk.com',
    url: 'https://garyvaynerchuk.com/',
    lesson: 'He is on every platform. His website ties them together.',
    note: '',
    line: 'Entrepreneur, author and speaker.',
    finds: [
      ['Who he is, at once', 'One clear introduction, before any post or video.'],
      ['“My Story” page', 'A family wine shop to a media company. The path makes the advice believable.'],
      ['Books, shows and press', 'Proof sits in one place, so nobody has to go hunting.'],
      ['Book him to speak', 'A serious visitor can act right away. The site brings work.'],
    ],
    journey: [['1996', 'Takes the family wine shop online'], ['2006', 'Starts Wine Library TV on YouTube'], ['2009', 'Writes Crush It! and co-founds VaynerMedia'], ['2021', 'Launches VeeFriends']],
    work: [['Books', 'books'], ['Podcast', 'wave'], ['Blog', 'lines'], ['Press kit', 'grid']],
    next: 'Book Gary to speak',
  },
  {
    id: 'sinek', name: 'Simon Sinek', short: 'Sinek', initials: 'SS', role: 'Author & Speaker', domain: 'simonsinek.com',
    url: 'https://simonsinek.com/',
    lesson: 'One clear idea leads visitors to everything he offers.',
    note: '',
    line: 'Author and speaker. Known for “Start with Why”.',
    finds: [
      ['His big idea first', 'Visitors remember one sharp idea and connect it to his name.'],
      ['The road from that idea', 'A talk, then books. The visitor sees the work grow over time.'],
      ['Books and podcast', 'Real, finished work is the strongest proof of expertise.'],
      ['Courses and keynotes', 'People can learn from him or hire him from the same place.'],
    ],
    journey: [['2009', 'Publishes Start with Why'], ['2014', 'Publishes Leaders Eat Last'], ['2019', 'Publishes The Infinite Game'], ['Today', 'Podcast, courses and keynotes']],
    work: [['Start with Why', 'book'], ['Leaders Eat Last', 'book'], ['The Infinite Game', 'book'], ['A Bit of Optimism', 'wave']],
    next: 'Courses and keynotes',
  },
]

/* search result (bina website) → website ka hissa. Dono ki tarteeb ek dusre se judi hai. */
export const MORPH = [
  { junk: 'Someone with your name', url: 'social › people › same name', title: 'Who you are', sub: 'in one line' },
  { junk: 'A post from two years ago', url: 'feed › posts › 2 years ago', title: 'Your journey', sub: 'from start to today' },
  { junk: 'A half-empty listing', url: 'directory › listing › incomplete', title: 'Your work', sub: 'with real proof' },
  { junk: 'An old profile', url: 'profile › not updated', title: 'Next step', sub: 'call or message' },
]

export const toSlug = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '') || 'yourname'
