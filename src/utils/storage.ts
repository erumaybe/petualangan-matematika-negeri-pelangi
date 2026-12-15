import { GameSaveState, LevelId, ObservationNote } from '../types/game';

const STORAGE_KEY = 'negeri_pelangi_math_v1';

export function createInitialSaveState(): GameSaveState {
  return {
    progress: {
      1: { completed: false, stars: 0, attempts: 0 },
      2: { completed: false, stars: 0, attempts: 0 },
      3: { completed: false, stars: 0, attempts: 0 },
      4: { completed: false, stars: 0, attempts: 0 },
      5: { completed: false, stars: 0, attempts: 0 },
    },
    settings: {
      unlockMode: 'berurutan',
      difficultyByLevel: {
        1: 'dasar',
        2: 'dasar',
        3: 'dasar',
        4: 'dasar',
        5: 'dasar',
      },
      soundEnabled: true,
      speechEnabled: true,
    },
    notes: [],
  };
}

export function loadSaveState(): GameSaveState {
  const fallback = createInitialSaveState();
  if (typeof window === 'undefined') return fallback;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<GameSaveState>;

    const progress = { ...fallback.progress };
    ([1, 2, 3, 4, 5] as LevelId[]).forEach((lvl) => {
      const savedLvl = parsed.progress?.[lvl];
      if (savedLvl) {
        progress[lvl] = {
          completed: Boolean(savedLvl.completed),
          stars: typeof savedLvl.stars === 'number' ? Math.max(0, Math.min(3, savedLvl.stars)) : 0,
          attempts: typeof savedLvl.attempts === 'number' ? Math.max(0, savedLvl.attempts) : 0,
        };
      }
    });

    const settings = {
      unlockMode: parsed.settings?.unlockMode === 'bebas' ? ('bebas' as const) : ('berurutan' as const),
      difficultyByLevel: {
        ...fallback.settings.difficultyByLevel,
        ...(parsed.settings?.difficultyByLevel ?? {}),
      },
      soundEnabled:
        typeof parsed.settings?.soundEnabled === 'boolean'
          ? parsed.settings.soundEnabled
          : fallback.settings.soundEnabled,
      speechEnabled:
        typeof parsed.settings?.speechEnabled === 'boolean'
          ? parsed.settings.speechEnabled
          : fallback.settings.speechEnabled,
    };

    const notes = Array.isArray(parsed.notes)
      ? parsed.notes.filter(
          (n): n is ObservationNote =>
            Boolean(n && typeof n.id === 'string' && typeof n.childName === 'string'),
        )
      : [];

    return { progress, settings, notes };
  } catch {
    return fallback;
  }
}

export function persistSaveState(state: GameSaveState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota failures so gameplay can continue uninterrupted.
  }
}

function escapeCsvCell(value: string): string {
  const normalized = value.replace(/\r?\n/g, ' ').trim();
  if (/[",]/.test(normalized)) {
    return `"${normalized.replace(/"/g, '""')}"`;
  }
  return normalized;
}

export function downloadObservationNotesCsv(notes: ObservationNote[]): boolean {
  if (notes.length === 0 || typeof document === 'undefined') return false;

  const header = ['Tanggal', 'Nama Anak', 'Level / Konsep', 'Catatan Perilaku / Strategi', 'Tindak Lanjut'];
  const rows = notes.map((note) => [
    escapeCsvCell(note.createdAt),
    escapeCsvCell(note.childName),
    escapeCsvCell(note.levelConcept),
    escapeCsvCell(note.behaviorNote),
    escapeCsvCell(note.followUp),
  ]);

  const csvContent = '\uFEFF' + [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'catatan-observasi-negeri-pelangi.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  return true;
}
