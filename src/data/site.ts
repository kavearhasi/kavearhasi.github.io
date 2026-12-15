// Everything the page says about Kave lives here, so edits never touch layout code.

export const profile = {
  name: 'Kavearhasi Viswanathan',
  handle: 'kavearhasi',
  role: 'Software developer',
  location: 'Tamil Nadu, India',
  availability: 'open to remote',
  headline: 'I build software that holds up under the hood.',
  highlight: 'under the hood',
  intro:
    'Software developer working in Swift and Kotlin: device connections, app architecture, concurrency, and the API layer behind it. I write about what the compiler and the OS actually do.',
  now: 'Mobile application developer',
  email: 'kavearhasiv@gmail.com',
  links: {
    github: 'https://github.com/kavearhasi',
    linkedin: 'https://www.linkedin.com/in/kavearhasi-v/',
    devto: 'https://dev.to/kavearhasi_viswanathan',
  },
};

// Client work: no client or app names, by Kave's rule.
// To show a screenshot, put the file in public/work/ and add to an item:
//   image: 'work/camera.webp', imageAlt: 'Live preview screen'
export const work = [
  {
    slug: 'action-camera-integration',
    title: 'Action camera, live in an iOS app',
    area: 'Device',
    role: 'Built the feature',
    stack: 'Swift · SwiftUI',
    status: 'built, awaiting release',
    summary:
      'Connected an action camera to a live iOS app over Bluetooth and Wi-Fi, with live preview and download of new recordings to Photos.',
  },
  {
    slug: 'live-ios-app',
    title: 'Keeping a live iOS app moving',
    area: 'Product',
    role: '1 of 2 iOS developers',
    stack: 'Swift · SwiftUI',
    status: 'ongoing',
    summary:
      'Maintaining a live iOS app as one of its two iOS developers, and reworking its interface.',
  },
  {
    slug: 'ride-booking-app',
    title: 'One ride app, built natively twice',
    area: 'Cross-platform',
    role: 'Solo build',
    stack: 'SwiftUI → Jetpack Compose',
    status: 'not released',
    summary:
      'Built a ride booking app end to end on my own in SwiftUI, then ported it screen by screen to Jetpack Compose.',
  },
];

// Public repos anyone can open.
export const projects = [
  {
    slug: 'gridify',
    name: 'Gridify',
    stack: 'Kotlin · Android',
    summary: 'A native Android Sudoku app with real-time validation that works offline.',
    url: 'https://github.com/kavearhasi/Gridify',
  },
  {
    slug: 'ancestral-archives',
    name: 'AncestralArchives',
    stack: 'PHP · Laravel · MySQL',
    summary: 'A web platform for preserving and sharing endangered indigenous cultures.',
    url: 'https://github.com/kavearhasi/AncestralArchives',
  },
  {
    slug: 'inventory-management',
    name: 'Inventory Management',
    stack: 'Python · Flask · MySQL',
    summary: 'Tracks product movements, quantities and locations, with reports.',
    url: 'https://github.com/kavearhasi/Inventory-Management',
  },
];

export const stack = [
  ['languages', 'Swift, Kotlin, Java, Python, PHP, SQL'],
  ['ui', 'SwiftUI, Jetpack Compose'],
  ['async', 'Swift Concurrency, Coroutines, Flow'],
  ['devices', 'Bluetooth, Wi-Fi, camera'],
  ['backend', 'REST APIs, Laravel, Flask, MySQL'],
  ['learning', 'OS, networks, DSA'],
] as const;

export const timeline = [
  ['mobile application developer · aximsoft', 'jun 2026 → now'],
  ['associate app developer · aximsoft', 'nov 2025 → jun 2026'],
  ['android trainee · aximsoft', 'nov 2024 → nov 2025'],
  ['php trainee · mallow technologies', 'jul → nov 2023'],
  ['b.tech it · karpagam institute of technology', '2020 → 2024'],
] as const;
