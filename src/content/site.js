export const SOCIAL_LINKS = [
  { label: 'Email', href: 'mailto:aryamansharma2511@gmail.com' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aryaman-sharmaa/', external: true },
  { label: 'GitHub', href: 'https://github.com/iamaryaman', external: true },
  { label: 'LeetCode', href: 'https://leetcode.com/u/isntitaryaman/', external: true },
]

export { default as RESUME_URL } from '../../media/aryaman_sharma_resume_2026.pdf'

export const NAV = [
  { label: 'About', to: '/#about' },
  { label: 'Projects', to: '/#projects' },
  { label: 'Startup', to: '/zomakarb' },
  { label: 'Delhi Police', to: '/delhi-police' },
  { label: 'Tech Brief', to: '/tech-brief' },
]

export const hero = {
  roles: ['designer', 'founder', 'engineer', 'developer'],
  intro:
    'Designing for the future of tech, crafting authentic solutions for real-life problems, changing how we use the internet',
}

export const about = {
  statement:
    'Creating the next best thing humanity needs: designing, engineering, tinkering, and building, one step at a time.',
  facts: [
    { value: 'GGSIPU', label: 'B.Tech in Artificial Intelligence and Data Science, 2024 to 2028' },
    { count: 9, suffix: '.02', label: 'CGPA' },
    { count: 3, label: 'Hackathon wins' },
    { count: 5, label: 'Years of experience' },
    { count: 15, suffix: '+', label: 'Projects' },
  ],
}

// Shown on the open sea between About and Zomakarb.
export const quote = 'limitations are perceptions'

// The photo that opens each page and stays as its header. To add one, put it in
// public/covers and name it here; `at` picks the part to keep in view, and `titleAt`
// moves the centred title clear of any faces.
// A page without a photo gets a plain sea-coloured backdrop.
// `theme` colours the rest of the page from the photo itself.
export const covers = {
  '/zomakarb': { src: '/covers/zomakarb.jpg', at: '50% 69%', titleAt: '68%', theme: { paper: '#1e1213', ink: '#f3e9df', soft: '#c9ae97', accent: '#e2b27d', tint: '#3b1d25' } },
  '/delhi-police': { src: '/covers/delhi-police.jpg', at: '78% 100%', titleAt: '80%', theme: { paper: '#efe7db', ink: '#1f1512', soft: '#6a4a3a', accent: '#93391f', tint: '#dccbb4' } },
  '/bhashini': { src: '/covers/bhashini.jpg', at: '60% 45%', theme: { paper: '#0f1a2a', ink: '#eef3f8', soft: '#a9bdd2', accent: '#e8a65c', tint: '#1d2e45' } },
  '/mbcl': { src: '/covers/mbcl.jpg', at: '59% 100%', titleAt: '76%', theme: { paper: '#e4e3d9', ink: '#101012', soft: '#55534d', accent: '#a5281f', tint: '#cbc9bb' } },
  '/ventures': { src: '/covers/ventures.jpg', at: '22% 40%', titleAt: '64%', theme: { paper: '#e6e8dc', ink: '#23231e', soft: '#57584a', accent: '#5a5f35', tint: '#cdd0bd' } },
  '/tech-brief': { src: '/covers/tech-brief.jpg', at: '50% 30%', titleAt: '84%', theme: { paper: '#1b110a', ink: '#f5ebda', soft: '#cbb596', accent: '#ecbd6c', tint: '#38251a' } },
}

// The five doors at the bottom of the ocean.
export const doors = [
  { to: '/zomakarb', small: 'My startup', big: 'Zomakarb', note: 'Co-founder since October 2025' },
  { to: '/delhi-police', small: 'Tech and PI', big: 'Delhi Police', note: 'SDE Intern, June to December 2026' },
  { to: '/bhashini', small: 'Voices of', big: 'Bhashini', note: 'Soochna Sahayak and Speak4CV' },
  { to: '/mbcl', small: 'Smart glasses', big: 'MBCL', note: 'Mahila Bachao Chashma Lagao' },
  { to: '/ventures', small: 'And the', big: 'Other Ventures', note: 'ODR, ONDC, ASTra, DRAMAS, Formula Solar' },
]

