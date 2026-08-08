export type Curriculum = "NMC CBME" | "USMLE Step 1" | "USMLE Step 2 CK";

export type LearningLens = "Structure" | "Mechanism" | "Clinical" | "Recall";

export type ActivityKind =
  | "lesson"
  | "recall"
  | "question"
  | "case"
  | "viva";

export interface ActivityCandidate {
  id: string;
  title: string;
  kind: ActivityKind;
  durationMinutes: number;
  dueUrgency: number;
  syllabusUrgency: number;
  weakness: number;
  curriculumWeight: number;
  interleavingValue: number;
}

export interface PlannedActivity extends ActivityCandidate {
  priorityScore: number;
}

export interface CurriculumMapping {
  curriculum: Curriculum;
  code: string;
  label: string;
}

export interface ConceptNode {
  id: string;
  label: string;
  eyebrow: string;
  mastery: number;
  status: "strong" | "developing" | "due";
  mappings: CurriculumMapping[];
}

export interface AtlasLensContent {
  lens: LearningLens;
  eyebrow: string;
  title: string;
  description: string;
  insight: string;
}
