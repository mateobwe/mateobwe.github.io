/**
 * Education & experience, rendered as gates on a quantum-circuit wire (left → right).
 * Only facts provided by Mateo. Dates are left empty when unknown.
 * TODO(mateo): add dates and check the order (it is a best guess, see DECISIONS.md).
 */
export type JourneyStep = {
  gate: string; // label drawn inside the gate box
  kind: 'education' | 'work' | 'exchange' | 'community' | 'now';
  org: string;
  when?: string; // TODO(mateo) when empty
  en: { role: string; detail?: string };
  fr: { role: string; detail?: string };
};

export const journey: JourneyStep[] = [
  {
    gate: 'H',
    kind: 'education',
    org: 'INSA Toulouse',
    when: '2026',
    en: { role: 'Engineering degree, Computer Science & Networks', detail: 'Cloud & DevOps specialisation' },
    fr: { role: "Diplôme d'ingénieur Informatique & Réseaux", detail: 'Spécialité Cloud & DevOps' },
  },
  {
    gate: 'X',
    kind: 'work',
    org: 'Sopra Steria',
    en: { role: 'Full-stack apprenticeship', detail: 'Java · Angular · SQL' },
    fr: { role: 'Apprentissage full-stack', detail: 'Java · Angular · SQL' },
  },
  {
    gate: 'SWAP',
    kind: 'exchange',
    org: 'Universität Hamburg',
    en: { role: 'Exchange semester' },
    fr: { role: "Semestre d'échange" },
  },
  {
    gate: 'CX',
    kind: 'community',
    org: 'GEISER',
    en: { role: 'Former president', detail: 'Electronics & Computer Science dept. association, INSA Toulouse' },
    fr: { role: 'Ancien président', detail: 'Association du département Électronique & Informatique, INSA Toulouse' },
  },
  {
    gate: 'M',
    kind: 'now',
    org: 'Politecnico di Torino',
    en: { role: "Master's in Quantum Engineering", detail: 'Turin' },
    fr: { role: 'Master en Quantum Engineering', detail: 'Turin' },
  },
];
