import React, { useEffect, useState } from 'react';
import {
  AnyLevelQuestion,
  DifficultyTier,
  Level1Question,
  Level2Question,
  Level3Question,
  Level4Question,
  Level5Question,
  LevelId,
  SortableItem,
} from '../types/game';
import { getQuestionsForLevel, LEVEL_METADATA } from '../data/questionBank';
import { TopBar } from '../components/TopBar';
import { MascotImg } from '../components/illustrations/Characters';
import {
  CaterpillarSvg,
  ItemSvg,
  PatternTokenSvg,
  RibbonSvg,
  WovenBasketView,
} from '../components/illustrations/MathObjects';
import { CheckCircleIcon, PlayTriangleIcon } from '../components/illustrations/Icons';
import {
  playGentleRetrySound,
  playLevelCompleteFanfare,
  playSoftTapSound,
  playSuccessChime,
  playVoiceClip,
} from '../utils/audio';

interface LevelScreenProps {
  levelId: LevelId;
  tier: DifficultyTier;
  soundEnabled: boolean;
  speechEnabled: boolean;
  onToggleSound: () => void;
  onBackToMap: () => void;
  onLevelComplete: (levelId: LevelId, earnedStars: number) => void;
  onNextLevel: (nextLevel: LevelId) => void;
  onGoToClosing: () => void;
}

const NUMBER_WORDS = [
  'Satu',
  'Dua',
  'Tiga',
  'Empat',
  'Lima',
  'Enam',
  'Tujuh',
  'Delapan',
  'Sembilan',
  'Sepuluh',
];

const OPTION_TONE_SETS: Array<[number, number, number]> = [
  [2, 3, 4],
  [5, 0, 1],
  [3, 4, 2],
];

const PAIR_BTN_SETS: Array<[string, string]> = [
  ['btn-cta-blue', 'btn-cta-green'],
  ['btn-cta-plum', 'btn-cta-gold'],
  ['btn-cta-green', 'btn-cta-blue'],
];

export const LevelScreen: React.FC<LevelScreenProps> = ({
  levelId,
  tier,
  soundEnabled,
  speechEnabled,
  onToggleSound,
  onBackToMap,
  onLevelComplete,
  onNextLevel,
  onGoToClosing,
}) => {
  const questions = getQuestionsForLevel(levelId, tier);
  const meta = LEVEL_METADATA[levelId];
  const voiceEnabled = soundEnabled && speechEnabled;

  const [questionIdx, setQuestionIdx] = useState(0);
  const [solvedCount, setSolvedCount] = useState(0);
  const [status, setStatus] = useState<'playing' | 'correct' | 'retry' | 'level-done'>('playing');
  const [triedKeys, setTriedKeys] = useState<string[]>([]);
  const [mistakeOnCurrent, setMistakeOnCurrent] = useState(false);
  const [totalMistakes, setTotalMistakes] = useState(0);

  const [countedIndices, setCountedIndices] = useState<number[]>([]);
  const [placedSortIds, setPlacedSortIds] = useState<string[]>([]);
  const [selectedSortItem, setSelectedSortItem] = useState<string | null>(null);
  const [showUnitBlocks, setShowUnitBlocks] = useState(tier === 'lanjut');
  const [filledPatternIdx, setFilledPatternIdx] = useState<string | null>(null);
  const [retryMessage, setRetryMessage] = useState<string>(meta.wrongHint);

  const currentQuestion: AnyLevelQuestion = questions[questionIdx] ?? questions[0];

  const resetQuestionState = (nextTier: DifficultyTier) => {
    setStatus('playing');
    setTriedKeys([]);
    setMistakeOnCurrent(false);
    setCountedIndices([]);
    setPlacedSortIds([]);
    setSelectedSortItem(null);
    setShowUnitBlocks(nextTier === 'lanjut');
    setFilledPatternIdx(null);
    setRetryMessage(meta.wrongHint);
  };

  useEffect(() => {
    setQuestionIdx(0);
    setSolvedCount(0);
    setTotalMistakes(0);
    resetQuestionState(tier);
  }, [levelId, tier]);

  useEffect(() => {
    if (status === 'playing' && currentQuestion) {
      playVoiceClip(currentQuestion.id, currentQuestion.prompt, voiceEnabled);
    }
  }, [questionIdx, levelId, tier, status, currentQuestion, voiceEnabled]);

  const handleCorrectAnswer = () => {
    setStatus('correct');
    setSolvedCount((prev) => prev + 1);
    playSuccessChime(soundEnabled);
    playVoiceClip('correct', 'Hebat! Jawabanmu benar.', voiceEnabled);
  };

  const handleWrongAttempt = (attemptKey: string, clipKey?: string, customHint?: string) => {
    if (!triedKeys.includes(attemptKey)) {
      setTriedKeys((prev) => [...prev, attemptKey]);
    }
    if (!mistakeOnCurrent) {
      setMistakeOnCurrent(true);
      setTotalMistakes((m) => m + 1);
    }
    const hintText = customHint ?? meta.wrongHint;
    setRetryMessage(hintText);
    setStatus('retry');
    playGentleRetrySound(soundEnabled);
    playVoiceClip(clipKey ?? `hint-${levelId}`, hintText, voiceEnabled);
  };

  const handleAdvance = () => {
    if (questionIdx + 1 < questions.length) {
      setQuestionIdx((idx) => idx + 1);
      resetQuestionState(tier);
    } else {
      const earnedStars = totalMistakes === 0 ? 3 : totalMistakes <= 2 ? 2 : 1;
      setStatus('level-done');
      playLevelCompleteFanfare(soundEnabled);
      playVoiceClip(
        `done-${levelId}`,
        `Bagus sekali! Kamu telah menyelesaikan Level ${levelId}, ${meta.title}.`,
        voiceEnabled,
      );
      onLevelComplete(levelId, earnedStars);
    }
  };

  const toggleCountedFruit = (idx: number) => {
    if (status === 'correct' || status === 'level-done') return;
    setCountedIndices((prev) => {
      if (prev.includes(idx)) {
        return prev.filter((item) => item !== idx);
      }
      const next = [...prev, idx];
      playSoftTapSound(soundEnabled);
      const countNum = next.length;
      const word = NUMBER_WORDS[countNum - 1];
      if (word) {
        playVoiceClip(`num-${countNum}`, word, voiceEnabled);
      }
      return next;
    });
  };

  const matchesTargetCriterion = (item: SortableItem, q: Level3Question): boolean => {
    if (q.targetCriterion === 'buah') return item.categoryGroup === 'buah';
    if (q.targetCriterion === 'merah') return item.colorGroup === 'merah';
    if (q.targetCriterion === 'kuning') return item.colorGroup === 'kuning';
    return false;
  };

  const attemptPlaceSortItem = (itemId: string, q: Level3Question) => {
    if (status === 'correct' || status === 'level-done') return;
    const item = q.sortableItems?.find((i) => i.id === itemId);
    if (!item || placedSortIds.includes(item.id)) return;

    if (matchesTargetCriterion(item, q)) {
      const nextPlaced = [...placedSortIds, item.id];
      setPlacedSortIds(nextPlaced);
      setSelectedSortItem(null);
      playSoftTapSound(soundEnabled);

      const expectedCount = (q.sortableItems ?? []).filter((i) =>
        matchesTargetCriterion(i, q),
      ).length;
      if (nextPlaced.length >= expectedCount) {
        handleCorrectAnswer();
      }
    } else {
      setSelectedSortItem(null);
      handleWrongAttempt(
        `sort-${item.id}`,
        'sort-wrong',
        `${item.label} bukan termasuk ${q.sortCriterionLabel ?? 'kelompok ini'}. Ayo coba benda yang lain.`,
      );
    }
  };

  const renderLevel1 = (q: Level1Question) => (
    <>
      <WovenBasketView width={410} label={`Keranjang berisi ${q.count} buah`}>
        {Array.from({ length: q.count }).map((_, idx) => {
          const orderPos = countedIndices.indexOf(idx);
          const isCounted = orderPos !== -1;
          return (
            <button
              key={idx}
              type="button"
              className={`fruit-count-btn ${isCounted ? 'is-counted' : ''}`}
              onClick={() => toggleCountedFruit(idx)}
              aria-label={
                isCounted ? `Buah ke-${orderPos + 1} sudah dihitung` : 'Ketuk buah untuk menghitung'
              }
            >
              <ItemSvg kind={q.fruit} size={88} />
              {isCounted && <span className="count-chip">{orderPos + 1}</span>}
            </button>
          );
        })}
      </WovenBasketView>

      <div className="helper-caption">
        Ketuk buahnya untuk berhitung, lalu pilih angka di bawah.
      </div>

      <div className="options-row" role="group" aria-label="Pilihan angka">
        {q.options.map((opt, idx) => {
          const key = `opt-${opt}`;
          const isWinner = status === 'correct' && opt === q.count;
          const isTried = triedKeys.includes(key);
          const toneSet = OPTION_TONE_SETS[questionIdx % OPTION_TONE_SETS.length];
          const toneClass = `tone-${toneSet[idx % toneSet.length]}`;
          return (
            <button
              key={opt}
              type="button"
              disabled={status === 'correct'}
              className={`option-number-btn ${toneClass} ${isTried ? 'is-tried' : ''} ${
                isWinner ? 'is-winner' : ''
              }`}
              onClick={() =>
                opt === q.count ? handleCorrectAnswer() : handleWrongAttempt(key)
              }
              aria-label={`Pilih angka ${opt}${isTried ? ', sudah dicoba' : ''}`}
            >
              <span>{opt}</span>
              {isWinner && <CheckCircleIcon size={24} />}
            </button>
          );
        })}
      </div>
    </>
  );

  const renderLevel2 = (q: Level2Question) => (
    <>
      <div className="compare-baskets-grid">
        <button
          type="button"
          disabled={status === 'correct'}
          className="basket-choice-card"
          onClick={() =>
            q.correctAnswer === 'A' ? handleCorrectAnswer() : handleWrongAttempt('basket-A')
          }
          aria-label={`Pilih ${q.basketA.label} berisi ${q.basketA.count} buah`}
        >
          <span className="basket-label-badge">{q.basketA.label}</span>
          <WovenBasketView width={280}>
            {Array.from({ length: q.basketA.count }).map((_, i) => (
              <ItemSvg key={i} kind={q.basketA.fruit} size={72} />
            ))}
          </WovenBasketView>
        </button>

        <button
          type="button"
          disabled={status === 'correct'}
          className="basket-choice-card"
          onClick={() =>
            q.correctAnswer === 'B' ? handleCorrectAnswer() : handleWrongAttempt('basket-B')
          }
          aria-label={`Pilih ${q.basketB.label} berisi ${q.basketB.count} buah`}
        >
          <span
            className="basket-label-badge"
            style={{ backgroundColor: '#F59E0B', color: '#2C1810' }}
          >
            {q.basketB.label}
          </span>
          <WovenBasketView width={280}>
            {Array.from({ length: q.basketB.count }).map((_, i) => (
              <ItemSvg key={i} kind={q.basketB.fruit} size={72} />
            ))}
          </WovenBasketView>
        </button>
      </div>

      <div className="options-row">
        <button
          type="button"
          disabled={status === 'correct'}
          className={`${PAIR_BTN_SETS[questionIdx % PAIR_BTN_SETS.length][0]} ${triedKeys.includes('basket-A') ? 'is-tried' : ''}`}
          onClick={() =>
            q.correctAnswer === 'A' ? handleCorrectAnswer() : handleWrongAttempt('basket-A')
          }
        >
          Keranjang A
        </button>
        <button
          type="button"
          disabled={status === 'correct'}
          className={`${PAIR_BTN_SETS[questionIdx % PAIR_BTN_SETS.length][1]} ${triedKeys.includes('basket-B') ? 'is-tried' : ''}`}
          onClick={() =>
            q.correctAnswer === 'B' ? handleCorrectAnswer() : handleWrongAttempt('basket-B')
          }
        >
          Keranjang B
        </button>
        {q.tier === 'lanjut' && (
          <button
            type="button"
            disabled={status === 'correct'}
            className={`btn-cta-green ${triedKeys.includes('basket-equal') ? 'is-tried' : ''}`}
            onClick={() =>
              q.correctAnswer === 'equal'
                ? handleCorrectAnswer()
                : handleWrongAttempt('basket-equal')
            }
          >
            Sama Banyak
          </button>
        )}
      </div>
    </>
  );

  const renderLevel3 = (q: Level3Question) => {
    if (q.mode === 'pick-group' && q.groupA && q.groupB) {
      const groups = [q.groupA, q.groupB];
      return (
        <div className="group-cards-grid">
          {groups.map((grp) => {
            const key = `group-${grp.id}`;
            const isTried = triedKeys.includes(key);
            const isWinner = status === 'correct' && q.correctGroup === grp.id;
            return (
              <button
                key={grp.id}
                type="button"
                disabled={status === 'correct'}
                className="group-card-btn"
                onClick={() =>
                  q.correctGroup === grp.id ? handleCorrectAnswer() : handleWrongAttempt(key)
                }
                aria-label={`${grp.title}: ${grp.items.map((it) => it.label).join(', ')}`}
              >
                <span className="basket-label-badge">{grp.title}</span>
                <div className="group-items-2x2">
                  {grp.items.map((item, idx) => (
                    <div key={idx} className="group-item-cell">
                      <ItemSvg kind={item.kind} size={76} />
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
                {isWinner && <CheckCircleIcon size={24} />}
                {isTried && <span style={{ fontWeight: 800, color: '#B45309' }}>Sudah dicoba</span>}
              </button>
            );
          })}
        </div>
      );
    }

    const items = q.sortableItems ?? [];
    const remainingItems = items.filter((item) => !placedSortIds.includes(item.id));
    const placedItems = items.filter((item) => placedSortIds.includes(item.id));

    return (
      <div className="sort-tray">
        <div className="sort-items-pool" aria-label="Benda yang akan dikelompokkan">
          {remainingItems.map((item) => {
            const isSelected = selectedSortItem === item.id;
            return (
              <button
                key={item.id}
                type="button"
                draggable={status !== 'correct'}
                disabled={status === 'correct'}
                className={`sortable-item-btn ${isSelected ? 'is-selected' : ''}`}
                onDragStart={(e) => e.dataTransfer.setData('text/plain', item.id)}
                onClick={() => {
                  if (isSelected) {
                    setSelectedSortItem(null);
                  } else {
                    setSelectedSortItem(item.id);
                    playSoftTapSound(soundEnabled);
                  }
                }}
                aria-pressed={isSelected}
                aria-label={`${item.label}. Ketuk lalu ketuk keranjang tujuan, atau seret ke keranjang`}
              >
                <ItemSvg kind={item.kind} size={70} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={status === 'correct'}
          className="sort-drop-zone"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const draggedId = e.dataTransfer.getData('text/plain');
            if (draggedId) attemptPlaceSortItem(draggedId, q);
          }}
          onClick={() => {
            if (selectedSortItem) {
              attemptPlaceSortItem(selectedSortItem, q);
            }
          }}
        >
          <span>
            Keranjang {q.sortCriterionLabel} ({placedItems.length} benda masuk)
          </span>
          <span style={{ fontSize: '0.9rem', fontFamily: 'Nunito, sans-serif', fontWeight: 700 }}>
            {selectedSortItem
              ? 'Ketuk kotak ini untuk memasukkan benda yang dipilih'
              : 'Pilih satu benda di atas atau seret ke kotak hijau ini'}
          </span>
          {placedItems.length > 0 && (
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
              {placedItems.map((item) => (
                <ItemSvg key={item.id} kind={item.kind} size={54} label={item.label} />
              ))}
            </div>
          )}
        </button>
      </div>
    );
  };

  const renderLevel4 = (q: Level4Question) => {
    const tracks: Array<{ choice: 'A' | 'B'; label: string; units: number; color: string }> =
      q.itemB
        ? [
            { choice: 'A', ...q.itemA },
            { choice: 'B', ...q.itemB },
          ]
        : [{ choice: 'A', ...q.itemA }];

    const renderTrackInner = (
      track: { choice: 'A' | 'B'; label: string; units: number; color: string },
      isWinner: boolean,
      isTried: boolean,
    ) => (
      <>
        <div className="length-track-header">
          <span>{track.label}</span>
          {isWinner && <CheckCircleIcon size={20} />}
          {isTried && <span className="tried-inline-tag">Sudah dicoba</span>}
        </div>
        {q.objectType === 'caterpillar' ? (
          <CaterpillarSvg units={track.units} color={track.color} label={track.label} />
        ) : (
          <RibbonSvg units={track.units} color={track.color} label={track.label} />
        )}
        {showUnitBlocks && (
          <div
            className="unit-blocks-row"
            aria-label={`${track.label} memiliki ${track.units} balok satuan`}
          >
            {Array.from({ length: track.units }).map((_, blockIdx) => (
              <span key={blockIdx} className="unit-block">
                {blockIdx + 1}
              </span>
            ))}
          </div>
        )}
      </>
    );

    return (
      <>
        <div className="length-board">
          {tracks.map((track) => {
            const key = `len-${track.choice}`;
            const isTried = triedKeys.includes(key);
            const isWinner = status === 'correct' && q.correctCompare === track.choice;

            if (q.mode === 'compare-length') {
              return (
                <button
                  key={track.choice}
                  type="button"
                  disabled={status === 'correct'}
                  className={`length-track-row is-clickable ${isTried ? 'is-tried' : ''} ${
                    isWinner ? 'is-winner' : ''
                  }`}
                  onClick={() =>
                    q.correctCompare === track.choice
                      ? handleCorrectAnswer()
                      : handleWrongAttempt(key)
                  }
                  aria-label={`Pilih ${track.label}${isTried ? ', sudah dicoba' : ''}`}
                >
                  {renderTrackInner(track, isWinner, isTried)}
                </button>
              );
            }

            return (
              <div key={track.choice} className="length-track-row">
                {renderTrackInner(track, false, false)}
              </div>
            );
          })}

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button
              type="button"
              className="btn-cta-cream"
              aria-pressed={showUnitBlocks}
              onClick={() => {
                setShowUnitBlocks((prev) => !prev);
                playSoftTapSound(soundEnabled);
              }}
            >
              {showUnitBlocks ? 'Sembunyikan Balok Satuan' : 'Tampilkan Balok Satuan'}
            </button>
          </div>
        </div>

        {q.mode === 'compare-length' && q.itemB && (
          <div className="options-row">
            <button
              type="button"
              disabled={status === 'correct'}
              className={`${PAIR_BTN_SETS[questionIdx % PAIR_BTN_SETS.length][0]} ${triedKeys.includes('len-A') ? 'is-tried' : ''}`}
              onClick={() =>
                q.correctCompare === 'A' ? handleCorrectAnswer() : handleWrongAttempt('len-A')
              }
            >
              {q.itemA.label}
            </button>
            <button
              type="button"
              disabled={status === 'correct'}
              className={`${PAIR_BTN_SETS[questionIdx % PAIR_BTN_SETS.length][1]} ${triedKeys.includes('len-B') ? 'is-tried' : ''}`}
              onClick={() =>
                q.correctCompare === 'B' ? handleCorrectAnswer() : handleWrongAttempt('len-B')
              }
            >
              {q.itemB.label}
            </button>
          </div>
        )}

        {q.mode === 'count-blocks' && q.blockOptions && (
          <div className="options-row">
            {q.blockOptions.map((opt, idx) => {
              const toneSet = OPTION_TONE_SETS[(questionIdx + 1) % OPTION_TONE_SETS.length];
              const toneClass = `tone-${toneSet[idx % toneSet.length]}`;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={status === 'correct'}
                  className={`option-number-btn ${toneClass} ${
                    triedKeys.includes(`blk-${opt}`) ? 'is-tried' : ''
                  }`}
                  onClick={() =>
                    opt === q.itemA.units
                      ? handleCorrectAnswer()
                      : handleWrongAttempt(`blk-${opt}`)
                  }
                >
                  {opt} balok
                </button>
              );
            })}
          </div>
        )}
      </>
    );
  };

  const renderLevel5 = (q: Level5Question) => {
    const selectedWinningOption = q.options.find((opt) => opt.id === filledPatternIdx);

    const evaluatePatternChoice = (optId: string) => {
      if (status === 'correct') return;
      const picked = q.options.find((o) => o.id === optId);
      if (!picked) return;
      if (picked.isCorrect) {
        setFilledPatternIdx(picked.id);
        handleCorrectAnswer();
      } else {
        handleWrongAttempt(`pat-${picked.id}`);
      }
    };

    return (
      <>
        <div className="pattern-sequence-box" aria-label="Urutan pola">
          {q.sequence.map((tok, idx) => (
            <div key={idx} className="pattern-slot">
              <PatternTokenSvg token={tok} size={68} />
            </div>
          ))}
          <div
            className="pattern-slot is-missing"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const optId = e.dataTransfer.getData('text/plain');
              if (optId) evaluatePatternChoice(optId);
            }}
            aria-label={
              selectedWinningOption
                ? `Slot terisi ${selectedWinningOption.token.label}`
                : 'Slot pola yang belum diisi'
            }
          >
            {selectedWinningOption ? (
              <PatternTokenSvg token={selectedWinningOption.token} size={68} />
            ) : (
              '?'
            )}
          </div>
        </div>

        <div className="helper-caption">
          Ketuk kartu pilihan di bawah ini atau seret ke kotak tanda tanya.
        </div>

        <div className="options-row">
          {q.options.map((opt) => {
            const isTried = triedKeys.includes(`pat-${opt.id}`);
            const isWinner = status === 'correct' && opt.isCorrect;
            return (
              <button
                key={opt.id}
                type="button"
                draggable={status !== 'correct'}
                disabled={status === 'correct'}
                className={`pattern-option-card ${isTried ? 'is-tried' : ''}`}
                onDragStart={(e) => e.dataTransfer.setData('text/plain', opt.id)}
                onClick={() => evaluatePatternChoice(opt.id)}
                aria-label={`Pilih ${opt.token.label}${isTried ? ', sudah dicoba' : ''}`}
              >
                <PatternTokenSvg token={opt.token} size={76} />
                <span>{opt.token.label}</span>
                {isWinner && <CheckCircleIcon size={22} />}
              </button>
            );
          })}
        </div>
      </>
    );
  };

  if (status === 'level-done') {
    const earnedStars = totalMistakes === 0 ? 3 : totalMistakes <= 2 ? 2 : 1;
    const hasNextLevel = levelId < 5;

    return (
      <>
        <TopBar
          onHome={onBackToMap}
          homeLabel="Kembali ke peta petualangan"
          soundEnabled={soundEnabled}
          onToggleSound={onToggleSound}
          activeLevel={levelId}
          questionIndex={questions.length}
          totalQuestions={questions.length}
          tierLabel={tier === 'dasar' ? 'Dasar' : 'Lanjut'}
        />

        <main className="stage-main">
          <div className="closing-layout">
            <MascotImg level={levelId} size={156} />
            <h1 className="opening-title">
              Bagus Sekali! Level {levelId}: {meta.title} Selesai
            </h1>
            <div className="closing-stars-card">
              <p style={{ margin: 0, fontWeight: 800, fontSize: '1.15rem' }}>
                Kamu mendapatkan {earnedStars} dari 3 bintang di level ini.
              </p>
              <div className="options-row">
                {hasNextLevel ? (
                  <button
                    type="button"
                    className="btn-cta-gold"
                    onClick={() => onNextLevel((levelId + 1) as LevelId)}
                  >
                    <PlayTriangleIcon size={20} />
                    <span>Lanjut ke Level {levelId + 1}</span>
                  </button>
                ) : (
                  <button type="button" className="btn-cta-gold" onClick={onGoToClosing}>
                    <PlayTriangleIcon size={20} />
                    <span>Lihat Penghargaan Akhir</span>
                  </button>
                )}
                <button type="button" className="btn-cta-green" onClick={onBackToMap}>
                  Kembali ke Peta
                </button>
              </div>
            </div>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <TopBar
        onHome={onBackToMap}
        homeLabel="Kembali ke peta petualangan"
        soundEnabled={soundEnabled}
        onToggleSound={onToggleSound}
        onSpeakPrompt={() =>
          playVoiceClip(currentQuestion.id, currentQuestion.prompt, voiceEnabled)
        }
        activeLevel={levelId}
        questionIndex={solvedCount}
        totalQuestions={questions.length}
        tierLabel={tier === 'dasar' ? 'Dasar' : 'Lanjut'}
      />

      <main className="stage-main">
        <h1 className="sr-only" style={{ position: 'absolute', left: '-9999px' }}>
          Level {levelId}: {meta.title}
        </h1>

        <div className="level-play-layout">
          <div className="mascot-column">
            <MascotImg level={levelId} size={154} />
            <span className="mascot-name-label">{meta.mascotName}</span>
          </div>

          <div className="play-area-column">
            <div className="speech-bubble" role="status" aria-live="polite">
              {currentQuestion.prompt}
            </div>

            {currentQuestion.level === 1 && renderLevel1(currentQuestion)}
            {currentQuestion.level === 2 && renderLevel2(currentQuestion)}
            {currentQuestion.level === 3 && renderLevel3(currentQuestion)}
            {currentQuestion.level === 4 && renderLevel4(currentQuestion)}
            {currentQuestion.level === 5 && renderLevel5(currentQuestion)}

            {status === 'retry' && (
              <div className="feedback-banner is-retry" role="alert">
                <span>{retryMessage}</span>
              </div>
            )}

            {status === 'correct' && (
              <div className="feedback-banner is-correct" role="status">
                <span>Hebat! Jawabanmu tepat.</span>
                <button type="button" className="btn-cta-green" onClick={handleAdvance}>
                  <PlayTriangleIcon size={18} />
                  <span>
                    {questionIdx + 1 < questions.length ? 'Soal Berikutnya' : 'Selesaikan Level'}
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
};
