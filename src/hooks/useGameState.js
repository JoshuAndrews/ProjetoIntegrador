import { useState, useCallback } from 'react';
import { getPhase } from '../data/phases';
import { shuffle } from '../utils/shuffle';

const STORAGE_KEY = 'pyq3';

function loadCompletedPhases() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function initSlotsForExercise(ex) {
  const slots = {};
  ex.lines.forEach((line) => {
    line.parts.forEach((p) => {
      if (p.kind === 'slot') slots[p.key] = null;
    });
  });
  return slots;
}

export function useGameState() {
  const [screen, setScreen] = useState('map');
  const [completedPhases, setCompletedPhases] = useState(loadCompletedPhases);
  const [currentPhaseId, setCurrentPhaseId] = useState(null);
  const [currentExIdx, setCurrentExIdx] = useState(0);
  const [slots, setSlots] = useState({});
  const [usedTidx, setUsedTidx] = useState(() => new Set());
  const [shuffledTokens, setShuffledTokens] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [showWin, setShowWin] = useState(false);
  const [winType, setWinType] = useState(null);
  const [wrongAnim, setWrongAnim] = useState(false);

  const loadExercise = useCallback((idx, phaseId = currentPhaseId) => {
    const phase = getPhase(phaseId);
    if (!phase) return;
    const ex = phase.exercises[idx];
    setCurrentExIdx(idx);
    setSlots(initSlotsForExercise(ex));
    setShuffledTokens(shuffle(ex.tokens.map((t, i) => ({ ...t, tidx: i }))));
    setUsedTidx(new Set());
    setFeedback(null);
    setShowWin(false);
    setWinType(null);
  }, [currentPhaseId]);

  const selectPhase = useCallback(
    (id) => {
      const unlocked = id === 1 || completedPhases.includes(id - 1);
      if (!unlocked) return;
      setCurrentPhaseId(id);
      setScreen('explanation');
    },
    [completedPhases],
  );

  const startExercises = useCallback(() => {
    setScreen('exercise');
    loadExercise(0, currentPhaseId);
  }, [currentPhaseId, loadExercise]);

  const goToMap = useCallback(() => {
    setScreen('map');
  }, []);

  const placeTokenInNextEmpty = useCallback(
    (tidx) => {
      const phase = getPhase(currentPhaseId);
      if (!phase || usedTidx.has(tidx)) return;
      const ex = phase.exercises[currentExIdx];
      const tok = shuffledTokens.find((t) => t.tidx === tidx);
      if (!tok) return;

      let placedKey = null;
      for (const line of ex.lines) {
        for (const part of line.parts) {
          if (part.kind === 'slot' && slots[part.key] === null) {
            placedKey = part.key;
            break;
          }
        }
        if (placedKey) break;
      }
      if (!placedKey) return;

      setSlots((prev) => ({
        ...prev,
        [placedKey]: { text: tok.text, type: tok.type, tidx },
      }));
      setUsedTidx((prev) => new Set(prev).add(tidx));
      setFeedback(null);
    },
    [currentPhaseId, currentExIdx, usedTidx, shuffledTokens, slots],
  );

  const dropOnSlot = useCallback(
    (key, tidx) => {
      if (usedTidx.has(tidx)) return;
      const tok = shuffledTokens.find((t) => t.tidx === tidx);
      if (!tok) return;

      const oldTidx = slots[key]?.tidx;
      setUsedTidx((used) => {
        const u = new Set(used);
        if (oldTidx !== undefined) u.delete(oldTidx);
        u.add(tidx);
        return u;
      });
      setSlots((prev) => ({
        ...prev,
        [key]: { text: tok.text, type: tok.type, tidx },
      }));
      setFeedback(null);
    },
    [usedTidx, shuffledTokens, slots],
  );

  const removeSlot = useCallback(
    (key) => {
      const tidx = slots[key]?.tidx;
      if (tidx === undefined) return;
      setUsedTidx((used) => {
        const u = new Set(used);
        u.delete(tidx);
        return u;
      });
      setSlots((prev) => ({ ...prev, [key]: null }));
      setFeedback(null);
    },
    [slots],
  );

  const checkAnswer = useCallback(() => {
    const phase = getPhase(currentPhaseId);
    if (!phase) return;
    const ex = phase.exercises[currentExIdx];
    const correct = Object.keys(ex.correct).every(
      (k) => slots[k] && slots[k].text === ex.correct[k],
    );

    if (correct) {
      const isLast = currentExIdx === phase.exercises.length - 1;
      setShowWin(true);
      setWinType(isLast ? 'phase' : 'exercise');

      if (isLast && !completedPhases.includes(phase.id)) {
        const updated = [...completedPhases, phase.id];
        setCompletedPhases(updated);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      }

      setTimeout(() => {
        setShowWin(false);
        setWinType(null);
        if (isLast) {
          setScreen('map');
        } else {
          loadExercise(currentExIdx + 1);
        }
      }, 1600);
    } else {
      setFeedback('erro');
      setWrongAnim(true);
      setTimeout(() => setWrongAnim(false), 300);
    }
  }, [currentPhaseId, currentExIdx, slots, completedPhases, loadExercise]);

  const resetExercise = useCallback(() => {
    loadExercise(currentExIdx);
  }, [currentExIdx, loadExercise]);

  return {
    screen,
    completedPhases,
    currentPhaseId,
    currentExIdx,
    slots,
    usedTidx,
    shuffledTokens,
    feedback,
    showWin,
    winType,
    wrongAnim,
    selectPhase,
    startExercises,
    goToMap,
    placeTokenInNextEmpty,
    dropOnSlot,
    removeSlot,
    checkAnswer,
    resetExercise,
  };
}
