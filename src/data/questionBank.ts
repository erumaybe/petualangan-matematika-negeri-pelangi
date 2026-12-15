import {
  AnyLevelQuestion,
  DifficultyTier,
  Level1Question,
  Level2Question,
  Level3Question,
  Level4Question,
  Level5Question,
  LevelId,
  LevelMeta,
} from '../types/game';

export const LEVEL_METADATA: Record<LevelId, LevelMeta> = {
  1: {
    id: 1,
    screenId: 'level-1',
    title: 'Kebun Berhitung',
    shortTitle: 'Kebun Berhitung',
    concept: 'Berhitung dan mengenal lambang bilangan',
    mascotName: 'Kiki si Kelinci',
    badgeColor: '#C62828',
    wrongHint: 'Hampir benar! Ayo ketuk buah di keranjang satu per satu sambil berhitung bersama.',
  },
  2: {
    id: 2,
    screenId: 'level-2',
    title: 'Pasar Buah Ceria',
    shortTitle: 'Pasar Buah Ceria',
    concept: 'Membandingkan jumlah (lebih banyak, lebih sedikit, sama banyak)',
    mascotName: 'Rubi si Rubah',
    badgeColor: '#D97706',
    wrongHint: 'Belum tepat. Ayo bandingkan jumlah buah di Keranjang A dan Keranjang B satu per satu.',
  },
  3: {
    id: 3,
    screenId: 'level-3',
    title: 'Hutan Pengelompokan',
    shortTitle: 'Hutan Pengelompokan',
    concept: 'Mengelompokkan benda berdasarkan jenis, warna, atau bentuk',
    mascotName: 'Bori si Beruang',
    badgeColor: '#2E7D32',
    wrongHint: 'Coba perhatikan lagi ciri setiap benda pada kartu sebelum memilih.',
  },
  4: {
    id: 4,
    screenId: 'level-4',
    title: 'Taman Pengukur Panjang',
    shortTitle: 'Pengukur Panjang',
    concept: 'Mengukur dan membandingkan panjang dengan satuan tidak baku',
    mascotName: 'Koko si Kura-kura',
    badgeColor: '#0277BD',
    wrongHint: 'Ayo nyalakan balok satuan dan hitung dari ujung kiri agar terlihat mana yang lebih panjang.',
  },
  5: {
    id: 5,
    screenId: 'level-5',
    title: 'Jembatan Pola Pelangi',
    shortTitle: 'Pola Pelangi',
    concept: 'Mengenali keteraturan dan melanjutkan pola berulang',
    mascotName: 'Riri si Rusa',
    badgeColor: '#6A1B9A',
    wrongHint: 'Ayo baca urutan warna atau bentuknya dari kiri ke kanan, lalu cari pasangannya.',
  },
};

const LEVEL_1_DASAR: Level1Question[] = [
  {
    id: 'l1-d1',
    level: 1,
    tier: 'dasar',
    prompt: 'Ayo hitung jumlah apel di keranjang! Ada berapa apel?',
    fruit: 'apple',
    count: 4,
    options: [3, 4, 5],
  },
  {
    id: 'l1-d2',
    level: 1,
    tier: 'dasar',
    prompt: 'Kelinci memetik stroberi segar. Ada berapa stroberi di keranjang?',
    fruit: 'strawberry',
    count: 3,
    options: [2, 3, 5],
  },
  {
    id: 'l1-d3',
    level: 1,
    tier: 'dasar',
    prompt: 'Coba hitung buah jeruk di keranjang! Ada berapa jeruk?',
    fruit: 'orange',
    count: 5,
    options: [3, 4, 5],
  },
];

const LEVEL_1_LANJUT: Level1Question[] = [
  {
    id: 'l1-l1',
    level: 1,
    tier: 'lanjut',
    prompt: 'Wah, panen kali ini banyak! Ada berapa apel di keranjang?',
    fruit: 'apple',
    count: 7,
    options: [6, 7, 8],
  },
  {
    id: 'l1-l2',
    level: 1,
    tier: 'lanjut',
    prompt: 'Ayo hitung buah pisang di keranjang dengan teliti!',
    fruit: 'banana',
    count: 6,
    options: [5, 6, 8],
  },
  {
    id: 'l1-l3',
    level: 1,
    tier: 'lanjut',
    prompt: 'Berapa banyak stroberi manis di dalam keranjang ini?',
    fruit: 'strawberry',
    count: 9,
    options: [7, 8, 9],
  },
];

const LEVEL_2_DASAR: Level2Question[] = [
  {
    id: 'l2-d1',
    level: 2,
    tier: 'dasar',
    prompt: 'Keranjang mana yang berisi buah lebih banyak?',
    comparison: 'more',
    basketA: { fruit: 'banana', count: 3, label: 'Keranjang A' },
    basketB: { fruit: 'strawberry', count: 5, label: 'Keranjang B' },
    correctAnswer: 'B',
  },
  {
    id: 'l2-d2',
    level: 2,
    tier: 'dasar',
    prompt: 'Keranjang mana yang berisi buah lebih sedikit?',
    comparison: 'less',
    basketA: { fruit: 'apple', count: 2, label: 'Keranjang A' },
    basketB: { fruit: 'orange', count: 6, label: 'Keranjang B' },
    correctAnswer: 'A',
  },
  {
    id: 'l2-d3',
    level: 2,
    tier: 'dasar',
    prompt: 'Ayo pilih keranjang yang isinya lebih banyak!',
    comparison: 'more',
    basketA: { fruit: 'grape', count: 5, label: 'Keranjang A' },
    basketB: { fruit: 'banana', count: 2, label: 'Keranjang B' },
    correctAnswer: 'A',
  },
];

const LEVEL_2_LANJUT: Level2Question[] = [
  {
    id: 'l2-l1',
    level: 2,
    tier: 'lanjut',
    prompt: 'Perhatikan baik-baik! Keranjang mana yang lebih banyak?',
    comparison: 'more',
    basketA: { fruit: 'apple', count: 5, label: 'Keranjang A' },
    basketB: { fruit: 'strawberry', count: 6, label: 'Keranjang B' },
    correctAnswer: 'B',
  },
  {
    id: 'l2-l2',
    level: 2,
    tier: 'lanjut',
    prompt: 'Bandingkan kedua keranjang ini! Bagaimana jumlah buahnya?',
    comparison: 'equal',
    basketA: { fruit: 'orange', count: 4, label: 'Keranjang A' },
    basketB: { fruit: 'banana', count: 4, label: 'Keranjang B' },
    correctAnswer: 'equal',
  },
  {
    id: 'l2-l3',
    level: 2,
    tier: 'lanjut',
    prompt: 'Keranjang mana yang berisi buah lebih sedikit?',
    comparison: 'less',
    basketA: { fruit: 'grape', count: 7, label: 'Keranjang A' },
    basketB: { fruit: 'apple', count: 5, label: 'Keranjang B' },
    correctAnswer: 'B',
  },
];

const LEVEL_3_DASAR: Level3Question[] = [
  {
    id: 'l3-d1',
    level: 3,
    tier: 'dasar',
    mode: 'pick-group',
    prompt: 'Pilih kelompok yang semuanya terdiri dari buah!',
    groupA: {
      id: 'A',
      title: 'Kelompok A',
      items: [
        { kind: 'apple', label: 'Apel' },
        { kind: 'banana', label: 'Pisang' },
        { kind: 'orange', label: 'Jeruk' },
        { kind: 'grape', label: 'Anggur' },
      ],
    },
    groupB: {
      id: 'B',
      title: 'Kelompok B',
      items: [
        { kind: 'ball', label: 'Bola' },
        { kind: 'car', label: 'Mobil' },
        { kind: 'bear', label: 'Boneka' },
        { kind: 'book', label: 'Buku' },
      ],
    },
    correctGroup: 'A',
  },
  {
    id: 'l3-d2',
    level: 3,
    tier: 'dasar',
    mode: 'pick-group',
    prompt: 'Beruang ingin merapikan mainan dan buku. Pilih kelompok yang bukan buah!',
    groupA: {
      id: 'A',
      title: 'Kelompok A',
      items: [
        { kind: 'strawberry', label: 'Stroberi' },
        { kind: 'apple', label: 'Apel' },
        { kind: 'banana', label: 'Pisang' },
        { kind: 'orange', label: 'Jeruk' },
      ],
    },
    groupB: {
      id: 'B',
      title: 'Kelompok B',
      items: [
        { kind: 'car', label: 'Mobil' },
        { kind: 'book', label: 'Buku' },
        { kind: 'ball', label: 'Bola' },
        { kind: 'bear', label: 'Boneka' },
      ],
    },
    correctGroup: 'B',
  },
  {
    id: 'l3-d3',
    level: 3,
    tier: 'dasar',
    mode: 'pick-group',
    prompt: 'Pilih kelompok benda yang semuanya berwarna kuning!',
    groupA: {
      id: 'A',
      title: 'Kelompok A',
      items: [
        { kind: 'strawberry', label: 'Stroberi' },
        { kind: 'grape', label: 'Anggur' },
        { kind: 'book', label: 'Buku Biru' },
        { kind: 'ball', label: 'Bola' },
      ],
    },
    groupB: {
      id: 'B',
      title: 'Kelompok B',
      items: [
        { kind: 'banana', label: 'Pisang' },
        { kind: 'banana', label: 'Pisang' },
        { kind: 'banana', label: 'Pisang' },
        { kind: 'banana', label: 'Pisang' },
      ],
    },
    correctGroup: 'B',
  },
];

const LEVEL_3_LANJUT: Level3Question[] = [
  {
    id: 'l3-l1',
    level: 3,
    tier: 'lanjut',
    mode: 'sort-items',
    prompt: 'Masukkan semua benda yang termasuk buah ke dalam keranjang buah!',
    sortCriterionLabel: 'Kelompok Buah',
    targetCriterion: 'buah',
    sortableItems: [
      { id: 's1', kind: 'apple', label: 'Apel', colorGroup: 'merah', categoryGroup: 'buah' },
      { id: 's2', kind: 'ball', label: 'Bola', colorGroup: 'biru', categoryGroup: 'mainan' },
      { id: 's3', kind: 'banana', label: 'Pisang', colorGroup: 'kuning', categoryGroup: 'buah' },
      { id: 's4', kind: 'car', label: 'Mobil', colorGroup: 'merah', categoryGroup: 'mainan' },
      { id: 's5', kind: 'strawberry', label: 'Stroberi', colorGroup: 'merah', categoryGroup: 'buah' },
    ],
  },
  {
    id: 'l3-l2',
    level: 3,
    tier: 'lanjut',
    mode: 'sort-items',
    prompt: 'Masukkan semua benda yang berwarna merah ke dalam keranjang merah!',
    sortCriterionLabel: 'Warna Merah',
    targetCriterion: 'merah',
    sortableItems: [
      { id: 'm1', kind: 'apple', label: 'Apel Merah', colorGroup: 'merah', categoryGroup: 'buah' },
      { id: 'm2', kind: 'banana', label: 'Pisang Kuning', colorGroup: 'kuning', categoryGroup: 'buah' },
      { id: 'm3', kind: 'car', label: 'Mobil Merah', colorGroup: 'merah', categoryGroup: 'mainan' },
      { id: 'm4', kind: 'book', label: 'Buku Biru', colorGroup: 'biru', categoryGroup: 'mainan' },
      { id: 'm5', kind: 'strawberry', label: 'Stroberi Merah', colorGroup: 'merah', categoryGroup: 'buah' },
    ],
  },
  {
    id: 'l3-l3',
    level: 3,
    tier: 'lanjut',
    mode: 'pick-group',
    prompt: 'Pilih kelompok yang semuanya berwarna merah!',
    groupA: {
      id: 'A',
      title: 'Kelompok A',
      items: [
        { kind: 'apple', label: 'Apel' },
        { kind: 'strawberry', label: 'Stroberi' },
        { kind: 'car', label: 'Mobil Merah' },
        { kind: 'apple', label: 'Apel' },
      ],
    },
    groupB: {
      id: 'B',
      title: 'Kelompok B',
      items: [
        { kind: 'banana', label: 'Pisang' },
        { kind: 'orange', label: 'Jeruk' },
        { kind: 'book', label: 'Buku Biru' },
        { kind: 'grape', label: 'Anggur' },
      ],
    },
    correctGroup: 'A',
  },
];

const LEVEL_4_DASAR: Level4Question[] = [
  {
    id: 'l4-d1',
    level: 4,
    tier: 'dasar',
    mode: 'compare-length',
    prompt: 'Dua ulat sedang berlomba! Ulat mana yang lebih panjang?',
    objectType: 'caterpillar',
    itemA: { label: 'Ulat A', units: 5, color: '#65A30D' },
    itemB: { label: 'Ulat B', units: 9, color: '#84CC16' },
    compareTarget: 'longer',
    correctCompare: 'B',
  },
  {
    id: 'l4-d2',
    level: 4,
    tier: 'dasar',
    mode: 'compare-length',
    prompt: 'Sekarang perhatikan lagi! Ulat mana yang lebih pendek?',
    objectType: 'caterpillar',
    itemA: { label: 'Ulat A', units: 4, color: '#65A30D' },
    itemB: { label: 'Ulat B', units: 7, color: '#84CC16' },
    compareTarget: 'shorter',
    correctCompare: 'A',
  },
  {
    id: 'l4-d3',
    level: 4,
    tier: 'dasar',
    mode: 'compare-length',
    prompt: 'Pita mana yang lebih panjang?',
    objectType: 'ribbon',
    itemA: { label: 'Pita A', units: 8, color: '#E11D48' },
    itemB: { label: 'Pita B', units: 5, color: '#0284C7' },
    compareTarget: 'longer',
    correctCompare: 'A',
  },
];

const LEVEL_4_LANJUT: Level4Question[] = [
  {
    id: 'l4-l1',
    level: 4,
    tier: 'lanjut',
    mode: 'count-blocks',
    prompt: 'Ayo ukur panjang Ulat A! Berapa balok satuan panjangnya?',
    objectType: 'caterpillar',
    itemA: { label: 'Ulat A', units: 6, color: '#65A30D' },
    blockOptions: [5, 6, 7],
  },
  {
    id: 'l4-l2',
    level: 4,
    tier: 'lanjut',
    mode: 'count-blocks',
    prompt: 'Hitung panjang Pita Pelangi ini menggunakan balok satuan!',
    objectType: 'ribbon',
    itemA: { label: 'Pita A', units: 8, color: '#0284C7' },
    blockOptions: [6, 8, 9],
  },
  {
    id: 'l4-l3',
    level: 4,
    tier: 'lanjut',
    mode: 'compare-length',
    prompt: 'Perhatikan balok satuannya! Ulat mana yang lebih panjang?',
    objectType: 'caterpillar',
    itemA: { label: 'Ulat A', units: 7, color: '#65A30D' },
    itemB: { label: 'Ulat B', units: 6, color: '#84CC16' },
    compareTarget: 'longer',
    correctCompare: 'A',
  },
];

const LEVEL_5_DASAR: Level5Question[] = [
  {
    id: 'l5-d1',
    level: 5,
    tier: 'dasar',
    prompt: 'Ayo lengkapi pola warna berikut! Warna balon apa selanjutnya?',
    sequence: [
      { kind: 'balloon', color: 'red', label: 'Merah', patternTag: 'M' },
      { kind: 'balloon', color: 'yellow', label: 'Kuning', patternTag: 'K' },
      { kind: 'balloon', color: 'red', label: 'Merah', patternTag: 'M' },
      { kind: 'balloon', color: 'yellow', label: 'Kuning', patternTag: 'K' },
    ],
    options: [
      {
        id: 'opt-red',
        token: { kind: 'balloon', color: 'red', label: 'Merah', patternTag: 'M' },
        isCorrect: true,
      },
      {
        id: 'opt-yellow',
        token: { kind: 'balloon', color: 'yellow', label: 'Kuning', patternTag: 'K' },
        isCorrect: false,
      },
      {
        id: 'opt-green',
        token: { kind: 'balloon', color: 'green', label: 'Hijau', patternTag: 'H' },
        isCorrect: false,
      },
    ],
  },
  {
    id: 'l5-d2',
    level: 5,
    tier: 'dasar',
    prompt: 'Perhatikan urutan balon ini! Balon apa yang melengkapi kotak tanda tanya?',
    sequence: [
      { kind: 'balloon', color: 'blue', label: 'Biru', patternTag: 'B' },
      { kind: 'balloon', color: 'green', label: 'Hijau', patternTag: 'H' },
      { kind: 'balloon', color: 'blue', label: 'Biru', patternTag: 'B' },
      { kind: 'balloon', color: 'green', label: 'Hijau', patternTag: 'H' },
    ],
    options: [
      {
        id: 'opt-green',
        token: { kind: 'balloon', color: 'green', label: 'Hijau', patternTag: 'H' },
        isCorrect: false,
      },
      {
        id: 'opt-blue',
        token: { kind: 'balloon', color: 'blue', label: 'Biru', patternTag: 'B' },
        isCorrect: true,
      },
      {
        id: 'opt-red',
        token: { kind: 'balloon', color: 'red', label: 'Merah', patternTag: 'M' },
        isCorrect: false,
      },
    ],
  },
  {
    id: 'l5-d3',
    level: 5,
    tier: 'dasar',
    prompt: 'Sekarang pola bentuk! Bentuk apa setelah segitiga?',
    sequence: [
      { kind: 'shape', shape: 'circle', color: 'red', label: 'Lingkaran' },
      { kind: 'shape', shape: 'triangle', color: 'yellow', label: 'Segitiga' },
      { kind: 'shape', shape: 'circle', color: 'red', label: 'Lingkaran' },
      { kind: 'shape', shape: 'triangle', color: 'yellow', label: 'Segitiga' },
    ],
    options: [
      {
        id: 'opt-square',
        token: { kind: 'shape', shape: 'square', color: 'blue', label: 'Kotak' },
        isCorrect: false,
      },
      {
        id: 'opt-triangle',
        token: { kind: 'shape', shape: 'triangle', color: 'yellow', label: 'Segitiga' },
        isCorrect: false,
      },
      {
        id: 'opt-circle',
        token: { kind: 'shape', shape: 'circle', color: 'red', label: 'Lingkaran' },
        isCorrect: true,
      },
    ],
  },
];

const LEVEL_5_LANJUT: Level5Question[] = [
  {
    id: 'l5-l1',
    level: 5,
    tier: 'lanjut',
    prompt: 'Ayo baca polanya: Merah, Merah, Kuning, Merah, Merah. Apa selanjutnya?',
    sequence: [
      { kind: 'balloon', color: 'red', label: 'Merah', patternTag: 'M' },
      { kind: 'balloon', color: 'red', label: 'Merah', patternTag: 'M' },
      { kind: 'balloon', color: 'yellow', label: 'Kuning', patternTag: 'K' },
      { kind: 'balloon', color: 'red', label: 'Merah', patternTag: 'M' },
      { kind: 'balloon', color: 'red', label: 'Merah', patternTag: 'M' },
    ],
    options: [
      {
        id: 'opt-red',
        token: { kind: 'balloon', color: 'red', label: 'Merah', patternTag: 'M' },
        isCorrect: false,
      },
      {
        id: 'opt-yellow',
        token: { kind: 'balloon', color: 'yellow', label: 'Kuning', patternTag: 'K' },
        isCorrect: true,
      },
      {
        id: 'opt-blue',
        token: { kind: 'balloon', color: 'blue', label: 'Biru', patternTag: 'B' },
        isCorrect: false,
      },
    ],
  },
  {
    id: 'l5-l2',
    level: 5,
    tier: 'lanjut',
    prompt: 'Ini pola tiga warna: Merah, Kuning, Biru, Merah, Kuning. Apa selanjutnya?',
    sequence: [
      { kind: 'balloon', color: 'red', label: 'Merah', patternTag: 'M' },
      { kind: 'balloon', color: 'yellow', label: 'Kuning', patternTag: 'K' },
      { kind: 'balloon', color: 'blue', label: 'Biru', patternTag: 'B' },
      { kind: 'balloon', color: 'red', label: 'Merah', patternTag: 'M' },
      { kind: 'balloon', color: 'yellow', label: 'Kuning', patternTag: 'K' },
    ],
    options: [
      {
        id: 'opt-blue',
        token: { kind: 'balloon', color: 'blue', label: 'Biru', patternTag: 'B' },
        isCorrect: true,
      },
      {
        id: 'opt-red',
        token: { kind: 'balloon', color: 'red', label: 'Merah', patternTag: 'M' },
        isCorrect: false,
      },
      {
        id: 'opt-green',
        token: { kind: 'balloon', color: 'green', label: 'Hijau', patternTag: 'H' },
        isCorrect: false,
      },
    ],
  },
  {
    id: 'l5-l3',
    level: 5,
    tier: 'lanjut',
    prompt: 'Pola bentuk: Lingkaran, Kotak, Bintang, Lingkaran, Kotak. Apa selanjutnya?',
    sequence: [
      { kind: 'shape', shape: 'circle', color: 'red', label: 'Lingkaran' },
      { kind: 'shape', shape: 'square', color: 'blue', label: 'Kotak' },
      { kind: 'shape', shape: 'star', color: 'yellow', label: 'Bintang' },
      { kind: 'shape', shape: 'circle', color: 'red', label: 'Lingkaran' },
      { kind: 'shape', shape: 'square', color: 'blue', label: 'Kotak' },
    ],
    options: [
      {
        id: 'opt-circle',
        token: { kind: 'shape', shape: 'circle', color: 'red', label: 'Lingkaran' },
        isCorrect: false,
      },
      {
        id: 'opt-star',
        token: { kind: 'shape', shape: 'star', color: 'yellow', label: 'Bintang' },
        isCorrect: true,
      },
      {
        id: 'opt-triangle',
        token: { kind: 'shape', shape: 'triangle', color: 'green', label: 'Segitiga' },
        isCorrect: false,
      },
    ],
  },
];

export function getQuestionsForLevel(level: LevelId, tier: DifficultyTier): AnyLevelQuestion[] {
  switch (level) {
    case 1:
      return tier === 'dasar' ? LEVEL_1_DASAR : LEVEL_1_LANJUT;
    case 2:
      return tier === 'dasar' ? LEVEL_2_DASAR : LEVEL_2_LANJUT;
    case 3:
      return tier === 'dasar' ? LEVEL_3_DASAR : LEVEL_3_LANJUT;
    case 4:
      return tier === 'dasar' ? LEVEL_4_DASAR : LEVEL_4_LANJUT;
    case 5:
      return tier === 'dasar' ? LEVEL_5_DASAR : LEVEL_5_LANJUT;
  }
}
