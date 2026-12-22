import {
  faUser,
  faBriefcase,
  faEnvelope,
  faDisplay,
  faStar,
  faServer,
  faTerminal,
  faBrain,
  faScrewdriverWrench,
  faHandshake,
} from '@fortawesome/free-solid-svg-icons'
import {
  faGithub,
  faLinkedin,
} from '@fortawesome/free-brands-svg-icons'
import { getYears } from '../composables/useHelper.js'
import photoUrl from '../assets/photo.png'

export const clouds = [
  { top: '8%', duration: '37s', delay: '0s', size: '6.75rem', opacity: 'opacity-55' },
  { top: '56%', duration: '61s', delay: '-18s', size: '10.5rem', opacity: 'opacity-30' },
  { top: '19%', duration: '44s', delay: '-8s', size: '5.125rem', opacity: '' },
  { top: '43%', duration: '53s', delay: '-31s', size: '8.25rem', opacity: 'opacity-40' },
  { top: '70%', duration: '29s', delay: '-4s', size: '7rem', opacity: 'opacity-25' },
  { top: '31%', duration: '72s', delay: '-24s', size: '11.75rem', opacity: 'opacity-45' },
]

export const sections = [
  { id: 'profile', title: 'Sky', label: 'Profile', icon: faUser },
  { id: 'experience', title: 'Horizon', label: 'Experience', icon: faBriefcase },
  { id: 'skills', title: 'Transition', label: 'Skills', icon: faBrain },
  // { id: 'education', title: 'Sunset', label: 'Education', icon: faGraduationCap },
  { id: 'contact', title: 'Abyss', label: 'Contact', icon: faEnvelope },
]

export const profile = {
  photo: photoUrl,
  name: 'Perdana Novebrianto Khristi',
  title: `Web developer with ${getYears('2018-01-01', new Date().toISOString().split('T')[0])}+ years of experience turning product needs into web applications people can use with confidence.`
}

export const experiences = [
  {
    period: 'January 2020 — PRESENT',
    title: 'Frontend Web Developer',
    company: 'PT. Inosoft Trans Sistem',
    description: [
      'Build frontend features in Vue.js and Laravel Blade or Inertia.js.',
      'Create reusable components for multiple Vue.js projects.',
      'Implement designs in the application view with Tailwind CSS or Bootstrap.',
      'Connect REST API data to the application view.',
      'Manage application versions with Git and collaborate with project managers and backend teams in Jira.',
    ],
    accent: 'primary',
    icon: faStar,
    align: 'left',
  },
  {
    period: 'October — November 2021',
    title: 'Full Stack Web Developer',
    company: 'Side Project at FKKMK UGM',
    description:[
      'Developed the Early Childhood Screening Assessment (ECSA) questionnaire web application to help screen emotional and social disorders in children aged 1.5-5 years and parents using Laravel.'
    ],
    accent: 'secondary-fixed',
    icon: faHandshake,
    align: 'right',
  },
  {
    period: 'August — October 2021',
    title: 'Full Stack Web Developer',
    company: 'Side Project at Kagama UGM',
    description:[
      'Developed an admin system for the K-GAMA Health Android application using Laravel.'
    ],
    accent: 'secondary-fixed',
    icon: faHandshake,
    align: 'left',
  },
  {
    period: 'July 2018 — December 2019',
    title: 'Full Stack Web Developer',
    company: 'CV. Kinariyatama',
    description: [
      'Developed the message history feature on the admin system for the Matur Dokter Android application at the Klaten Health Office, used as an integrated emergency management system with CodeIgniter.',
      'Developed the Online Bride and Groom (CATIN) web application at the Boyolali Health Office, used as a learning medium and certification of prospective brides, using Laravel.',
      'Developed the Permata Bersinar web application at the Prambanan Health Center, used as a posyandu remaja, using CodeIgniter.',
    ],
    accent: 'primary',
    icon: faStar,
    align: 'right',
  },
]

export const skillCategories = [
  {
    title: 'Frontend Development',
    icon: faDisplay,
    accent: 'primary',
    barClass: 'bg-primary',
    groups: [
      {
        label: 'Frameworks',
        skills: [
          { name: 'React.js', level: 'Exploring' },
          { name: 'Vue.js', level: 'Daily' },
        ],
      },
      {
        label: 'Languages',
        skills: [
          { name: 'CSS', level: 'Daily' },
          { name: 'HTML', level: 'Daily' },
          { name: 'JavaScript', level: 'Daily' },
          { name: 'TypeScript', level: 'Exploring' },
        ],
      },
      {
        label: 'Styling',
        skills: [
          { name: 'Bootstrap', level: 'Daily' },
          { name: 'Tailwind CSS', level: 'Daily' },
        ],
      },
    ],
  },
  {
    title: 'Backend Development',
    icon: faServer,
    accent: 'secondary-fixed',
    barClass: 'bg-secondary-fixed',
    groups: [
      {
        label: 'Databases',
        skills: [
          { name: 'MongoDB', level: 'Exploring' },
          { name: 'MySQL', level: 'Familiar' },
          { name: 'PostgreSQL', level: 'Exploring' },
        ],
      },
      {
        label: 'Frameworks',
        skills: [
          { name: 'CodeIgniter', level: 'Familiar' },
          { name: 'Laravel', level: 'Daily' },
        ],
      },
      {
        label: 'Languages',
        skills: [
          { name: 'Go', level: 'Exploring' },
          { name: 'PHP', level: 'Daily' },
        ],
      },
    ],
  },
  {
    title: 'DevOps',
    icon: faTerminal,
    accent: 'primary',
    barClass: 'bg-primary',
    groups: [
      {
        label: 'Delivery',
        skills: [{ name: 'CI/CD', level: 'Familiar' }],
      },
      {
        label: 'Version control',
        skills: [{ name: 'Git', level: 'Daily' }],
      },
    ],
  },
  {
    title: 'Tools',
    icon: faScrewdriverWrench,
    accent: 'secondary-fixed',
    barClass: 'bg-secondary-fixed',
    groups: [
      {
        label: 'AI',
        skills: [
          { name: 'AI Code Review', level: 'Familiar' },
          { name: 'AI-Assisted Testing', level: 'Familiar' },
          { name: 'Vibe Coding', level: 'Familiar' },
        ],
      },
      {
        label: 'Design and tracking',
        skills: [
          { name: 'Figma', level: 'Familiar' },
          { name: 'Jira', level: 'Familiar' },
        ],
      },
      {
        label: 'Development',
        skills: [
          { name: 'Cursor', level: 'Familiar' },
          { name: 'Firebase', level: 'Familiar' },
          { name: 'Postman', level: 'Familiar' },
        ],
      },
    ],
  },
]

// export const education = [
//   {
//     degree: 'Bachelor of Informatics Education',
//     school: 'Yogyakarta State University | 2014 — 2098',
//     note: 'It combines technical computing skills with professional teaching methods.',
//     accent: 'primary',
//   },
// ]

export const contacts = [
  { icon: faEnvelope, label: 'EMAIL', title: 'perdananovebrianto@gmail.com', value: 'mailto:perdananovebrianto@gmail.com' },
  { icon: faLinkedin, label: 'LINKEDIN', title: 'perdananovebrianto', value: 'https://www.linkedin.com/in/perdananovebrianto/' },
  { icon: faGithub, label: 'GITHUB', title: 'PerdanaNovebrianto', value: 'https://github.com/PerdanaNovebrianto' },
]
