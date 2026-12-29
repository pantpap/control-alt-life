export interface Topic {
  readonly name: string;
  readonly question: string;
}

export const TOPICS: readonly Topic[] = [
  { name: 'Burnout', question: 'Πότε η κούραση παύει να είναι απλή κούραση;' },
  { name: 'Code Reviews', question: 'Βελτιώνουμε τον κώδικα ή προστατεύουμε το εγώ μας;' },
  { name: 'Estimations', question: 'Γιατί η εκτίμηση γίνεται πάντα deadline;' },
  { name: 'AI στη δουλειά', question: 'Τι κερδίζουμε και τι σταματάμε να μαθαίνουμε;' },
  { name: 'Team Dynamics', question: 'Τι κάνεις όταν το bug δεν είναι στον κώδικα;' },
  { name: 'Comfort Zone', question: 'Ηρεμία που κέρδισες ή στασιμότητα;' },
  { name: 'Knowledge Sharing', question: 'Τι γίνεται όταν όλα τα ξέρει ένας;' },
  {
    name: 'Freelancing vs Μισθωτή Εργασία',
    question: 'Πόσο κοστίζει η ελευθερία και πόσο η σιγουριά;',
  },
];
