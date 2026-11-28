import type { ReactNode } from "react";

const LINKEDIN = "https://linkedin.com/in/cedric-kaze-ngangue-803955243";
const GITHUB = "https://github.com/ced08stark";

const A = ({ href }: { href: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {href.replace(/^https:\/\//, "")}
  </a>
);

type Job = { title: string; meta: ReactNode; points: ReactNode[] };
type Degree = { title: string; meta: string };
type Cv = {
  title: string;
  location: string;
  status: string;
  h: { profile: string; skills: string; xp: string; edu: string };
  profile: ReactNode;
  skills: [string, string][];
  jobs: Job[];
  degrees: Degree[];
};

const FR: Cv = {
  title: "Développeur full-stack senior — TypeScript, React, Node.js · 30 000+ utilisateurs en production",
  location: "Montréal (Québec)",
  status: "Résident permanent du Canada · Disponible immédiatement · Français courant, anglais intermédiaire",
  h: { profile: "Profil", skills: "Compétences", xp: "Expérience professionnelle", edu: "Formation" },
  profile: (
    <>
      J’ai construit Objectif Canada à partir de zéro, jusqu’à <b>plus de 27 000 utilisateurs</b>, et la croissance accélère encore (+57 % d’inscriptions en 2026). J’ai aussi développé le backend de <b>k-tika</b>, un écosystème de jeux en temps réel où tous les jeux partagent un même porte-monnaie électronique. J’ai fait tout le chemin : l’API, les applications mobiles, les paiements dans 22 pays, la correction par IA et les serveurs qui tournent 24 h/24. En 5 ans de full-stack, j’ai aussi encadré des stagiaires et coordonné des développeurs.
    </>
  ),
  skills: [
    ["Principal", "TypeScript, JavaScript, React, Next.js, Node.js, NestJS, Express, React Native (Expo)"],
    ["API et données", "API REST, WebSocket (Socket.IO), MongoDB, Prisma, Redis, SQL, Swagger/OpenAPI"],
    ["DevOps", "Docker, CI/CD (GitHub Actions), AWS (S3, CloudFront), DigitalOcean, Hetzner, Coolify, serveurs Linux, tests automatisés"],
    ["Aussi", "Laravel (PHP), intégration d’IA (OpenAI, Gemini, DeepSeek, Whisper), paiements mobile money, LDAP, Ethereum"],
  ],
  jobs: [
    {
      title: "Développeur full-stack senior — Objectif Canada (freelance), puis associé de High Reference SARL",
      meta: (
        <>
          Nov. 2023 – nov. 2026 · Douala, Cameroun (à distance) · temps partiel, en parallèle de mon CDI
          <br />
          J’ai créé Objectif Canada en freelance ; le projet a mené à la création de High Reference SARL (févr. 2025), qui m’a retenu pour faire évoluer la plateforme.
        </>
      ),
      points: [
        <>Fait passer <b>Objectif Canada de 0 à plus de 27 000 utilisateurs en 3 ans</b> (+57 % d’inscriptions en 2026), en créant la plateforme, puis son API et son tableau de bord d’administration (Next.js, Node.js, MongoDB) : <A href="https://objectifcanada-tcf.com" /></>,
        <>Servi <b>plus de 2 000 joueurs en temps réel</b> et lancé un deuxième jeu <b>sans réécrire les comptes ni les paiements</b>, en développant le backend de l’écosystème k-tika : porte-monnaie électronique unique partagé par tous les jeux, API NestJS commune (monorepo), Socket.IO et Redis : <A href="https://k-tika.com" /></>,
        <>Coordonné <b>2 développeurs</b> sur le tableau de bord d’administration, en répartissant les modules et en validant leur intégration, en sprints de 2 semaines</>,
        <>Réduit le délai de correction des examens de <b>12 à 24 h à quelques minutes</b>, en construisant un pipeline de correction par IA de l’écrit et de l’oral, avec bascule automatique entre 3 fournisseurs (OpenAI, Gemini, DeepSeek) et relecture humaine</>,
        <>Ramené chaque déploiement de <b>30 min, avec risque d’erreurs en production, à moins de 5 min automatisées</b>, en validant chaque version dans GitHub Actions avant de déployer l’image Docker sur Coolify</>,
        <><b>Aucune panne de plus d’une heure en 2026</b> sur 3 serveurs de production (AWS, DigitalOcean, Hetzner), en administrant l’infrastructure et en prévoyant des serveurs de secours</>,
        <>Ouvert les paiements à <b>22 pays africains</b> en intégrant 3 fournisseurs de mobile money (Campay, Swychr, PawaPay), avec requêtes signées et webhooks idempotents qui empêchent toute double activation d’abonnement</>,
        <>Atteint <b>plus de 5 000 installations Android</b> en publiant les applications Android et iOS (React Native, Expo), avec mode hors ligne chiffré et mises à jour OTA sans repasser par les boutiques d’applications</>,
      ],
    },
    {
      title: "Développeur full-stack (titre officiel : technicien en développement des applications) — E-Workspace",
      meta: (
        <>
          Sept. 2022 – oct. 2026 · Douala, Cameroun · temps plein (CDI)
          <br />
          Entreprise de services numériques : développement web et mobile, archivage numérique (GED)
        </>
      ),
      points: [
        <>Encadré <b>2 stagiaires</b> de licence professionnelle en génie logiciel <b>jusqu’à la soutenance</b> de leur projet de fin d’études, en les guidant sur la conception et le code</>,
        <>Obtenu <b>17/20 au mémoire de master</b> en livrant une application de certification de diplômes sur la blockchain Ethereum (Next.js, Laravel), qui permet à n’importe qui de vérifier l’authenticité d’un diplôme</>,
        <>Déployé et administré <b>2 applications en production</b> (carte de fidélité et Loko, application de covoiturage), en mettant en place serveurs VPS, Docker et CI/CD, avec environnements de développement, de test et de production</>,
        <>Conduit un programme de fidélisation jusqu’à sa <b>phase pilote auprès de supermarchés</b>, en développant son API et son interface d’administration en TypeScript (porte-monnaie électronique, points, code QR)</>,
        <>Mis en place <b>en 2 mois</b> la GED Open Bee chez un client, le bureau Carte Rose chargé des assurances en Afrique centrale, de l’installation à la configuration</>,
      ],
    },
    {
      title: "Développeur full-stack junior (stage) — E-Workspace",
      meta: "Sept. 2021 – août 2022 · Douala, Cameroun",
      points: [
        <>Relié <b>tous les employés et toutes les applications internes</b> à un accès unique, en développant un gestionnaire d’applications sur l’annuaire LDAP de l’entreprise (React, Laravel), avec gestion des droits par utilisateur et par groupe</>,
      ],
    },
  ],
  degrees: [
    { title: "Master professionnel, Systèmes d’information et génie logiciel — Université de Dschang, Cameroun", meta: "2023 – 2025 · Mention Bien · Mémoire noté 17/20 · Cours du soir, en parallèle de l’emploi" },
    { title: "Licence professionnelle, Génie informatique — IUT Fotso Victor, Université de Dschang, Cameroun", meta: "2022 – 2023 · Équivalence canadienne : baccalauréat de 4 ans (WES, 2024) · Cours du soir" },
    { title: "DEC, Programmation et applications mobiles — Collège communautaire du Nouveau-Brunswick (suivi à Douala)", meta: "2020 – 2022" },
  ],
};

const EN: Cv = {
  title: "Senior Full-Stack Developer — TypeScript, React, Node.js · 30,000+ users in production",
  location: "Montréal, Québec",
  status: "Canadian permanent resident · Available immediately · Fluent French, intermediate English",
  h: { profile: "Profile", skills: "Skills", xp: "Professional experience", edu: "Education" },
  profile: (
    <>
      I built Objectif Canada from zero to <b>27,000+ users</b>, and growth is still accelerating (+57% sign-ups in 2026). I also built the backend of <b>k-tika</b>, a real-time gaming ecosystem where every game shares a single e-wallet. I’ve covered the whole path: the API, the mobile apps, mobile money payments in 22 countries, AI grading, and servers that run 24/7. Over 5 years of full-stack work, I’ve also mentored interns and coordinated developers.
    </>
  ),
  skills: [
    ["Core", "TypeScript, JavaScript, React, Next.js, Node.js, NestJS, Express, React Native (Expo)"],
    ["APIs and data", "REST APIs, WebSocket (Socket.IO), MongoDB, Prisma, Redis, SQL, Swagger/OpenAPI"],
    ["DevOps", "Docker, CI/CD (GitHub Actions), AWS (S3, CloudFront), DigitalOcean, Hetzner, Coolify, Linux servers, automated testing"],
    ["Also", "Laravel (PHP), AI integration (OpenAI, Gemini, DeepSeek, Whisper), mobile money payments, LDAP, Ethereum"],
  ],
  jobs: [
    {
      title: "Senior Full-Stack Developer — Objectif Canada (freelance), then Partner at High Reference SARL",
      meta: (
        <>
          Nov 2023 – Nov 2026 · Douala, Cameroon (remote) · part-time, alongside my full-time job
          <br />
          I built Objectif Canada as a freelancer; the project led to the founding of High Reference SARL (Feb 2025), which kept me on to grow the platform.
        </>
      ),
      points: [
        <>Grew <b>Objectif Canada from 0 to 27,000+ users in 3 years</b> (+57% sign-ups in 2026) by building the platform, then its API and admin dashboard (Next.js, Node.js, MongoDB): <A href="https://objectifcanada-tcf.com" /></>,
        <>Served <b>2,000+ real-time players</b> and launched a second game <b>without rewriting accounts or payments</b> by building the backend of the k-tika ecosystem: one e-wallet shared by every game, a shared NestJS API (monorepo), Socket.IO and Redis: <A href="https://k-tika.com" /></>,
        <>Coordinated <b>2 developers</b> on admin dashboard modules by splitting the modules and validating their integration, in 2-week sprints</>,
        <>Reduced exam grading time from <b>12–24 h to a few minutes</b> by building an AI grading pipeline for writing and speaking, with automatic fallback across 3 providers (OpenAI, Gemini, DeepSeek) and human review</>,
        <>Cut each deployment from <b>30 min, with a risk of production errors, to under 5 min</b>, automated and safe, by validating every release in GitHub Actions before deploying the Docker image on Coolify</>,
        <><b>No outage longer than one hour in 2026</b> across 3 production servers (AWS, DigitalOcean, Hetzner), by running the infrastructure and planning backup servers</>,
        <>Opened payments to <b>22 African countries</b> by integrating 3 mobile money providers (Campay, Swychr, PawaPay), with signed requests and idempotent webhooks that prevent any double subscription activation</>,
        <>Reached <b>5,000+ Android installs</b> by shipping the Android and iOS apps (React Native, Expo), with encrypted offline mode and OTA updates that skip store review</>,
      ],
    },
    {
      title: "Full-Stack Developer (official title: Application Development Technician) — E-Workspace",
      meta: (
        <>
          Sep 2022 – Oct 2026 · Douala, Cameroon · full-time (permanent)
          <br />
          Digital services company: web and mobile development, document management (EDMS)
        </>
      ),
      points: [
        <>Mentored <b>2 interns</b> from a software engineering bachelor’s program <b>through their final project defence</b>, guiding them on design and code</>,
        <>Earned <b>17/20 on my master’s thesis</b> by delivering a diploma certification app on the Ethereum blockchain (Next.js, Laravel) that lets anyone verify a diploma is authentic</>,
        <>Deployed and ran <b>2 production applications</b> (a loyalty card app and Loko, a carpooling app) by setting up VPS servers, Docker and CI/CD, with development, test and production environments</>,
        <>Brought a loyalty program to a <b>pilot phase with supermarkets</b> by building its API and admin interface in TypeScript (e-wallet, points, QR code)</>,
        <>Rolled out the Open Bee EDMS <b>in 2 months</b> for a client, the Carte Rose office that manages insurance in Central Africa, from installation to configuration</>,
      ],
    },
    {
      title: "Junior Full-Stack Developer (internship) — E-Workspace",
      meta: "Sep 2021 – Aug 2022 · Douala, Cameroon",
      points: [
        <>Connected <b>every employee and every internal application</b> to a single sign-in by building an app manager on the company’s LDAP directory (React, Laravel), with access rights by user and group</>,
      ],
    },
  ],
  degrees: [
    { title: "Professional Master’s, Information Systems and Software Engineering — University of Dschang, Cameroon", meta: "2023 – 2025 · Honours · Thesis graded 17/20 · Evening classes, alongside full-time work" },
    { title: "Professional Bachelor’s (Licence), Computer Engineering — IUT Fotso Victor, University of Dschang, Cameroon", meta: "2022 – 2023 · Canadian equivalency: four-year bachelor’s degree (WES, 2024) · Evening classes" },
    { title: "College Diploma (DEC), Programming and Mobile Applications — Community College of New Brunswick (completed in Douala)", meta: "2020 – 2022" },
  ],
};

function CvBody({ cv, lang }: { cv: Cv; lang: "fr" | "en" }) {
  const colon = lang === "fr" ? " :" : ":";
  return (
    <div className={lang}>
      <header className="cv-head">
        <h2>CÉDRIC KAZE NGANGUE</h2>
        <p className="cv-title">{cv.title}</p>
        <p className="cv-contact">
          {cv.location} · cedricngangue08@gmail.com · +1 438-402-4380 · <A href={LINKEDIN} /> · <A href={GITHUB} />
        </p>
        <p className="cv-status">{cv.status}</p>
      </header>

      <h3>{cv.h.profile}</h3>
      <p>{cv.profile}</p>

      <h3>{cv.h.skills}</h3>
      <ul>
        {cv.skills.map(([k, v]) => (
          <li key={k}>
            <b>
              {k}
              {colon}
            </b>{" "}
            {v}
          </li>
        ))}
      </ul>

      <h3>{cv.h.xp}</h3>
      {cv.jobs.map((j) => (
        <div key={j.title}>
          <h4>{j.title}</h4>
          <p className="cv-meta">{j.meta}</p>
          <ul>
            {j.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </div>
      ))}

      <h3>{cv.h.edu}</h3>
      {cv.degrees.map((d) => (
        <div key={d.title}>
          <h4>{d.title}</h4>
          <p className="cv-meta">{d.meta}</p>
        </div>
      ))}
    </div>
  );
}

export default function CvContent() {
  return (
    <>
      <CvBody cv={FR} lang="fr" />
      <CvBody cv={EN} lang="en" />
    </>
  );
}
