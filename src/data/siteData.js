/**
 * ============================================================================
 *  siteData.js — the only file you need to edit to personalise this website.
 * ============================================================================
 *
 *  Change the names, date, photos, letters, memories and wishes below.
 *  Layout, colours, stickers and animation timings are fixed in the components,
 *  so you do not need to touch them unless you want to redesign something.
 *
 *  Quick checklist when reusing this for someone else:
 *   1. Update `person` and `sender`.
 *   2. Add or update photos in the memories section below if desired.
 *   3. Rewrite `littleLetter`, `bigLetter` and `loveNotes`.
 *   4. Edit `memories`, `timeline`, `reasons` and `wishes`.
 *   5. Optionally change `scrapbook.title` and `scrapbook.intro`.
 *
 *  Sticker / paper artwork lives in `public/stickers/`. If you replace those
 *  files, keep the same filenames and nothing else needs to change.
 * ============================================================================
 */

import stamp from '../assets/love.png';

/* ---------------------------------------------------------------------------
 * 1. The people
 * ------------------------------------------------------------------------ */

export const person = {
  name: 'Shanna',
  shortName: 'Shanna',
  age: 18,
  birthday: 'January 10',
};

export const sender = {
  name: 'us',
  signature: 'From all of us, with love',
};

/* ---------------------------------------------------------------------------
 * 2. The little letter (the small animated envelope on the home page)
 * ------------------------------------------------------------------------ */

export const littleLetter = {
  from: 'Rajib',
  date: '10 · 01 · 2027',
  greeting: `My dearest ${person.name},`,
  paragraphs: [
    'Happy 18th birthday! I hope this little letter finds you smiling in that way that makes every room feel warmer.',
    'Thank you for being the softest, bravest, most ridiculous part of my days. You turn ordinary moments into stories I want to keep forever.',
    'May this year be gentle with your heart, loud with your laughter, and full of every little thing you quietly wish for.',
  ],
  closing: 'Always in your corner,',
  signature: 'Rajib',
  stamp,
};

/* ---------------------------------------------------------------------------
 * 3. The big fold-out letter (opened with “Click Here …”)
 * ------------------------------------------------------------------------ */

export const bigLetter = {
  coverTo: `Dear ${person.name}`,
  coverTitle: 'Happy Birthday!',
  coverSubtitle: 'A purrfect message made just for you',
  heading: 'To You!',
  paragraphs: [
    `Happy Birthday, ${person.name}!`,
    'From the moment we met, something in my life shifted — like the universe quietly guiding me toward someone meant for me. You brought warmth into the parts of me I didn’t even know were cold, and you expanded my days with a dimension I can only call my own.',
    'On your birthday, I just want you to know this: I want you with me in every chapter, every storm, every sunshine, every tomorrow. No matter what comes, I’ll be on your side — always. I’ll choose you, protect you, stand with you, and love you in ways that remind you you’re never alone.',
    'You’re not just another year older today… you’re the reason my life feels softer, brighter, and endlessly worth living. Happy Birthday.',
  ],
  signature: sender.signature,
};

/* ---------------------------------------------------------------------------
 * 4. The floating notes page
 * ------------------------------------------------------------------------ */

export const loveNotes = [
  'Wish you the happiest birthday',
  'One picture from you can change my whole day, my whole mood, my whole heartbeat.',
  'Even through screens and pixels, your laugh reaches me like sunlight through a window — warm, real, and impossible to forget.',
  'Every notification from you feels like a heartbeat whispering, I’m here, and I love you.',
  'Our messages might travel through wires, but every word you send lands straight in my heart.',
  'Ever since we met, my heart knew where it wanted to stay — with you, in every soft moment, every smile, every quiet piece of forever.',
  'You turned an ordinary day into a memory my heart refuses to forget. Since then, every moment with you has felt softer, brighter, and filled with a kind of peace only you bring.',
  'Since our first conversation, you’ve been the quiet spark that changed my world, turning ordinary days into moments that feel beautifully meant to be.',
];

/* ---------------------------------------------------------------------------
 * 5. Home page labels
 * ------------------------------------------------------------------------ */

export const home = {
  greeting: `Dear ${person.name}`,
  date: person.birthday,
  letterButton: `Click Here ${person.name}`,
  notesButton: `From ${sender.name}`,
  scrapbookLabel: 'Our Scrapbook',
};

/* ---------------------------------------------------------------------------
 * 6. Scrapbook: memories
 * ------------------------------------------------------------------------ */

export const memories = [
  {
    title: 'Your happiest smile',
    date: 'A smile worth celebrating',
    caption: 'Your smile makes every moment brighter. I hope that today it gives you reasons to share it.',
    image: '/home 2.jpg',
    imageAlt: 'Birthday memory, home 2',
    imageFit: 'cover',
  },
  {
    title: 'Your loveliest look',
    date: 'Joy looks lovely on you',
    caption: 'Your laugh brings so much happiness with it. I hope this day becomes a bit as joyful as you make life for everyone around you.',
    image: '/home 1.jpg',
    imageAlt: 'Birthday memory, home 1',
    imageFit: 'cover',
  },
  {
    title: 'One of a kind',
    date: 'Today is all yours',
    caption: 'Your kindness is one of a kind ways of being make the world brighter. Today, all that love is for you.',
    image: '/home 3.jpg',
    imageAlt: 'Birthday memory, home 3',
    imageFit: 'cover',
  },
  {
    title: 'Flowers for you',
    date: 'Just because',
    caption: 'A tiny bouquet for the girl who makes absolutely everything bloom.',
    image: '/scrap 1.jpg',
    imageAlt: 'Scrapbook memory, scrap 1',
    imageFit: 'cover',
  },
  {
    title: 'The little things',
    date: 'Kept on purpose',
    caption: 'Our hands held together, a little moment that says so much about the love we share.',
    image: '/scrap 2.jpg',
    imageAlt: 'Scrapbook memory, scrap 2',
    imageFit: 'cover',
  },
  {
    title: 'Your main character era',
    date: `Turning ${person.age}`,
    caption: 'You look so effortlessly beautiful here. I could admire this picture of you forever.',
    image: '/scrap 3.jpg',
    imageAlt: 'Scrapbook memory, scrap 3',
    imageFit: 'cover',
  },
];

/* ---------------------------------------------------------------------------
 * 7. Scrapbook: timeline
 * ------------------------------------------------------------------------ */

export const timeline = [
  {
    date: 'Every time you smile',
    title: 'That smile',
    text: 'Your smile gets me every time. I can be having a long day, then see you smile and feel a little better straight away.',
  },
  {
    date: 'The best sound',
    title: 'Your laugh',
    text: 'I love hearing you laugh, especially when something silly catches you off guard. It always makes me smile too.',
  },
  {
    date: 'Just being you',
    title: 'All your little things',
    text: 'Your stories, your expressions, and the way you get excited about little things. I love all those bits that make you you.',
  },
  {
    date: 'More than you know',
    title: 'Your big heart',
    text: 'You care so much about the people around you. I hope today you get some of that care and kindness back.',
  },
  {
    date: '',
    title: 'Today is all about you',
    text: 'I’m glad I get to celebrate you today. You make the people around you feel cared for, and you deserve to feel that love right back. I hope you laugh a lot, eat something good, and get spoiled a little. Happy birthday, babe.',
    highlight: true,
  },
];

/* ---------------------------------------------------------------------------
 * 8. Scrapbook: reasons + wish jar
 * ------------------------------------------------------------------------ */

export const reasons = [
  {
    front: 'Your smile',
    back: 'Your eyes closes when you smile, somehow its comforing at some point.',
  },
  {
    front: 'Your laugh',
    back: 'Loud, ridiculous, contagious. My favourite sound in any room.',
  },
  {
    front: 'Your kindness',
    back: 'You notice the little things people need before they even ask.',
  },
  {
    front: 'Your strength',
    back: 'You keep going, keep growing and you make it look beautiful.',
  },
  {
    front: 'Your presence',
    back: 'Everything feels calmer, softer, and a little more like home when you are around.',
  },
  {
    front: 'Your dreams',
    back: 'The way you light up when you talk about them is proof that the future is lucky to have you.',
  },
];

export const wishes = [
  'A year full of soft mornings, good coffee, and zero skipped desserts.',
  'The courage to chase the things that make your eyes light up.',
  'People who love you loudly, exactly as you are.',
  'A hundred tiny moments that make you feel ridiculously lucky.',
  'Every door you knock on opening into something better than you imagined.',
  'A life that feels as beautiful as the way you make other people feel.',
  'More laughter than your ribs can handle, and someone always there to catch you.',
  'A front-row seat to every dream you have been quietly working toward.',
];

/* ---------------------------------------------------------------------------
 * 9. Scrapbook: page copy
 * ------------------------------------------------------------------------ */

export const scrapbook = {
  title: 'Our Scrapbook',
  coverImage: '/scrapbook.jpg',
  intro:
    'Our story is made of little moments, big feelings, and memories we will always keep close. Here are some of my favorites.',
  footer: 'Made with love, a little bit of code, and far too many stickers.',
};
