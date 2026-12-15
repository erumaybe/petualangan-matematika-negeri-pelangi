import React, { useEffect, useRef, useState } from 'react';
import {
  DifficultyTier,
  LevelId,
  ObservationNote,
  TeacherSettings,
  UnlockMode,
} from '../types/game';
import { LEVEL_METADATA } from '../data/questionBank';
import { getSpeechAvailability, playVoiceClip } from '../utils/audio';
import { downloadObservationNotesCsv } from '../utils/storage';

interface CompanionModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: TeacherSettings;
  onUpdateSettings: (next: TeacherSettings) => void;
  notes: ObservationNote[];
  onAddNote: (note: Omit<ObservationNote, 'id' | 'createdAt'>) => void;
  onDeleteNote: (id: string) => void;
  onResetProgress: () => void;
}

const LEVEL_IDS: LevelId[] = [1, 2, 3, 4, 5];

export const CompanionModal: React.FC<CompanionModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  notes,
  onAddNote,
  onDeleteNote,
  onResetProgress,
}) => {
  const [unlockedGate, setUnlockedGate] = useState(false);
  const [gateAnswer, setGateAnswer] = useState('');
  const [gateError, setGateError] = useState('');

  const [childName, setChildName] = useState('');
  const [levelConcept, setLevelConcept] = useState('Level 1: Kebun Berhitung');
  const [behaviorNote, setBehaviorNote] = useState('');
  const [followUp, setFollowUp] = useState('');
  const [noteError, setNoteError] = useState('');

  const [confirmReset, setConfirmReset] = useState(false);

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setUnlockedGate(false);
    setGateAnswer('');
    setGateError('');
    setConfirmReset(false);
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const speechStatus = getSpeechAvailability();

  const handleGateSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (gateAnswer.trim() === '7') {
      setUnlockedGate(true);
      setGateError('');
    } else {
      setGateError('Jawaban belum tepat. Hitung 4 + 3 lalu masukkan angkanya.');
    }
  };

  const handleUnlockModeChange = (unlockMode: UnlockMode) => {
    onUpdateSettings({ ...settings, unlockMode });
  };

  const handleDifficultyChange = (levelId: LevelId, tier: DifficultyTier) => {
    onUpdateSettings({
      ...settings,
      difficultyByLevel: {
        ...settings.difficultyByLevel,
        [levelId]: tier,
      },
    });
  };

  const handleNoteSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!childName.trim() || !behaviorNote.trim()) {
      setNoteError('Nama anak dan catatan perilaku wajib diisi.');
      return;
    }
    onAddNote({
      childName: childName.trim(),
      levelConcept,
      behaviorNote: behaviorNote.trim(),
      followUp: followUp.trim() || 'Lanjutkan pendampingan bertahap',
    });
    setChildName('');
    setBehaviorNote('');
    setFollowUp('');
    setNoteError('');
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="companion-modal-title"
    >
      <div className="modal-panel">
        <div className="modal-header">
          <h2 id="companion-modal-title" className="modal-title">
            Mode Pendamping (Guru dan Orang Tua)
          </h2>
          <button
            ref={closeBtnRef}
            type="button"
            className="small-action-btn"
            onClick={onClose}
            aria-label="Tutup mode pendamping"
          >
            Tutup
          </button>
        </div>

        {!unlockedGate ? (
          <form onSubmit={handleGateSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <p style={{ margin: 0, fontWeight: 700 }}>
              Verifikasi pendamping: berapakah hasil dari <strong>4 + 3</strong>?
            </p>
            <div className="form-field">
              <label htmlFor="gate-answer-input">Jawaban angka</label>
              <input
                id="gate-answer-input"
                type="number"
                inputMode="numeric"
                className="form-input"
                value={gateAnswer}
                onChange={(e) => setGateAnswer(e.target.value)}
                placeholder="Ketik angka jawaban"
              />
            </div>
            {gateError && (
              <p className="form-error" role="alert">
                {gateError}
              </p>
            )}
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button type="submit" className="btn-cta-green">
                Buka Pengaturan
              </button>
              <button type="button" className="btn-cta-cream" onClick={onClose}>
                Batal
              </button>
            </div>
          </form>
        ) : (
          <>
            <section aria-labelledby="sec-settings-title" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <h3 id="sec-settings-title" style={{ margin: 0 }}>
                Pengaturan Pembelajaran dan Audio
              </h3>

              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="unlock-mode-select">Urutan level di peta</label>
                  <select
                    id="unlock-mode-select"
                    className="form-select"
                    value={settings.unlockMode}
                    onChange={(e) => handleUnlockModeChange(e.target.value as UnlockMode)}
                  >
                    <option value="berurutan">Berurutan (Level 1 sampai 5)</option>
                    <option value="bebas">Pilih Bebas oleh Guru</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="speech-toggle">Narasi suara bahasa Indonesia</label>
                  <select
                    id="speech-toggle"
                    className="form-select"
                    value={settings.speechEnabled ? 'on' : 'off'}
                    onChange={(e) =>
                      onUpdateSettings({
                        ...settings,
                        speechEnabled: e.target.value === 'on',
                      })
                    }
                  >
                    <option value="on">Aktif (baca instruksi otomatis)</option>
                    <option value="off">Nonaktif (hanya efek nada lembut)</option>
                  </select>
                </div>
              </div>

              <div style={{ fontSize: '0.9rem', fontWeight: 700, background: '#E1F5FE', padding: '10px 12px', borderRadius: '12px' }}>
                <div>
                  Status suara narasi:{' '}
                  {speechStatus === 'bundled-id' &&
                    'Aktif dengan rekaman suara Bahasa Indonesia alami (id-ID) yang dibundel langsung di aplikasi.'}
                </div>
                <div style={{ marginTop: '8px' }}>
                  <button
                    type="button"
                    className="small-action-btn"
                    onClick={() =>
                      playVoiceClip(
                        'test-voice',
                        'Halo, suara pemandu Negeri Pelangi siap digunakan.',
                        true,
                      )
                    }
                  >
                    Uji Suara Sekarang
                  </button>
                </div>
              </div>

              <div>
                <div style={{ fontWeight: 800, marginBottom: '6px' }}>
                  Tingkat kesulitan per level
                </div>
                <div className="form-grid">
                  {LEVEL_IDS.map((id) => (
                    <div key={id} className="form-field">
                      <label htmlFor={`tier-lvl-${id}`}>
                        Level {id}: {LEVEL_METADATA[id].shortTitle}
                      </label>
                      <select
                        id={`tier-lvl-${id}`}
                        className="form-select"
                        value={settings.difficultyByLevel[id]}
                        onChange={(e) =>
                          handleDifficultyChange(id, e.target.value as DifficultyTier)
                        }
                      >
                        <option value="dasar">Dasar</option>
                        <option value="lanjut">Lanjut</option>
                      </select>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                {!confirmReset ? (
                  <button
                    type="button"
                    className="small-action-btn is-danger"
                    onClick={() => setConfirmReset(true)}
                  >
                    Reset Progres Bintang Anak
                  </button>
                ) : (
                  <>
                    <span style={{ fontWeight: 800, fontSize: '0.9rem' }}>
                      Yakin hapus semua bintang progres?
                    </span>
                    <button
                      type="button"
                      className="small-action-btn is-danger"
                      onClick={() => {
                        onResetProgress();
                        setConfirmReset(false);
                      }}
                    >
                      Ya, Reset Progres
                    </button>
                    <button
                      type="button"
                      className="small-action-btn"
                      onClick={() => setConfirmReset(false)}
                    >
                      Batal
                    </button>
                  </>
                )}
              </div>
            </section>

            <hr style={{ width: '100%', border: 'none', borderTop: '2px solid #E5D5C3' }} />

            <section aria-labelledby="sec-notes-title" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <h3 id="sec-notes-title" style={{ margin: 0 }}>
                  Catatan Observasi Guru ({notes.length})
                </h3>
                <button
                  type="button"
                  disabled={notes.length === 0}
                  className="small-action-btn"
                  onClick={() => downloadObservationNotesCsv(notes)}
                >
                  Unduh Catatan (.csv)
                </button>
              </div>

              <form onSubmit={handleNoteSubmit} className="form-grid">
                <div className="form-field">
                  <label htmlFor="obs-child-name">Nama anak</label>
                  <input
                    id="obs-child-name"
                    type="text"
                    className="form-input"
                    value={childName}
                    onChange={(e) => setChildName(e.target.value)}
                    placeholder="Nama anak"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="obs-level-select">Level atau konsep</label>
                  <select
                    id="obs-level-select"
                    className="form-select"
                    value={levelConcept}
                    onChange={(e) => setLevelConcept(e.target.value)}
                  >
                    {LEVEL_IDS.map((id) => (
                      <option key={id} value={`Level ${id}: ${LEVEL_METADATA[id].title}`}>
                        Level {id}: {LEVEL_METADATA[id].title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field is-full">
                  <label htmlFor="obs-behavior">Catatan perilaku atau strategi anak</label>
                  <textarea
                    id="obs-behavior"
                    rows={2}
                    className="form-textarea"
                    value={behaviorNote}
                    onChange={(e) => setBehaviorNote(e.target.value)}
                    placeholder="Contoh: Anak menghitung apel satu per satu sambil menunjuk layar."
                  />
                </div>

                <div className="form-field is-full">
                  <label htmlFor="obs-followup">Tindak lanjut (opsional)</label>
                  <input
                    id="obs-followup"
                    type="text"
                    className="form-input"
                    value={followUp}
                    onChange={(e) => setFollowUp(e.target.value)}
                    placeholder="Contoh: Ulangi dengan benda konkret balok kayu di kelas."
                  />
                </div>

                {noteError && (
                  <p className="form-error is-full" role="alert">
                    {noteError}
                  </p>
                )}

                <div className="is-full">
                  <button type="submit" className="btn-cta-green">
                    Simpan Catatan Observasi
                  </button>
                </div>
              </form>

              {notes.length === 0 ? (
                <p style={{ margin: 0, fontWeight: 700, background: '#FFFFFF', padding: '12px', borderRadius: '12px', border: '2px dashed #D7CCC8' }}>
                  Belum ada catatan observasi. Isi formulir di atas setelah mendampingi anak bermain.
                </p>
              ) : (
                <ul className="note-list">
                  {notes.map((note) => (
                    <li key={note.id} className="note-card">
                      <div className="note-card-top">
                        <strong>
                          {note.childName} ({note.levelConcept})
                        </strong>
                        <button
                          type="button"
                          className="small-action-btn is-danger"
                          onClick={() => onDeleteNote(note.id)}
                          aria-label={`Hapus catatan ${note.childName}`}
                        >
                          Hapus
                        </button>
                      </div>
                      <div style={{ fontSize: '0.9rem' }}>
                        <strong>Strategi:</strong> {note.behaviorNote}
                      </div>
                      <div style={{ fontSize: '0.9rem' }}>
                        <strong>Tindak lanjut:</strong> {note.followUp}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#5D4037' }}>{note.createdAt}</div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
};
