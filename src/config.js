export const siteMetadata = {
  title: 'Keshav Jha',
  description:
    'Keshav Jha is an SDET who builds test automation for web, mobile, API and database layers.',
  siteUrl: 'https://keshavjha06.github.io',
  image: '/og.png', // Path to an image in the 'public' folder
  twitterUsername: '@keshavjha06',
};

export const email = 'keshavjha0610@gmail.com';
export const resume = '/Keshav_SDET.pdf';

export const navLinks = [
  { name: 'About', to: '/#about' },
  { name: 'Experience', to: '/#experience' },
  { name: 'Projects', to: '/#projects' },
  { name: 'Contact', to: '/#contact' },
];

export const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/keshavjha06' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/keshavjha06/' },
  { name: 'Instagram', url: 'https://www.instagram.com/_keshav_jha' },
  { name: 'Twitter', url: 'https://twitter.com/keshavjha06' },
];

export const languages = ['JavaScript', 'Python', 'Java'];

// The coverage matrix in the About section: which layers each tool is used on.
export const layers = ['Web', 'Mobile', 'API', 'Data', 'Load', 'CI'];
export const coverage = [
  { tool: 'Playwright', covers: ['Web', 'API'] },
  { tool: 'Selenium', covers: ['Web'] },
  { tool: 'Appium', covers: ['Mobile'] },
  { tool: 'REST Assured', covers: ['API'] },
  { tool: 'Pytest', covers: ['API'] },
  { tool: 'BDD Cucumber', covers: ['Web', 'API'] },
  { tool: 'TestNG / Maven', covers: ['Web', 'Mobile', 'API'] },
  { tool: 'SQL', covers: ['Data'] },
  { tool: 'k6', covers: ['Load'] },
  { tool: 'JMeter', covers: ['Load'] },
  { tool: 'BrowserStack', covers: ['Web', 'Mobile'] },
  { tool: 'Jenkins', covers: ['CI'] },
  { tool: 'Docker', covers: ['CI'] },
];
