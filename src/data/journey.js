import { internshipProof } from './certificates.js';

export const experience = [
  {
    title: { fr: 'Présidente, CPC ISIMS', en: 'President, CPC ISIMS' },
    date: { fr: '2026 – présent', en: '2026 – present' },
    kind: { fr: 'Leadership', en: 'Leadership' },
    points: {
      fr: ["Diriger le club de programmation compétitive de l'ISIMS", 'Organiser des sessions techniques et des activités de programmation', 'Accompagner les débutants', "Planifier des concours et des activités d'apprentissage", 'Promouvoir la pensée algorithmique et la résolution de problèmes'],
      en: ['Leading the Competitive Programming Club at ISIMS', 'Organizing technical sessions and programming activities', 'Supporting beginner programmers', 'Planning programming contests and learning activities', 'Promoting algorithmic thinking and problem-solving'],
    },
  },
  {
    title: { fr: 'Stagiaire en développement web, RUN-IT', en: 'Web Development Intern, RUN-IT' },
    date: { fr: '15 juillet – 31 août 2026', en: 'July 15 – August 31, 2026' },
    kind: { fr: 'Stage', en: 'Internship' },
    proof: internshipProof,
    points: {
      fr: ["Développement d'un site de calcul des frais d'expédition avec Node.js, Express.js, MongoDB, HTML, CSS et JavaScript"],
      en: ['Developed a shipping cost calculation website using Node.js, Express.js, MongoDB, HTML, CSS and JavaScript'],
    },
  },
  {
    title: { fr: 'Membre, JCI Ksour Essef', en: 'Member, JCI Ksour Essef' },
    date: { fr: 'Depuis juin 2023', en: 'Since June 2023' },
    kind: { fr: 'Vie associative', en: 'Community' },
    roles: [
      { name: { fr: 'Protocol Counselor', en: 'Protocol Counselor' }, date: { fr: 'Janvier – décembre 2025', en: 'January – December 2025' } },
      { name: { fr: 'Reward File Counselor', en: 'Reward File Counselor' }, date: { fr: 'Janvier 2026 – présent', en: 'January 2026 – present' } },
      { name: { fr: 'SPI Counselor', en: 'SPI Counselor' }, date: { fr: 'Mandat 2027', en: '2027 term' } },
    ],
  },
];

// file : nom du fichier à déposer dans src/assets/personal/ (sans l'extension)
export const award = {
  title: 'Best Counselor 2026',
  org: 'JCI Ksour Essef',
  text: { fr: "J'ai reçu le trophée du meilleur Counselor de l'année, ainsi qu'une médaille pour mon initiative et mon engagement.", en: 'I received the trophy for best Counselor of the year, along with a medal for my initiative and commitment.' },
  slots: [
    { file: 'trophy-best-counselor-2026', fr: 'Trophée Best Counselor 2026', en: 'Best Counselor 2026 trophy' },
    { file: 'medal-best-counselor-2026', fr: 'Médaille JCI Ksour Essef 2026', en: 'JCI Ksour Essef 2026 medal' },
    { file: 'award-certificate-best-counselor-2026', fr: 'Certificat de distinction', en: 'Award certificate' },
  ],
};

export const memberSlots = [
  { file: 'jci-card-2025', fr: 'Carte de membre JCI 2025', en: 'JCI membership card 2025' },
  { file: 'jci-card-2026', fr: 'Carte de membre JCI 2026', en: 'JCI membership card 2026' },
  { file: 'jci-membership-certificate', pending: true, fr: 'Certificat de membre JCI', en: 'JCI membership certificate' },
];
