import type { GameState } from "../types/game";
import { STORY } from "../pages/story";

const SESSION_KEY = "branching_game_current_page_v1";

// Hash routes work on GitHub Pages without a server-side rewrite.
export const pagePath = (id: string): string => "#/story/" + encodeURIComponent(id);

export function restorePageSession(): GameState | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const state = JSON.parse(raw) as GameState;
    // A pasted link, browser navigation, or altered hash cannot skip decisions.
    return STORY[state.currentSceneId] && location.hash === pagePath(state.currentSceneId)
      ? state : null;
  } catch {
    return null;
  }
}

export function updatePageSession(state: GameState | null, creating: boolean): void {
  const path = state ? pagePath(state.currentSceneId) : creating ? "#/character" : "#/";
  try {
    if (state) sessionStorage.setItem(SESSION_KEY, JSON.stringify(state));
    else sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Private browsing or full storage must not prevent play.
  }
  if (location.hash !== path) history.replaceState(null, "", path);
}
