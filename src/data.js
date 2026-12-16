import threat from './assets/threat.jpg';
import daa from './assets/daa.jpg';
import cicd from './assets/cicd.jpg';
import f1 from './assets/f1.jpg';
import game from './assets/game.jpg';
import pharmacy from './assets/pharmacy.jpg';
import texture from './assets/texture.jpg';

export const site = {
  name: 'Zoraiz Afridi',
  github: 'https://github.com/zoraizafridi',
  handle: 'zoraizafridi',
  email: 'zoraizafridi47@gmail.com', // add an address here and it shows up on the contact page
  linkedin: '' // same for a LinkedIn URL
};
export { texture };

const gh = r => `${site.github}/${r}`;
export const projects = [
  { id: 'threat', group: 'Security', title: 'Network threat detection', lang: 'Java, React', img: threat, repo: gh('Network-Threat-Detection-'),
    body: 'A Java 17 service with a React client. The server owns detection, risk scoring and response planning, and the client only displays the result. It runs a web portal over HTTP and SSE, can import Zeek logs offline, and has three roles: admin, analyst and viewer. Admins inject simulated attacks and run containment.',
    tech: 'Java 17, React, TypeScript, Maven, Docker' },
  { id: 'daa', group: 'Security', title: 'Cyber incident response', lang: 'Java, React', img: daa, repo: gh('Algo-based-Cyber-Monitoring-System'),
    body: 'Built on top of the threat detection app for the CT-363 DAA course. It adds three admin pages: Kruskal reconnection, exact multiple-knapsack allocation, and a sensitivity analysis that only ever touches copies of the data. Every attack is simulated and alerts live in memory.',
    tech: 'Java 17, React, Vite, Maven' },
  { id: 'cicd', group: 'Machine learning', title: 'CI/CD failure risk', lang: 'Python', img: cicd, repo: gh('Automated-CI-CD-Pipeline-Risk-and-Failure-Classification'),
    body: 'Predicts, before a GitHub Actions run starts, whether it will fail, and maps the score to low, medium or high risk. The scikit-learn pipeline is class weighted and calibrated with Platt scaling on a time-ordered validation split. It trains on the GADFPD dataset (Faruna et al., 2026) and was the semester project for CT-378 Machine Learning.',
    tech: 'Python, scikit-learn, pandas, joblib' },
  { id: 'f1', group: 'Python', title: 'F1 Setup Doctor', lang: 'Python', img: f1, repo: gh('F1-setup-doctor'),
    body: 'An expert system for Formula 1 handling problems. You pick a symptom such as understeer in a slow corner, answer a few questions, and 80 rules with certainty factors return ranked setup changes, each with the reason it fired. It has nine circuit presets, six ready-made scenarios and a top-down SVG car that lights up the affected parts.',
    tech: 'Python, Streamlit, SVG' },
  { id: 'game', group: 'C and C++', title: 'Tower-defense engine', lang: 'C++', img: game, repo: gh('Game'),
    body: 'A modular tower-defense game engine in C++ with SFML, organised as an entity component system. Separate systems handle animation, collisions, AI, pathfinding, rendering and events. Vectors, hash maps, priority queues and object pools keep the gameplay logic fast.',
    tech: 'C++, SFML, ECS' },
  { id: 'pharmacy', group: 'C and C++', title: 'Pharmacy management', lang: 'C++', img: pharmacy, repo: gh('Pharmacy-Management-System'),
    body: 'A C++ program for running a pharmacy: inventory tracking, billing, and role-based access for cashiers and pharmacists. The design is object oriented and the data is stored as JSON.',
    tech: 'C++, JSON' },
  { id: 'typing', group: 'C and C++', title: 'Typing speed tester', lang: 'C', img: texture, repo: gh('Typing-Speed-tester'),
    body: 'A console program in C that picks random sentences from a file, times you, scores accuracy and keeps a leaderboard.',
    tech: 'C' }
];

export const repos = [
  ['Automated-CI-CD-Pipeline-Risk-and-Failure-Classification', 'Failure risk model for GitHub Actions runs', '2026-11'],
  ['Algo-based-Cyber-Monitoring-System', 'CT-363 DAA project in Java and React', '2026-11'],
  ['Network-Threat-Detection-', 'Java service with a React client', '2026-11'],
  ['F1-setup-doctor', 'Rule-based F1 setup diagnosis', '2026-11'],
  ['data-science', 'Data science work in Python', '2026-07'],
  ['ghost_kitchen', 'Python project', '2026-05'],
  ['Game', 'C++ tower-defense engine', '2025-11'],
  ['Pharmacy-Management-System', 'C++ pharmacy operations', '2025-08'],
  ['Typing-Speed-tester', 'Console typing test in C', '2025-04']
].map(([name, description, date]) => ({ name, title: name, description, meta: date, url: gh(name) }));

export const unwritten = ['data-science', 'ghost_kitchen'];
