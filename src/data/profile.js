export const profile = {
  name: 'Ankit Tiwari',
  role: 'Software Engineer',
  employer: 'DPDP Consultants',
  email: 'ankittiwari2282000@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ankit-tiwari-7534a41b3/',
  leetcode: 'https://leetcode.com/u/ankittiwari2282000/',
  github: 'https://github.com/itsankittiwari',
  // The file is in public/. Replace it there to update the download.
  resume: `${import.meta.env.BASE_URL}Ankit-Tiwari-Resume.pdf`,
}

// Words in [brackets] are highlighted. The letter picks the colour: b back end, f front end, d data.
export const about =
  'I’m a software engineer in Noida, building consent and data-privacy products. I write front ends in [f:React], REST APIs in [b:Python] and the [b:PostgreSQL] schemas underneath. Before this I worked with data, cleaning it in [d:Python] and questioning it in [d:SQL].'

export const figures = [
  { value: 12, after: '', text: 'client websites running my consent widget' },
  { value: 3, after: '+', text: 'years working in IT' },
  { value: 2, after: '+', text: 'years building data-privacy products' },
]

// Oldest first: the staircase climbs from left to right.
export const jobs = [
  {
    title: 'B.Tech, Computer Science',
    company: 'Mahatma Gandhi Mission College of Engineering',
    when: 'Aug 2019 – Jun 2023',
    text: 'Computer Science and Engineering, with a CGPA of 7.6.',
    tools: [],
  },
  {
    title: 'Associate Data Analyst',
    company: 'Droisys India Pvt Ltd',
    when: 'Mar 2023 – Sep 2024',
    text: 'Wrote complex SQL on ERP data for workforce and timesheet analytics. Built Python scripts to clean, transform and validate large datasets.',
    tools: ['SQL', 'Python'],
  },
  {
    title: 'Associate Software Engineer',
    company: 'DPDP Consultants',
    when: 'Oct 2024 – Apr 2026',
    text: 'Moved from analysing data to building the software, on consent-management and data-privacy products.',
    tools: ['Python', 'PostgreSQL', 'Odoo ERP', 'JavaScript'],
  },
  {
    title: 'Software Engineer',
    company: 'DPDP Consultants',
    when: 'Since Apr 2026',
    text: 'Promoted. I build React front ends, Python REST APIs, Odoo modules and third-party integrations for the same products.',
    tools: ['React', 'JavaScript', 'Python', 'Flask', 'Odoo ERP', 'PostgreSQL'],
  },
]
