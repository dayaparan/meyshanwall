import type {
  ActivityCandidate,
  AtlasLensContent,
  ConceptNode,
} from "./learning-model";

export const activityCandidates: ActivityCandidate[] = [
  {
    id: "cardiac-cycle",
    title: "Cardiac cycle: pressure and valve events",
    kind: "lesson",
    durationMinutes: 8,
    dueUrgency: 0.72,
    syllabusUrgency: 1,
    weakness: 0.55,
    curriculumWeight: 0.92,
    interleavingValue: 0.2,
  },
  {
    id: "due-cards",
    title: "Twelve cardiovascular recall cards",
    kind: "recall",
    durationMinutes: 5,
    dueUrgency: 1,
    syllabusUrgency: 0.55,
    weakness: 0.68,
    curriculumWeight: 0.82,
    interleavingValue: 0.15,
  },
  {
    id: "valvular-questions",
    title: "Five valvular disease questions",
    kind: "question",
    durationMinutes: 7,
    dueUrgency: 0.58,
    syllabusUrgency: 0.88,
    weakness: 0.76,
    curriculumWeight: 0.9,
    interleavingValue: 0.2,
  },
  {
    id: "mitral-case",
    title: "Clinical case: mitral stenosis",
    kind: "case",
    durationMinutes: 5,
    dueUrgency: 0.32,
    syllabusUrgency: 0.8,
    weakness: 0.62,
    curriculumWeight: 0.85,
    interleavingValue: 0.25,
  },
  {
    id: "respiratory-interleave",
    title: "Interleave: ventilation–perfusion recall",
    kind: "recall",
    durationMinutes: 4,
    dueUrgency: 0.74,
    syllabusUrgency: 0.15,
    weakness: 0.6,
    curriculumWeight: 0.7,
    interleavingValue: 1,
  },
];

export const atlasLenses: AtlasLensContent[] = [
  {
    lens: "Structure",
    eyebrow: "ANATOMICAL ORIENTATION",
    title: "Four chambers. One coordinated pressure circuit.",
    description:
      "Trace blood through chambers, valves and the great vessels while preserving the spatial relationships that make murmurs and imaging understandable.",
    insight: "Next connection: valve position → auscultation area",
  },
  {
    lens: "Mechanism",
    eyebrow: "PHYSIOLOGY LENS",
    title: "Pressure changes create the sequence you hear and feel.",
    description:
      "Move through filling, isovolumetric contraction, ejection and relaxation as pressure gradients open and close each valve.",
    insight: "Weak link detected: pressure–volume loop landmarks",
  },
  {
    lens: "Clinical",
    eyebrow: "CLINICAL LENS",
    title: "Start with the symptom. Reason backwards to the mechanism.",
    description:
      "Connect dyspnoea, chest pain, syncope and palpitations to haemodynamics, examination findings and the next useful investigation.",
    insight: "Current focus: exertional dyspnoea + opening snap",
  },
  {
    lens: "Recall",
    eyebrow: "RETRIEVAL LENS",
    title: "Recognition is not recall. Close the labels and retrieve.",
    description:
      "Test sequences, valve events, coronary territories and pressure relationships using image occlusion and mechanism chains.",
    insight: "12 cards due · estimated 5 minutes",
  },
];

export const cardiovascularConcepts: ConceptNode[] = [
  {
    id: "cardiac-cycle",
    label: "Cardiac cycle",
    eyebrow: "PHYSIOLOGY",
    mastery: 68,
    status: "developing",
    mappings: [
      {
        curriculum: "NMC CBME",
        code: "REVIEW",
        label: "Competency mapping awaiting academic review",
      },
      {
        curriculum: "USMLE Step 1",
        code: "INTERNAL",
        label: "Cardiovascular physiology",
      },
    ],
  },
  {
    id: "ecg",
    label: "ECG foundations",
    eyebrow: "ELECTRICAL",
    mastery: 82,
    status: "strong",
    mappings: [
      {
        curriculum: "NMC CBME",
        code: "REVIEW",
        label: "Competency mapping awaiting academic review",
      },
      {
        curriculum: "USMLE Step 1",
        code: "INTERNAL",
        label: "Electrical activity",
      },
    ],
  },
  {
    id: "valves",
    label: "Valvular disease",
    eyebrow: "CLINICAL",
    mastery: 54,
    status: "due",
    mappings: [
      {
        curriculum: "NMC CBME",
        code: "REVIEW",
        label: "Competency mapping awaiting academic review",
      },
      {
        curriculum: "USMLE Step 2 CK",
        code: "INTERNAL",
        label: "Diagnosis and management",
      },
    ],
  },
  {
    id: "coronary",
    label: "Coronary circulation",
    eyebrow: "ANATOMY",
    mastery: 73,
    status: "developing",
    mappings: [
      {
        curriculum: "NMC CBME",
        code: "REVIEW",
        label: "Competency mapping awaiting academic review",
      },
      {
        curriculum: "USMLE Step 1",
        code: "INTERNAL",
        label: "Gross anatomy",
      },
    ],
  },
];
