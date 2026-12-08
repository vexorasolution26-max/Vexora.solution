import slnBakeryImage from '../assets/projects/sln-bakery.jpg';

import asif from '../assets/team/asif.jpeg';
import ramCharan from '../assets/team/ramcharan.jpeg';
import chandana from '../assets/team/chandana.jpeg';
import ramya from '../assets/team/Ramya.jpeg';
import jaideep from '../assets/team/jaideep.jpeg';

export const company = {
  name: 'VEXORA',
  fullName: 'VEXORA Digital Development Agency',
  email: 'vexora.solution26@gmail.com',
  phone: '+91 70936 48533',
  whatsapp: 'https://wa.me/917093648533',
  instagram: 'https://www.instagram.com/vexora.solution26/',
  location: 'Hyderabad, Telangana, India',
};

export const services = [
  {
    title: 'Business Website Development',
    icon: 'code',
    deliverables: ['Custom Responsive UI', 'Fast Page Speed', 'CMS / Easy Updates'],
    description:
      'Professional, responsive websites that build credibility and connect your business with the right people.',
  },
  {
    title: 'E-commerce Development',
    icon: 'bag',
    deliverables: ['Product Catalogs', 'Cart & Checkout Flow', 'Mobile Ordering UX'],
    description:
      'Thoughtful shopping experiences, from product discovery and catalogs to carts and integrated checkout.',
  },
  {
    title: 'Custom Web Applications',
    icon: 'grid',
    deliverables: ['Tailored Workflows', 'Role-Based Dashboards', 'API Integrations'],
    description:
      'Purpose-built applications designed around your business requirements and everyday workflows.',
  },
  {
    title: 'UI/UX Design',
    icon: 'pen',
    deliverables: ['Wireframes & Flows', 'Interactive Prototypes', 'Design Systems'],
    description:
      'Clean, intuitive interfaces that balance your brand’s personality with what your users need.',
  },
  {
    title: 'Website Redesign & Optimization',
    icon: 'refresh',
    deliverables: ['Core Web Vitals Audit', 'Modern Visual Refresh', 'Mobile Optimization'],
    description:
      'A fresh perspective on your website, with modern design, responsiveness, and performance in focus.',
  },
  {
    title: 'SEO & Digital Presence',
    icon: 'globe',
    deliverables: ['Technical SEO Setup', 'Schema & Metadata', 'Search-Friendly Structure'],
    description:
      'Strong technical SEO foundations and search-friendly structures that make your business easier to discover.',
  },
];

export const processSteps = [
  {
    step: '01',
    title: 'Discovery',
    description:
      'We start by understanding your business, target audience, and goals so every decision has a clear purpose.',
  },
  {
    step: '02',
    title: 'Strategy',
    description:
      'We map out the site architecture, user flows, and core features before a single pixel or line of code is written.',
  },
  {
    step: '03',
    title: 'Design',
    description:
      'We craft clean, intentional interfaces and interactive prototypes shaped around your brand and feedback.',
  },
  {
    step: '04',
    title: 'Development',
    description:
      'We engineer fast, responsive, production-ready websites and web apps built to perform on every device.',
  },
];

export const projects = [
  {
    name: 'Sri Laxmi Narasimha Bakery',
    category: 'Bakery Website / E-commerce',
    url: 'https://slnbejjanki.in',
    description:
      'Bringing a beloved local bakery online. We designed and developed a digital platform that connects customers with their favorite products and makes ordering more accessible—a practical step forward for a traditional business.',
    challenge:
      'Customers had no way to browse custom cakes, seasonal sweets, or store offerings before visiting in person.',
    solution:
      'Designed a warm, mobile-first product catalog and ordering experience tailored for local customers.',
    outcome:
      'Launched live at slnbejjanki.in with an official opening ceremony, giving the bakery a 24/7 digital storefront.',
    launchStoryTitle: 'Website Opening Ceremony & Launch',
    launchStoryDate: 'Launch Story · Bejjanki, Telangana',
    launchStorySummary:
      'From a traditional neighborhood bakery to a live digital storefront—celebrating the official website inauguration with the Sri Laxmi Narasimha Bakery team.',
    launchReel: '/videos/sln-launch-reel.mp4',
    tags: ['Web Development', 'E-commerce', 'Responsive Design'],
    image: slnBakeryImage,
    imageAlt: 'Homepage of the Sri Laxmi Narasimha Bakery website showing a strawberry cream cake',
  },
];

const photos: Record<string, string> = {
  Asif: asif,
  'Ram Charan': ramCharan,
  Chandana: chandana,
  Ramya: ramya,
  Jaideep: jaideep,
};

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  linkedin: string;
  photo?: string;
}

export const team: TeamMember[] = [
  {
    id: '01',
    name: 'Shaik Asif Hussain',
    role: 'Full Stack Developer',
    linkedin: 'https://www.linkedin.com/in/shaik-asif-7707a2424',
    photo: photos.Asif,
  },
  {
    id: '02',
    name: 'Jaideep Kolagatla',
    role: 'Frontend Developer',
    linkedin: 'https://www.linkedin.com/in/jaideep-kolagatla-837b65389',
    photo: photos.Jaideep,
  },
  {
    id: '03',
    name: 'Ram Charan',
    role: 'Social Media Manager',
    linkedin: 'https://www.linkedin.com/in/ram-charan-843a42389',
    photo: photos['Ram Charan'],
  },
  {
    id: '04',
    name: 'Chandana Chowdary',
    role: 'Backend Developer',
    linkedin: 'https://www.linkedin.com/in/chandana-chowdary-4b3380374',
    photo: photos.Chandana,
  },
  {
    id: '05',
    name: 'Cherukuri Ramya',
    role: 'Research & Analysis',
    linkedin: 'https://www.linkedin.com/in/cherukuri-ramya-3222613b3',
    photo: photos.Ramya,
  },
];

export const principles = [
  {
    title: 'Fresh Perspectives',
    description: 'Curiosity, creativity, and a new way of looking at every challenge.',
  },
  {
    title: 'Quality First',
    description: 'Clean design, thoughtful functionality, and attention to the details that matter.',
  },
  {
    title: 'Consistent Communication',
    description: 'Open conversations, genuine collaboration, and clarity at every step.',
  },
  {
    title: 'Growth Mindset',
    description: 'Always learning, always improving, always exploring better ways to build.',
  },
];
