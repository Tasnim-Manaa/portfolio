// Chaque texte visible existe en deux langues : { fr: '...', en: '...' }
export const profile = {
  name: 'Tasnim Manaa',
  first: 'Tasnim',
  email: 'tasnim.maanaa@gmail.com',
  linkedin: 'https://www.linkedin.com/in/tasnim-manaa',
  github: 'https://github.com/Tasnim-Manaa',
  role: { fr: 'Étudiante ingénieure en Génie Logiciel', en: 'Software Engineering Student' },
  focus: { fr: ['Développement web', 'Data analytics', 'Résolution de problèmes'], en: ['Web development', 'Data analytics', 'Problem solving'] },
  intro: {
    fr: "J'aime transformer mes idées en projets concrets, du premier croquis jusqu'au code.",
    en: 'I enjoy turning ideas into real projects, from the first sketch to the code.',
  },
  about: {
    fr: [
      "Étudiante en première année du cycle ingénieur en Génie Logiciel à l'ISIMS, je m'intéresse au développement logiciel, à la résolution de problèmes et à la création de solutions numériques concrètes.",
      "Curieuse et motivée par l'apprentissage continu, j'aime transformer mes idées en projets, explorer de nouvelles technologies et développer mes compétences à travers des expériences pratiques et des projets personnels.",
      "En parallèle de mon parcours académique, je m'investis dans des activités associatives et des initiatives étudiantes qui me permettent de développer mes compétences en leadership, en communication et en travail d'équipe.",
    ],
    en: [
      'I am a first-year Software Engineering student at ISIMS, interested in software development, problem-solving, and building practical digital solutions.',
      'Curious and passionate about continuous learning, I enjoy turning ideas into projects, exploring new technologies, and developing my skills through hands-on experiences and personal projects.',
      'Alongside my academic journey, I am involved in student and community initiatives that help me develop my leadership, communication, and teamwork skills.',
    ],
  },
  education: {
    title: { fr: 'Cycle ingénieur en Génie Logiciel, 1re année', en: 'Engineering degree in Software Engineering, 1st year' },
    school: { fr: "Institut Supérieur d'Informatique et de Multimédia de Sfax (ISIMS), Tunisie", en: 'Higher Institute of Computer Science and Multimedia of Sfax (ISIMS), Tunisia' },
  },
  interests: {
    fr: ['Génie logiciel', 'Développement web', 'Algorithmes et programmation compétitive', 'Data analytics', 'Intelligence artificielle', 'Projets personnels', 'Apprentissage continu', 'Leadership et vie associative'],
    en: ['Software engineering', 'Web development', 'Algorithms and competitive programming', 'Data analytics', 'Artificial intelligence', 'Personal projects', 'Continuous learning', 'Leadership and community'],
  },
};

export const goals = {
  fr: ['Terminer mon parcours IA', 'Progresser en génie logiciel', "Voyager et étudier à l'étranger", 'Devenir la meilleure version de moi-même'],
  en: ['Complete my AI learning journey', 'Grow in software engineering', 'Travel and study abroad', 'Be the best version of myself'],
};

// Parcours IA. status : 'done' (terminé, certificat à l'appui) ou 'now' (en cours).
export const learning = [
  { status: 'done', fr: 'Introduction à l’IA (365 Data Science)', en: 'Intro to AI (365 Data Science)' },
  { status: 'done', fr: 'Fondamentaux du machine learning (Whizlabs, Coursera)', en: 'Fundamentals of machine learning (Whizlabs, Coursera)' },
  { status: 'now', fr: "Fondements de l'intelligence artificielle", en: 'Artificial intelligence foundations' },
  { status: 'now', fr: 'Machine learning', en: 'Machine learning' },
  { status: 'now', fr: 'IA générative', en: 'Generative AI' },
  { status: 'now', fr: 'Prompt engineering', en: 'Prompt engineering' },
  { status: 'now', fr: "Développement d'applications IA", en: 'Practical AI application development' },
];

export const skills = [
  { fr: 'Langages', en: 'Languages', items: ['Python', 'C++', 'Java', 'JavaScript'] },
  { fr: 'Développement web', en: 'Web development', items: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js'] },
  { fr: 'Bases de données', en: 'Databases', items: ['MySQL', 'MongoDB', 'Oracle', 'SQL', 'PL/SQL'] },
  { fr: 'Data analytics', en: 'Data analytics', items: ['Microsoft Power BI', 'DAX', 'Power Query', { fr: 'Modélisation de données', en: 'Data modeling' }] },
  { fr: 'Outils', en: 'Tools', items: ['Git', 'GitHub', 'Visual Studio Code', 'Jupyter Notebook', 'MongoDB Compass'] },
];
