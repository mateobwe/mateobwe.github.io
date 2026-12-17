/**
 * Education & experience, in chronological order, drawn as a two-wire quantum circuit.
 *
 *   wire 0 (studies):     H ── SWAP ── ● ── ● ────── M
 *   wire 1 (engagement):  ──── SWAP ── ⊕ ── Z ── U ──
 *
 * - `op` says what is drawn in this step's column:
 *     'gate'    a box on `wire` labelled `gate`
 *     'swap'    × on both wires, joined (an exchange)
 *     'cx'      control ● on wire 0 (INSA) and target ⊕ on wire 1
 *     'cgate'   control ● on wire 0 (INSA) and a box `gate` on wire 1
 *     'measure' a measurement box on wire 0
 * See DECISIONS.md for the meaning of each gate.
 */
type Text = { role: string; detail?: string; when: string };
export type JourneyStep = {
  org: string;
  op: 'gate' | 'swap' | 'cx' | 'cgate' | 'measure';
  wire?: 0 | 1;
  gate?: string;
  /** one or more periods (e.g. internship then apprenticeship) */
  en: Text[];
  fr: Text[];
};

export const journey: JourneyStep[] = [
  {
    org: 'INSA Toulouse',
    op: 'gate',
    wire: 0,
    gate: 'H',
    en: [{ role: 'Engineering degree in Computer Science', detail: 'Cloud & DevOps specialisation', when: '2021 – 2026' }],
    fr: [{ role: "Diplôme d'ingénieur en informatique", detail: 'Spécialité Cloud & DevOps', when: '2021 – 2026' }],
  },
  {
    org: 'Universität Hamburg',
    op: 'swap',
    en: [{ role: 'Exchange semester', when: 'Sep 2023 – Mar 2024' }],
    fr: [{ role: "Semestre d'échange", when: 'sept. 2023 – mars 2024' }],
  },
  {
    org: 'GEISER INSA',
    op: 'cx',
    en: [
      {
        role: 'President',
        detail: '30 computer science & electronics students · €30,000 annual budget · industry partnerships',
        when: 'Jan 2025 – Jan 2026',
      },
    ],
    fr: [
      {
        role: "Président de l'association",
        detail: '30 étudiants en informatique et électronique · budget annuel de 30 000 € · partenariats industriels',
        when: 'janv. 2025 – janv. 2026',
      },
    ],
  },
  {
    org: 'Forum by INSA',
    op: 'cgate',
    gate: 'Z',
    en: [{ role: 'Corporate relations lead (volunteer)', detail: '16 partner companies · 400+ participants', when: 'May 2025 – Oct 2025' }],
    fr: [{ role: 'Responsable relations entreprises (bénévole)', detail: '16 entreprises partenaires · plus de 400 participants', when: 'mai 2025 – oct. 2025' }],
  },
  {
    org: 'Sopra Steria',
    op: 'gate',
    wire: 1,
    gate: 'U',
    en: [
      { role: 'Full-stack developer intern', detail: 'Angular components · API integration', when: 'Jun 2025 – Aug 2025' },
      { role: 'Full-stack developer apprentice', detail: 'Cloud solutions · Agile', when: 'Sep 2025 – 2026' },
    ],
    fr: [
      { role: 'Stage de développeur full-stack', detail: "Composants Angular · intégration d'API", when: 'juin 2025 – août 2025' },
      { role: 'Alternance de développeur full-stack', detail: 'Solutions cloud · Agile', when: 'sept. 2025 – 2026' },
    ],
  },
  {
    org: 'Politecnico di Torino',
    op: 'measure',
    en: [{ role: "Master's in Quantum Engineering", when: '2026 – present' }],
    fr: [{ role: 'Master en Quantum Engineering', when: "2026 – aujourd'hui" }],
  },
];
