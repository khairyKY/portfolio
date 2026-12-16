// Content for the "day in Kai's life" homepage. Facts only: numbers come from the case studies / git.
export interface Moment {
  id: string; time: string; moment: string; name: string;
  annoyance: string; built: string; tech: string[];
  img: string; alt: string; img2?: string; alt2?: string;
  links: { label: string; href: string; external?: boolean }[];
  layout: 'right' | 'wide' | 'left' | 'pair' | 'night';
}

export const moments: Moment[] = [
  {
    id: 'sukoon', time: '07:30', moment: 'checking my blood sugar', name: 'Sukoon',
    annoyance: "I have Type 1 diabetes. The official app made me dig for the one number I check all day.",
    built: 'An Android app that puts my glucose reading, its trend and today\'s insulin on one calm screen, with alarms I can actually rely on.',
    tech: ['Kotlin', 'Jetpack Compose', 'Room'],
    img: '/images/day/sukoon.jpg', alt: 'Three Sukoon screens: the glucose graph, the live reading of 124 mg/dL, and alarm settings',
    links: [{ label: 'Case study', href: '/project/sukoon' }, { label: 'GitHub', href: 'https://github.com/khairyKY/sukoon', external: true }],
    layout: 'right',
  },
  {
    id: 'kais-flow', time: '08:00', moment: 'planning the day', name: "Kai's Flow",
    annoyance: "The planners I tried wanted me to work their way. None of them fit how my day actually runs.",
    built: 'My own planner: calendar, tasks, routines, a daily Top 3 and a focus timer, working offline. I have planned every day in it since v1.0 shipped in September.',
    tech: ['React 19', 'TypeScript', 'Supabase'],
    img: '/images/day/kais-flow.jpg', alt: "Kai's Flow Today view with the goal of the day, morning and evening rituals, and routines",
    links: [{ label: 'Case study', href: '/project/kais-flow' }, { label: 'GitHub', href: 'https://github.com/khairyKY/kais-flow', external: true }],
    layout: 'wide',
  },
  {
    id: 'sotto', time: '11:20', moment: 'getting thoughts into words', name: 'Sotto',
    annoyance: 'Good dictation meant sending my voice to someone\'s cloud and paying monthly for it.',
    built: 'Hold Right Ctrl, speak, and clean text lands in whatever app I am in. Fully offline: the speech model runs on my own GPU.',
    tech: ['Rust', 'Tauri v2', 'Parakeet ASR', 'llama.cpp'],
    img: '/images/day/sotto.jpg', alt: 'Sotto desktop app home screen showing words today, words per minute and recent dictations',
    links: [{ label: 'Case study', href: '/project/sotto' }, { label: 'GitHub', href: 'https://github.com/khairyKY/sotto', external: true }],
    layout: 'left',
  },
  {
    id: 'shaheen', time: '15:00', moment: 'running the family store', name: 'shaheentire.com',
    annoyance: 'I inherited the family business\'s online store from an outside team, half broken, with nobody left to fix it.',
    built: 'I am its only engineer: 2,100+ commits, 700+ pull requests, online card and wallet payments, and about 15x more Google search clicks in under two months.',
    tech: ['Laravel 12', 'Livewire 3', 'Filament 4'],
    img: '/images/day/shaheen-live.jpg', alt: 'The shaheentire.com storefront home page',
    img2: '/images/day/shaheen.jpg', alt2: 'shaheentire.com product and admin screens',
    links: [{ label: 'Visit the store', href: 'https://shaheentire.com', external: true }, { label: 'Case study', href: '/project/shaheen-ecommerce' }],
    layout: 'pair',
  },
  {
    // Private repo (github.com/mhmmddahmd/icon-automotive-demo): Kai built a big part of it with a friend; no public link.
    id: 'icon-automotive', time: '21:00', moment: 'looking at cars', name: 'ICON Automotive',
    annoyance: 'A luxury car showroom in Smouha, Alexandria had nowhere online that showed its cars the way the showroom does.',
    built: 'A concept site, built with a friend: a full-screen showroom you browse car by car, a sold collection and WhatsApp enquiries.',
    tech: ['React', 'Vite', 'Tailwind', 'Motion'],
    img: '/images/day/icon-automotive.jpg', alt: 'ICON Automotive concept site: a dark full-screen showroom hero with a grey Audi Q8 and its specs',
    links: [],
    layout: 'night',
  },
];

export const sideQuests = [
  { name: 'Customer Ordering System', what: 'Storefront, checkout and admin dashboard. A team project I led.', slug: 'customer-ordering-system' },
  { name: 'Aeron', what: 'React front-end prototype for a perfume company\'s internal tool.', slug: 'scentura-erp' },
  { name: 'MRL Eye', what: 'Webcam drowsiness detector. I trained the models.', slug: 'mrl-eye-classification' },
  { name: 'Bellissimo', what: 'Coffee-shop site whose lighting follows the time of day.', slug: 'bellissimo-coffee-shop' },
  { name: 'Hospital System', what: 'Desktop clinic app with patient, doctor and staff logins.', slug: 'hospital-management-system' },
  { name: 'Arduino Robots', what: 'A maze solver, a light chaser and a phone-driven rover.', slug: 'arduino-robotics' },
  { name: 'Study Guides', what: 'Free interactive guides for my CS courses, built the night before exams.', slug: 'study-guides' },
];
