// Pour ajouter un projet : copiez un bloc { ... } et changez les textes.
// shot  : nom du fichier image à déposer dans src/assets/personal/ (sans l'extension).
// folder, shots, phones : captures .webp dans public/projects/<folder>/.
// todo  : ce qui manque encore. Videz la liste quand c'est complété.
// draft : true = le projet est caché quand SHOW_PLACEHOLDERS vaut false.
export const projects = [
  {
    id: 'olive', name: 'OliveConnect', featured: true,
    kind: { fr: 'Projet académique en équipe, ISIMS, décembre 2026', en: 'Academic team project, ISIMS, December 2026' },
    text: { fr: "Une plateforme web qui aide une coopérative oléicole de Sfax à gérer sa récolte, de la déclaration de l'agriculteur jusqu'à la réception au pressoir.", en: "A web platform that helps an olive cooperative in Sfax manage its harvest, from the farmer's declaration to the reception at the olive mill." },
    // Images dans public/projects/oliveconnect/<file>.webp ; la première est la grande.
    folder: 'oliveconnect',
    shots: [
      { file: 'accueil', fr: 'Accueil', en: 'Home page' },
      { file: 'tableau-de-bord', fr: 'Tableau de bord', en: 'Dashboard' },
      { file: 'carte-vergers', fr: 'Carte des vergers', en: 'Orchard map' },
      { file: 'declarer-recolte', fr: 'Déclaration de récolte', en: 'Harvest declaration' },
      { file: 'alertes', fr: 'Alertes', en: 'Alerts' },
      { file: 'pressoir', fr: 'Espace du pressoir', en: 'Mill manager space' },
    ],
    stats: [
      { n: '6', fr: 'espaces selon le rôle', en: 'role-based spaces' },
      { n: '11', fr: 'schémas XSD tirés du diagramme de classes', en: 'XSD schemas from the class diagram' },
      { n: '506', fr: 'tests automatisés', en: 'automated tests' },
    ],
    design: {
      text: { fr: "Avant de coder, nous avons modélisé tout le système en UML avec Enterprise Architect, en suivant le Processus Unifié. Notre rapport de 88 pages va de l'étude de l'existant jusqu'aux tests, avec un chapitre entier sur le passage des classes UML aux schémas XML.", en: 'Before coding, we modeled the whole system in UML with Enterprise Architect, following the Unified Process. Our 88-page report goes from the study of the existing process to testing, with a full chapter on turning UML classes into XML schemas. The report and diagrams are in French.' },
      diagrams: [
        { file: 'uml/classes', fr: 'Diagramme de classes : vergers', en: 'Class diagram: orchards' },
        { file: 'uml/sequence', fr: 'Diagramme de séquence : déclarer une récolte', en: 'Sequence diagram: declare a harvest' },
        { file: 'uml/activite', fr: "Diagramme d'activité : planifier une tournée", en: 'Activity diagram: plan a collection round' },
        { file: 'uml/deploiement', fr: 'Diagramme de déploiement', en: 'Deployment diagram' },
      ],
      report: 'oliveconnect-rapport-de-conception.pdf', // dans public/reports/
    },
    team: 'Chaima Aguil, Tasnim Manaa, Ameni Rourou',
    problem: { fr: "Pendant la récolte, la coopérative doit coordonner les agriculteurs, les tournées de collecte, le matériel et un pressoir, souvent avec du papier et des appels téléphoniques.", en: 'During harvest season, a cooperative has to coordinate farmers, collection rounds, equipment and an olive mill, often with paper and phone calls.' },
    solution: { fr: "Un seul système partagé, où chacun a un espace adapté à son rôle : agriculteur, responsable de la coopérative, responsable logistique, chef d'équipe, responsable du pressoir et administrateur.", en: 'One shared system where each user has a space adapted to their role: farmer, cooperative manager, logistics manager, team leader, mill manager and administrator.' },
    features: {
      fr: ['Déclaration et validation des récoltes en ligne', 'Planification des tournées, avec ouvriers, tracteurs et remorques', "Suivi sur le terrain pour les chefs d'équipe", 'Carte des vergers et alertes', 'Import de données simulées de météo et de maturité', 'Suivi des réceptions au pressoir', 'Tableau de bord, notifications et accès selon le rôle'],
      en: ['Online harvest declaration and validation', 'Planning of collection rounds, with workers, tractors and trailers', 'Field tracking for team leaders', 'Orchard map and alerts', 'Import of simulated weather and maturity data', 'Reception tracking at the olive mill', 'Dashboard, notifications and role-based access'],
    },
    learned: { fr: "Le plus difficile a été de garder cohérents le modèle UML, les schémas XML, les objets Java et les données enregistrées. J'y ai appris l'importance de concevoir un système avant de le coder.", en: 'The hardest part was keeping the UML model, the XML schemas, the Java objects and the stored data consistent. It taught me the value of designing a system before coding it.' },
    tech: ['Java 25', 'Jakarta Servlets', 'JAXB', 'XML / XSD', 'XQuery', 'BaseX', { fr: 'API REST (XML)', en: 'REST API (XML)' }, 'Tomcat 11', 'Maven', 'JUnit', 'UML (Enterprise Architect)', 'Postman', 'Git'],
    role: null, github: 'https://github.com/Tasnim-Manaa/OliveConnect', demo: '',
    todo: null,
  },
  {
    id: 'planner', name: 'Planner 2027', featured: true,
    kind: { fr: 'Projet personnel', en: 'Personal project' },
    text: { fr: 'Une application web de productivité, née de mon planner papier.', en: 'A productivity web app that grew out of my paper planner.' },
    steps: { fr: ['Mon planner papier', 'Deux logements, deux appareils', 'Une application sur PC et téléphone'], en: ['My paper planner', 'Two homes, two devices', 'One app on PC and phone'] },
    folder: 'planner-2027',
    shots: [
      { file: 'pc-accueil', fr: 'Accueil', en: 'Home' },
      { file: 'pc-jour', fr: 'Ma journée', en: 'My day' },
      { file: 'pc-semaine', fr: 'Ma semaine', en: 'My week' },
      { file: 'pc-mois', fr: 'Calendrier du mois', en: 'Monthly calendar' },
      { file: 'pc-habitudes', fr: 'Habitudes', en: 'Habits' },
      { file: 'pc-objectifs', fr: 'Objectifs', en: 'Goals' },
      { file: 'pc-coach', fr: 'Coach', en: 'Coach' },
      { file: 'pc-vision', fr: 'Vision board', en: 'Vision board' },
      { file: 'pc-prieres', fr: 'Suivi des prières', en: 'Prayer tracker' },
    ],
    phones: [
      { file: 'tel-accueil', fr: 'Accueil sur téléphone', en: 'Home on phone' },
      { file: 'tel-jour', fr: 'Ma journée sur téléphone', en: 'My day on phone' },
      { file: 'tel-habitudes', fr: 'Habitudes sur téléphone', en: 'Habits on phone' },
      { file: 'tel-coach', fr: 'Coach sur téléphone', en: 'Coach on phone' },
    ],
    note: { fr: 'Captures de la version de démo, avec des données inventées et des réponses du coach écrites à l’avance.', en: 'Screenshots of the demo version, with made-up data and pre-written coach replies. The app is in French.' },
    problem: { fr: "Je me déplace souvent entre la maison de mes parents et mon logement étudiant. Un planner papier ne me suit pas partout.", en: "I often move between my parents' home and my student accommodation. A paper planner can't follow me everywhere." },
    solution: { fr: "Un planner personnalisé, accessible depuis le PC et le téléphone, avec une navigation adaptée à chaque écran.", en: 'A personalized planner, available on both PC and phone, with navigation adapted to each screen.' },
    role: { fr: "L'idée de départ, tirée de mon propre planner, et une interface pensée pour mon organisation.", en: 'The original idea, taken from my own planner, and an interface designed around how I organize myself.' },
    features: {
      fr: ['Planning du jour, de la semaine et du mois, avec un top 3', "Suivi des habitudes, du sommeil, de l'humeur et des prières", 'Objectifs découpés en étapes, avec un pourcentage calculé automatiquement', 'Vision board, export et import des données', 'Sauvegarde automatique, mode hors ligne et synchronisation entre PC et téléphone', 'Assistant IA facultatif : trois petites étapes proposées, ou un coach pour un objectif choisi'],
      en: ['Daily, weekly and monthly planning, with a top 3', 'Habit, sleep, mood and prayer tracking', 'Goals split into steps, with an automatically calculated percentage', 'Vision board, data export and import', 'Autosave, offline mode and sync between PC and phone', 'Optional AI assistant: three small suggested steps, or a coach for a chosen goal'],
    },
    highlights: {
      fr: ["Règles Firestore fermées par défaut : un seul compte autorisé, limité à ses propres données", "IA désactivée par défaut : seuls l'objectif choisi, ses étapes et la question sont envoyés", "Aucune clé Gemini dans le code, et des appels protégés par App Check", 'Tests Playwright sur PC et téléphone, plus des tests dédiés aux règles Firestore et aux données envoyées à l’IA', 'Une démo séparée, qui ne charge pas Firebase et n’enregistre rien'],
      en: ['Firestore rules closed by default: a single authorized account, limited to its own data', 'AI off by default: only the chosen goal, its steps and the question are sent', 'No Gemini key in the code, and calls protected by App Check', 'Playwright tests on PC and phone, plus dedicated tests for the Firestore rules and the data sent to the AI', 'A separate demo that does not load Firebase and saves nothing'],
    },
    tech: ['React 19', 'TypeScript', 'Vite', 'PWA (Workbox)', 'Firebase Authentication', 'Cloud Firestore', 'Firebase Hosting', 'Firebase AI Logic (Gemini)', 'App Check', 'Playwright'],
    github: '', // le dépôt est privé : mettez 'https://github.com/Tasnim-Manaa/planner-2027' une fois rendu public
    demo: 'https://planner-2027-e2bf9.web.app/demo/accueil',
    todo: null,
  },
  {
    id: 'powerbi', name: 'Flights Delay Analysis', featured: true,
    kind: { fr: 'Projet Power BI, formation Data Analytics, GoMyCode', en: 'Power BI project, Data Analytics training, GoMyCode' },
    text: { fr: 'Un tableau de bord interactif pour comprendre les retards de vols, par mois, aéroport et compagnie.', en: 'An interactive dashboard to understand flight delays by month, airport and airline.' },
    steps: { fr: ['Préparer et nettoyer', 'Modéliser', 'Calculer en DAX', 'Visualiser'], en: ['Prepare and clean', 'Model', 'Calculate with DAX', 'Visualize'] },
    folder: 'flights-delay',
    shots: [
      { file: 'overview', fr: "Vue d'ensemble", en: 'Overview' },
      { file: 'destination', fr: 'Destinations', en: 'Destinations' },
      { file: 'origin', fr: 'Origines', en: 'Origins' },
      { file: 'delay', fr: 'Retards', en: 'Delays' },
    ],
    stats: [
      { n: { fr: '7,21 M', en: '7.21M' }, fr: 'de vols analysés', en: 'flights analyzed' },
      { n: { fr: '34,88 %', en: '34.88%' }, fr: 'de vols en retard', en: 'of flights were late' },
      { n: '4', fr: 'pages reliées par un menu', en: 'pages linked by a menu' },
    ],
    problem: { fr: 'Avec des millions de vols, on ne voit pas facilement quand, où et avec quelles compagnies les retards sont les plus forts.', en: 'With millions of flights, it is hard to see when, where and with which airlines delays are highest.' },
    solution: { fr: "Un rapport de 4 pages, filtrable par mois, origine, destination et compagnie. Il montre par exemple que le retard moyen à l'arrivée est le plus élevé en août et le plus bas en mars.", en: 'A 4-page report, filterable by month, origin, destination and airline. It shows, for example, that the average arrival delay is highest in August and lowest in March.' },
    role: { fr: 'Préparation, nettoyage et transformation des données avec Power Query, modélisation, mesures DAX et tableaux de bord interactifs.', en: 'Data preparation, cleaning and transformation with Power Query, data modeling, DAX measures and interactive dashboards.' },
    features: {
      fr: ['Indicateurs clés : nombre de vols, retards moyens au départ et à l’arrivée', 'Répartition des vols par compagnie', 'Évolution du retard moyen mois par mois', 'Tableaux de synthèse par aéroport de départ et de destination', 'Comparaison des vols à l’heure et en retard', 'Retard à l’arrivée selon la distance et la compagnie'],
      en: ['Key figures: number of flights, average departure and arrival delays', 'Share of flights by airline', 'Average delay month by month', 'Summary tables by origin and destination airport', 'On-time and late flights compared', 'Arrival delay by distance and airline'],
    },
    tech: ['Power BI', 'Power Query', 'DAX', { fr: 'Modélisation de données', en: 'Data modeling' }], github: '', demo: '',
    todo: null,
  },
  {
    id: 'runit', name: 'RUN-IT', cover: 'truck', folder: 'run-it', image: { file: 'accueil', fr: "page d'accueil", en: 'home page' },
    kind: { fr: 'Stage, 15 juillet – 31 août 2026', en: 'Internship, July 15 – August 31, 2026' },
    text: { fr: "Un site de calcul des frais d'expédition pour une entreprise d'expositions internationales.", en: 'A shipping cost calculation website for an international exhibition company.' },
    formula: { fr: ['Poids (kg)', 'Prix par kg', "Coût d'expédition"], en: ['Weight (kg)', 'Price per kg', 'Shipping cost'] },
    problem: { fr: "L'entreprise avait besoin de calculer le coût de transport de ses envois.", en: 'The company needed to calculate the transport cost of its shipments.' },
    solution: { fr: "On indique le trajet, le moyen de transport et le poids de chaque produit. Le site multiplie le poids par le prix de transport applicable au kilogramme, puis affiche le prix total et le délai.", en: 'Users enter the route, the means of transport and the weight of each product. The website multiplies the weight by the applicable transport price per kilogram, then shows the total price and delivery time.' },
    role: { fr: "J'ai développé le frontend, le backend, la logique de calcul et l'intégration de la base de données. Un autre membre de l'équipe a travaillé sur la base des prix d'export.", en: 'I developed the frontend, the backend, the calculation logic and the database integration. Another team member worked on the export-price database.' },
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'], github: '', demo: '',
    note: { fr: "Le code et le reste du site sont privés : ils appartiennent à l'entreprise.", en: 'The code and the rest of the website are private: they belong to the company.' },
    todo: null,
  },
];
