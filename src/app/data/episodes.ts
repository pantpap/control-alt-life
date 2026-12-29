import type { Episode, EpisodeCategory } from '../models/episode';

export const CATEGORY_LABELS: Record<EpisodeCategory, string> = {
  career: 'Καριέρα',
  ai: 'AI & Tech',
  burnout: 'Burnout & Ψυχολογία',
  freelancing: 'Freelancing',
};

// PLACEHOLDER: only the titles marked "real title" come from the show. Every other title, and all
// descriptions, numbers, categories, tags, dates and durations, must be replaced before launch.
// Newest first.
export const EPISODES: readonly Episode[] = [
  {
    id: 'escape-apo-ton-mistho',
    number: 6,
    title: 'Ctrl + Alt + Escape από τον κλασικό μισθό (ft. Παντελής Παπασάββας)', // real title
    description:
      'Τι αφήνεις πίσω όταν φεύγεις από τη μισθωτή εργασία και τι δεν σου λέει κανείς για τον πρώτο χρόνο.',
    category: 'freelancing',
    tags: ['Freelancing vs Μισθωτή Εργασία'],
    guest: 'Παντελής Παπασάββας',
    publishedAt: '2026-12-22',
    durationSeconds: 2535,
  },
  {
    id: 'despotikoi-experts',
    number: 5,
    title: 'Οι δεσποτικοί experts, asset ή το μεγαλύτερο bottleneck;', // real title
    description:
      'Όλοι περιμένουν το δικό του review. Πότε η εξειδίκευση βοηθά την ομάδα και πότε την κρατάει όμηρο;',
    category: 'career',
    tags: ['Team Dynamics', 'Code Reviews', 'Knowledge Sharing'],
    publishedAt: '2026-12-08',
    durationSeconds: 2290,
  },
  {
    id: 'comfort-zone',
    number: 4,
    title: 'Comfort Zone: Φυγή ή Παγίδα;', // real title
    description:
      'Ξέρεις το codebase απ’ έξω και κανείς δεν σε πιέζει. Είναι ηρεμία ή έχεις σταματήσει να εξελίσσεσαι;',
    category: 'burnout',
    tags: ['Comfort Zone', 'Εξέλιξη'],
    publishedAt: '2026-11-24',
    durationSeconds: 1985,
  },
  {
    id: 'ai-sti-douleia',
    number: 3,
    title: 'Το έγραψε το AI. Ποιος κάνει το review;',
    description:
      'Γράφουμε κώδικα πιο γρήγορα από όσο προλαβαίνουμε να τον καταλάβουμε. Ποιος έχει την ευθύνη όταν σπάσει;',
    category: 'ai',
    tags: ['AI στη δουλειά', 'Code Reviews'],
    publishedAt: '2026-11-10',
    durationSeconds: 2120,
  },
  {
    id: 'estimations',
    number: 2,
    title: 'Estimations: «Δύο μέρες δουλειά» και άλλα παραμύθια',
    description:
      'Γιατί πέφτουμε πάντα έξω, ποιος μετατρέπει την εκτίμηση σε δέσμευση και τι μπορείς να απαντήσεις.',
    category: 'career',
    tags: ['Estimations', 'Team Dynamics'],
    publishedAt: '2026-10-27',
    durationSeconds: 1740,
  },
  {
    id: 'burnout',
    number: 1,
    title: 'Burnout: Όταν το laptop κλείνει αλλά το κεφάλι όχι',
    description:
      'Πώς ξεχωρίζεις την κούραση από την εξουθένωση, και γιατί δύο εβδομάδες άδεια συχνά δεν αρκούν.',
    category: 'burnout',
    tags: ['Burnout', 'Όρια'],
    publishedAt: '2026-10-13',
    durationSeconds: 2650,
  },
];

export const LATEST_EPISODE: Episode = EPISODES.reduce((latest, episode) =>
  episode.publishedAt > latest.publishedAt ? episode : latest,
);
