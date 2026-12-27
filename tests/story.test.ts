import assert from "node:assert/strict";
import { test } from "node:test";
import { STORY } from "../src/pages/story";
import { choose, createInitialState, meetsRequirement } from "../src/engine/gameEngine";
import { normalizeMemories } from "../src/engine/memories";
import { pagePath, restorePageSession, updatePageSession } from "../src/services/pageSession";
import type { PlayerCharacter, GameState } from "../src/types/game";

const character: PlayerCharacter = {
  name: "Raider", origin: "human", sex: "female",
  pronouns: { subject: "she", object: "her", possessive: "her" },
  startingEra: "earth_1984", backgroundOrFunction: "",
  friends: [{ id: "friendOne", name: "Prizm" }, { id: "friendTwo", name: "Juci" }]
};
const advance = (state: GameState, id: string) => {
  const choice = STORY[state.currentSceneId].choices.find(c => c.id === id);
  assert.ok(choice, id);
  return choose(state, choice);
};
const hasMemory = (state: GameState, id: string) => meetsRequirement(state, { type: "memory", id });

test("every page and redirect has a unique, valid destination", () => {
  assert.ok(Object.keys(STORY).length >= 139);
  for (const [id, page] of Object.entries(STORY)) {
    assert.equal(page.id, id);
    const ids = new Set<string>();
    for (const choice of page.choices) {
      assert.ok(!ids.has(choice.id), id + "/" + choice.id);
      ids.add(choice.id);
      for (const target of [choice.nextSceneId, choice.chanceRedirect?.nextSceneId,
        ...(choice.conditionalRedirects ?? []).map(redirect => redirect.nextSceneId)]) {
        if (target) assert.ok(STORY[target], id + " -> " + target);
      }
    }
  }
});

test("declined Autobot help is remembered, carried across factions, and not assigned to unrelated players", () => {
  let state = { ...createInitialState(character), currentSceneId: "HUMAN_OPTIMUS_ARRIVES" };
  state = advance(state, "human_ask_what_help_is_needed");
  assert.ok(hasMemory(state, "autobots_declined_help"));
  assert.ok(!hasMemory(createInitialState(character), "autobots_declined_help"));
  state = advance(state, "human_accept_no_help_needed");
  const before = state.elapsedHours;
  state = advance(state, "human_home_search_decepticons");
  assert.equal(state.currentSceneId, "HUMAN_RELAY_TRIP_PREPARATION");
  assert.ok(state.elapsedHours > before);
  assert.ok(hasMemory(state, "autobots_declined_help"));
  const passages = STORY[state.currentSceneId].memoryParagraphs ?? [];
  assert.ok(passages.some(p => p.requirements.every(r => meetsRequirement(state, r))));
  assert.ok(!passages.some(p => p.requirements.every(r => meetsRequirement(createInitialState(character), r))));
  assert.ok(hasMemory(normalizeMemories(JSON.parse(JSON.stringify(state))), "autobots_declined_help"));
  assert.equal(state.flags.named_character_route, "raider");
});

test("a refusal, later acceptance, and previous memory coexist", () => {
  let state = { ...createInitialState(character), currentSceneId: "HUMAN_OPTIMUS_ARRIVES" };
  state = advance(state, "human_say_accept_the_risk");
  state = advance(state, "human_q1_no");
  assert.ok(hasMemory(state, "autobots_refused_entry"));
  state = advance(state, "human_return_home_after_prime_refusal");
  state = { ...state, currentSceneId: "HUMAN_OPTIMUS_ARRIVES" };
  state = advance(state, "human_agree_to_ark_rules");
  assert.ok(hasMemory(state, "autobots_refused_entry"));
  assert.ok(hasMemory(state, "autobots_granted_entry"));
});

test("old saves recover observed encounters without changing inventory, time, or flags", () => {
  const state = createInitialState(character);
  const { memories: _, ...old } = {
    ...state, currentSceneId: "HUMAN_HOME_HUB", elapsedHours: 25,
    inventory: ["Backpack"], history: ["HUMAN_OPTIMUS_ALREADY_HAS_HELP:human_accept_no_help_needed"]
  };
  const migrated = normalizeMemories(old as GameState);
  assert.ok(hasMemory(migrated, "autobots_declined_help"));
  assert.equal(migrated.memories[0].elapsedHour, null);
  assert.equal(migrated.elapsedHours, 25);
  assert.deepEqual(migrated.inventory, old.inventory);
  assert.deepEqual(migrated.flags, old.flags);
  assert.equal(normalizeMemories(migrated).memories.length, 1);
});

test("page reload restores the current session only, not an unearned destination", () => {
  const storage = new Map<string, string>();
  const fakeLocation = { hash: "#/" };
  Object.assign(globalThis, {
    sessionStorage: { setItem: (k: string, v: string) => storage.set(k, v), getItem: (k: string) => storage.get(k) ?? null, removeItem: (k: string) => storage.delete(k) },
    location: fakeLocation,
    history: { replaceState: (_: unknown, __: string, path: string) => { fakeLocation.hash = path; } }
  });
  const state = createInitialState(character);
  updatePageSession(state, false);
  assert.equal(fakeLocation.hash, pagePath(state.currentSceneId));
  assert.deepEqual(restorePageSession(), state);
  fakeLocation.hash = pagePath("HUMAN_ARK_ENTRY_OPEN");
  assert.equal(restorePageSession(), null);
  updatePageSession(state, false);
  assert.deepEqual(restorePageSession(), state);
  updatePageSession(null, false);
  assert.equal(restorePageSession(), null);
});
