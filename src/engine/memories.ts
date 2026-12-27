import { STORY } from "../pages/story";
import type { GameState, MemoryDefinition, StoryScene } from "../types/game";

// A memory describes an encounter the player experienced, not what an NPC secretly knows.
// Keep the first occurrence so a later encounter cannot erase earlier treatment.
export function remember(
  state: GameState, definition: MemoryDefinition, sceneId: string, elapsedHour: number | null
): GameState {
  const memories = state.memories ?? [];
  if (memories.some((memory) => memory.id === definition.id)) return state;
  return { ...state, memories: [...memories, { ...definition, sceneId, elapsedHour }] };
}

export function rememberPage(
  state: GameState, page: StoryScene | undefined, elapsedHour: number | null = state.elapsedHours
): GameState {
  return (page?.remember ?? []).reduce(
    (current, definition) => remember(current, definition, page!.id, elapsedHour), state
  );
}

// Migrate older saves from actual visited page IDs. Do not replay decisions or
// invent timestamps, standings, or outcomes from choices the player never made.
export function normalizeMemories(state: GameState): GameState {
  if (Array.isArray(state.memories)) return state;
  let migrated = { ...state, memories: [] } as GameState;
  for (const entry of state.history ?? []) {
    const [sceneId] = entry.split(":");
    migrated = rememberPage(migrated, STORY[sceneId], null);
  }
  return rememberPage(migrated, STORY[state.currentSceneId]);
}
