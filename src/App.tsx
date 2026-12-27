import { useEffect, useState } from "react";
import CharacterCreationWithFriends from "./components/CharacterCreationWithFriends";
import IntroPage from "./components/IntroPage";
import StoryScreen from "./components/StoryScreen";
import { AMERICAN_NORTHWEST_LOCATION } from "./data/humanLocation";
import { applyNamedCharacterRoute, createInitialState } from "./engine/gameEngine";
import { clearLocalSave, loadLocalSave } from "./services/saveService";
import { normalizeMemories } from "./engine/memories";
import { restorePageSession, updatePageSession } from "./services/pageSession";
import type { GameState, PlayerCharacter } from "./types/game";

const withNorthwestHome = (character: PlayerCharacter): PlayerCharacter =>
  character.origin === "human"
    ? { ...character, humanLocation: AMERICAN_NORTHWEST_LOCATION }
    : character;

const normalizeSave = (saved: GameState | null): GameState | null => {
  if (!saved) return null;

  return normalizeMemories(applyNamedCharacterRoute({
    ...saved,
    character: withNorthwestHome(saved.character)
  }));
};

export default function App() {
  const [gameState, setGameState] = useState<GameState | null>(() => normalizeSave(restorePageSession()));
  const [hasEntered, setHasEntered] = useState(gameState !== null);
  const [savedGame, setSavedGame] = useState<GameState | null>(() => normalizeSave(loadLocalSave()));

  useEffect(() => {
    const sync = () => updatePageSession(gameState, hasEntered && !gameState);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [gameState, hasEntered]);

  const continueSavedGame = () => {
    if (!savedGame) return;

    setGameState(savedGame);
    setHasEntered(true);
  };

  const beginNewGame = () => {
    setGameState(null);
    setHasEntered(true);
  };

  const startGame = (character: PlayerCharacter) => {
    setGameState(createInitialState(withNorthwestHome(character)));
  };

  const restart = () => {
    clearLocalSave();
    setSavedGame(null);
    setGameState(null);
    setHasEntered(false);
  };

  if (!hasEntered) {
    return (
      <IntroPage
        hasSavedGame={savedGame !== null}
        onContinueSavedGame={continueSavedGame}
        onStartNewGame={beginNewGame}
      />
    );
  }

  if (!gameState) {
    return <CharacterCreationWithFriends onComplete={startGame} />;
  }

  return <StoryScreen state={gameState} onStateChange={setGameState} onRestart={restart} />;
}