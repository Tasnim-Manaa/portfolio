// file     : aperçu dans public/certificates/previews/<file>.webp
// original : fichier d'origine dans public/certificates/originals/
// cat      : 'tech' | 'lead' | 'part' | 'member'
const pdf = (file) => ({ file, original: `${file}.pdf` });
const png = (file) => ({ file, original: `${file}.png` });

export const certificates = [
  { ...png('gomycode-data-analytics-power-bi'), cat: 'tech', title: 'Data Analytics – Microsoft Power BI Certified', org: 'GoMyCode', date: { fr: '4 mars 2026', en: 'March 4, 2026' }, note: { fr: 'Certificat de fin de formation', en: 'Certificate of completion' } },
  { ...pdf('coursera-nvidia-fundamentals-of-machine-learning'), cat: 'tech', title: 'NVIDIA: Fundamentals of Machine Learning', org: 'Whizlabs, Coursera', date: { fr: '26 novembre 2026', en: 'November 26, 2026' }, note: { fr: 'Certificat de fin de cours', en: 'Course completion certificate' }, verify: 'https://coursera.org/verify/K3N6RJS0H8O9' },
  { ...pdf('t3alem-java'), cat: 'tech', title: 'Java', org: 'T3alem.tn', note: { fr: "Certificat d'achèvement, formation en ligne", en: 'Certificate of completion, online course' } },
  { ...pdf('365-introduction-to-python'), cat: 'tech', title: 'Introduction to Python', org: '365 Data Science', date: { fr: '19 novembre 2026', en: 'November 19, 2026' }, note: { fr: 'Certificat de réussite', en: 'Certificate of achievement' } },
  { ...pdf('365-intro-to-ai'), cat: 'tech', title: 'Intro to AI', org: '365 Data Science', date: { fr: '18 novembre 2026', en: 'November 18, 2026' }, note: { fr: 'Certificat de réussite', en: 'Certificate of achievement' } },
  { ...pdf('365-git-and-github'), cat: 'tech', title: 'Git and GitHub', org: '365 Data Science', date: { fr: '18 novembre 2026', en: 'November 18, 2026' }, note: { fr: 'Certificat de réussite', en: 'Certificate of achievement' } },
  { ...pdf('jci-photoshop-2024'), cat: 'tech', title: 'Photoshop', org: 'JCI Ksour Essef', date: { fr: '18 août 2024', en: 'August 18, 2024' }, note: { fr: "Certificat d'achèvement, formation de 5 séances", en: 'Certificate of completion, 5-session training' } },

  { ...pdf('jci-local-leaders-academy-2026'), cat: 'lead', title: 'Local Leaders Academy 2026', org: 'JCI Africa & the Middle East', date: { fr: '27 février – 1er mars 2026', en: 'February 27 – March 1, 2026' }, note: { fr: 'Participation à la 4e édition', en: 'Participation in the 4th edition' } },
  { ...png('job-ready-training'), cat: 'lead', title: 'Job Ready Training', org: 'Ready For Tomorrow, WeYouth', date: { fr: '24 novembre 2025', en: 'November 24, 2025' }, note: { fr: 'Planification stratégique, CV professionnel, entretien et LinkedIn', en: 'Strategic planning, professional CV, interview preparation and LinkedIn' } },
  { ...pdf('hp-life-effective-leadership'), cat: 'lead', title: 'Effective Leadership', org: 'HP LIFE', date: { fr: '10 octobre 2025', en: 'October 10, 2025' }, note: { fr: 'Certificat de fin de cours', en: 'Course completion certificate' } },

  { id: 'shinobi-org', ...pdf('shinobi-2-organization'), cat: 'part', title: { fr: "Shinobi 2.0, certificat d'organisation", en: 'Shinobi 2.0, organization certificate' }, org: 'ISIMS CPC', date: { fr: '12 avril 2026', en: 'April 12, 2026' }, note: { fr: "Pour ma contribution au sein de l'équipe d'organisation", en: 'For my contribution as part of the organizing team' } },
  { id: 'shinobi-part', ...png('shinobi-2-participation'), cat: 'part', title: { fr: 'Shinobi 2.0, certificat de participation', en: 'Shinobi 2.0, participation certificate' }, org: 'ISIMS CPC', date: { fr: '12 avril 2026', en: 'April 12, 2026' }, note: { fr: 'Pour ma participation à la compétition en tant que candidate', en: 'For taking part in the competition as a contestant' } },
  { ...pdf('solveit-hackjam-2'), cat: 'part', title: 'SolveIT HackJam 2.0', org: 'IEEE ISIMS CS SBC', date: { fr: '13 avril 2025', en: 'April 13, 2025' }, note: { fr: 'Participation à un défi de programmation compétitive', en: 'Participation in a competitive programming challenge' } },
  { ...pdf('jci-certificat-de-remerciement'), cat: 'part', title: { fr: 'Certificat de remerciement', en: 'Certificate of appreciation' }, org: 'JCI Ksour Essef', note: { fr: 'Pour mon implication et mon dévouement', en: 'For my involvement and dedication' } },

  { ...pdf('ieee-membership-2026'), cat: 'member', title: { fr: 'Membre étudiante IEEE', en: 'IEEE Student Member' }, org: 'IEEE', date: { fr: "Valable jusqu'en décembre 2026", en: 'Valid through December 2026' } },
  { ...pdf('ieee-wie-membership-2026'), cat: 'member', title: 'IEEE Women in Engineering', org: 'IEEE WIE', date: { fr: 'Adhésion 2026', en: '2026 membership' } },
];

export const internshipProof = { file: 'run-it-attestation-de-stage', original: 'run-it-attestation-de-stage.jpg', title: { fr: 'Attestation de stage RUN-IT', en: 'RUN-IT internship certificate' }, org: 'RUN-IT', date: { fr: '15 juillet – 31 août 2026', en: 'July 15 – August 31, 2026' } };

export const categories = [
  { id: 'tech', fr: 'Certifications techniques', en: 'Technical certifications' },
  { id: 'lead', fr: 'Leadership et développement professionnel', en: 'Leadership and professional development' },
  { id: 'part', fr: 'Communauté et participation', en: 'Community and participation' },
];
