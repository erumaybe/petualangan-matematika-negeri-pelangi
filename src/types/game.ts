export type ScreenId =
  | 'opening'
  | 'map'
  | 'guide'
  | 'level-1'
  | 'level-2'
  | 'level-3'
  | 'level-4'
  | 'level-5'
  | 'closing';

export type LevelId = 1 | 2 | 3 | 4 | 5;

export type DifficultyTier = 'dasar' | 'lanjut';

export type UnlockMode = 'berurutan' | 'bebas';

export type FruitKind = 'apple' | 'banana' | 'strawberry' | 'orange' | 'grape';

export type ToyOrSchoolKind = 'ball' | 'car' | 'bear' | 'book';

export type ItemKind = FruitKind | ToyOrSchoolKind;

export type ShapeKind = 'circle' | 'triangle' | 'square' | 'star';

export type PatternToken =
  | { kind: 'balloon'; color: 'red' | 'yellow' | 'green' | 'blue'; label: string; patternTag: string }
  | { kind: 'shape'; shape: ShapeKind; color: 'red' | 'yellow' | 'green' | 'blue'; label: string };

export interface Level1Question {
  id: string;
  level: 1;
  tier: DifficultyTier;
  prompt: string;
  fruit: FruitKind;
  count: number;
  options: number[];
}

export interface Level2Question {
  id: string;
  level: 2;
  tier: DifficultyTier;
  prompt: string;
  comparison: 'more' | 'less' | 'equal';
  basketA: { fruit: FruitKind; count: number; label: string };
  basketB: { fruit: FruitKind; count: number; label: string };
  correctAnswer: 'A' | 'B' | 'equal';
}

export interface GroupCardData {
  id: 'A' | 'B';
  title: string;
  items: Array<{ kind: ItemKind; label: string }>;
}

export interface SortableItem {
  id: string;
  kind: ItemKind;
  label: string;
  colorGroup: 'merah' | 'kuning' | 'biru';
  categoryGroup: 'buah' | 'mainan';
}

export interface Level3Question {
  id: string;
  level: 3;
  tier: DifficultyTier;
  mode: 'pick-group' | 'sort-items';
  prompt: string;
  groupA?: GroupCardData;
  groupB?: GroupCardData;
  correctGroup?: 'A' | 'B';
  sortCriterionLabel?: string;
  targetCriterion?: 'buah' | 'merah' | 'kuning';
  sortableItems?: SortableItem[];
}

export interface Level4Question {
  id: string;
  level: 4;
  tier: DifficultyTier;
  mode: 'compare-length' | 'count-blocks';
  prompt: string;
  objectType: 'caterpillar' | 'ribbon';
  itemA: { label: string; units: number; color: string };
  itemB?: { label: string; units: number; color: string };
  compareTarget?: 'longer' | 'shorter';
  correctCompare?: 'A' | 'B';
  blockOptions?: number[];
}

export interface Level5Question {
  id: string;
  level: 5;
  tier: DifficultyTier;
  prompt: string;
  sequence: PatternToken[];
  options: Array<{ id: string; token: PatternToken; isCorrect: boolean }>;
}

export type AnyLevelQuestion =
  | Level1Question
  | Level2Question
  | Level3Question
  | Level4Question
  | Level5Question;

export interface LevelProgress {
  completed: boolean;
  stars: number;
  attempts: number;
}

export interface TeacherSettings {
  unlockMode: UnlockMode;
  difficultyByLevel: Record<LevelId, DifficultyTier>;
  soundEnabled: boolean;
  speechEnabled: boolean;
}

export interface ObservationNote {
  id: string;
  createdAt: string;
  childName: string;
  levelConcept: string;
  behaviorNote: string;
  followUp: string;
}

export interface GameSaveState {
  progress: Record<LevelId, LevelProgress>;
  settings: TeacherSettings;
  notes: ObservationNote[];
}

export interface LevelMeta {
  id: LevelId;
  screenId: Exclude<ScreenId, 'opening' | 'map' | 'guide' | 'closing'>;
  title: string;
  shortTitle: string;
  concept: string;
  mascotName: string;
  badgeColor: string;
  wrongHint: string;
}
