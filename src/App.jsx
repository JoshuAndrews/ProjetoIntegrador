import { useGameState } from './hooks/useGameState';
import MapScreen from './components/MapScreen';
import ExplanationScreen from './components/ExplanationScreen';
import ExerciseScreen from './components/ExerciseScreen';
import WinOverlay from './components/WinOverlay';

export default function App() {
  const game = useGameState();

  return (
    <div id="app">
      {game.screen === 'map' && (
        <MapScreen
          completedPhases={game.completedPhases}
          onSelectPhase={game.selectPhase}
        />
      )}
      {game.screen === 'explanation' && (
        <ExplanationScreen
          phaseId={game.currentPhaseId}
          onStart={game.startExercises}
          onBack={game.goToMap}
        />
      )}
      {game.screen === 'exercise' && (
        <ExerciseScreen
          phaseId={game.currentPhaseId}
          currentExIdx={game.currentExIdx}
          slots={game.slots}
          usedTidx={game.usedTidx}
          shuffledTokens={game.shuffledTokens}
          feedback={game.feedback}
          wrongAnim={game.wrongAnim}
          onRemoveSlot={game.removeSlot}
          onDropSlot={game.dropOnSlot}
          onPlaceToken={game.placeTokenInNextEmpty}
          onCheck={game.checkAnswer}
          onReset={game.resetExercise}
          onBack={game.goToMap}
        />
      )}
      {game.showWin && <WinOverlay winType={game.winType} />}
    </div>
  );
}
