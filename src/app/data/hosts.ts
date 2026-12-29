import type { Host } from '../models/host';

// PLACEHOLDER: stances, bios and viewpoints were written for this build and are not statements by
// the hosts. Have Κυριάκος and Θοδωρής replace them before launch.
// Both hosts list the same topics in the same order, so the cards can be read side by side.
export const HOSTS: readonly Host[] = [
  {
    name: 'Κυριάκος',
    monogram: 'Κ',
    stance: 'Ρισκάρισε και διόρθωσε στην πορεία',
    bio: 'Software engineer. Βλέπει την καριέρα σαν κάτι που αλλάζεις πριν σε αλλάξει εκείνη.',
    viewpoints: [
      { topic: 'Comfort Zone', view: 'Αν νιώθεις άνετα για καιρό, κάτι χάνεις.' },
      { topic: 'Estimations', view: 'Δώσε ένα εύρος και ξεκίνα.' },
      { topic: 'AI στη δουλειά', view: 'Χρησιμοποίησέ το παντού και μάθε τα όριά του.' },
    ],
  },
  {
    name: 'Θοδωρής',
    monogram: 'Θ',
    stance: 'Χτίσε γερά και μετά τρέξε',
    bio: 'Software engineer. Πιστεύει ότι η καλή καριέρα, όπως και ο καλός κώδικας, θέλει χρόνο.',
    viewpoints: [
      { topic: 'Comfort Zone', view: 'Η σταθερότητα δεν είναι αποτυχία.' },
      { topic: 'Estimations', view: 'Πρώτα κατάλαβε το πρόβλημα, μετά πες νούμερο.' },
      { topic: 'AI στη δουλειά', view: 'Αν δεν μπορείς να το εξηγήσεις, μην το κάνεις merge.' },
    ],
  },
];
