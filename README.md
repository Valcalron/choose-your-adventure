# Choose Your Adventure

A mobile-friendly branching narrative roleplaying game starter built with React, TypeScript, Vite, and Supabase.

## Included

- Human or Cybertronian origin selection
- Human male/female and Cybertronian mech/femme choices
- Human appearance fields
- G1-style Cybertronian frame appearance fields
- Cybertronian alternate-mode categories and specific forms
- Two player-named persistent friends
- Separate relationship tracking for each friend
- Human 1984 opening
- Cybertronian early-war opening
- Branching story engine
- Hidden faction, personality, flag, relationship, and inventory state
- Local save support
- Optional Supabase cloud-save support
- Supabase SQL schema with row-level security
- Responsive phone layout

## Start Locally

1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env`.
3. Enter your Supabase URL and anon key.
4. Install and run:

```bash
npm install
npm run dev
```

The app still runs without Supabase credentials. In that mode, it uses local browser storage.

## Set Up Supabase

Open the Supabase SQL Editor and run:

```text
supabase/migrations/001_initial_schema.sql
```

You can then run `supabase/seed.sql`, though the active story pages are bundled locally in `src/pages/story/`.

## Next Recommended Features

1. Supabase authentication screen
2. Multiple save slots
3. Optional online story editor (individual page files already exist)
4. Writer/admin scene editor
5. Conditional appearance references in dialogue
6. Deeper friend personalities, reactions, and faction limits
7. Faction membership progression
8. Human conversion route
9. Portrait and background storage
10. Capacitor packaging for Android and iOS

## Writing the story, one page at a time

The opening is in `src/components/IntroPage.tsx`. Each story page is its own file under
`src/pages/story/<origin>/chapter-XX/<PAGE_ID>.ts`.

For example:

- `human/chapter-01/HUMAN_START.ts`: the human opening.
- `human/chapter-01/HUMAN_HOUND_INTERCEPTION.ts`: meeting Hound.
- `human/chapter-01/HUMAN_OPTIMUS_ALREADY_HAS_HELP.ts`: the rejected offer of help.
- `human/chapter-02/HUMAN_SHERMAN_DAM_NEWS.ts`: the breaking news.
- `cybertronian/chapter-01/CYBER_START.ts`: the Cybertronian opening.

Open the individual file to edit the prose, choices, and consequences. To add a page,
create a file with a unique ID and register it in `src/pages/story/index.ts`.
Choices link to another page with `nextSceneId`; IDs are permanent save identifiers,
so do not rename existing IDs. The character, friends, time, inventory, and relationships
travel with the player. Chapter folders organize the existing authored chapter metadata;
the in-game chapter-one-complete flag still controls the chapter shown on screen.

### Remembering encounters

A page may specify `remember` with an ID, actor, faction, tone and factual description.
The engine records it on arrival. A character's experience is not erased by visiting the
other faction or later receiving different treatment. It is recorded separately from
relationship/faction scores. The Memories button shows only encountered events.

Example page properties:

```ts
remember: [{
  id: "autobots_declined_help",
  faction: "autobot",
  actor: "Optimus Prime",
  tone: "negative",
  description: "Optimus said the Autobots did not need additional human assistance."
}],
```

A later page can add conditional prose:

```ts
memoryParagraphs: [{
  requirements: [{ type: "memory", id: "autobots_declined_help" }],
  body: "You remember your offer of help being turned down."
}],
```

Use the same memory requirement in a choice or conditional redirect to unlock an
option or route. Set `present: false` to require the absence of the memory.
A choice can record an event directly using `{ type: "remember", memory: ... }`.
Use flags and relationship scores for what NPCs know and how they respond; do not
assume the player's memory gives an NPC that knowledge.

The game keeps the first occurrence of each memory ID. Existing local saves retain
their page IDs, character data, and state; known encounter memories are recovered from
visited-page history, with old timestamps left unknown. Save writes the entire state.
Refreshing the current page in the same tab restores the live session, but a pasted
page URL cannot bypass choices. A separate saved game remains available through the
intro's Continue button.

Story text supports existing replacement tokens such as `{{player}}`,
`{{friendOne}}`, and `{{friendTwo}}`. Choices still support hour costs, stat and flag
effects, inventory, conditional redirects, and chance redirects.

Run the page-link and memory tests before publishing:

```bash
npm test
npm run build
```

## Publish with GitHub Pages

The included `.github/workflows/deploy.yml` builds and publishes the app whenever `main` is updated.

In the GitHub repository:

1. Open **Settings → Secrets and variables → Actions**.
2. Add `VITE_SUPABASE_URL`.
3. Add `VITE_SUPABASE_ANON_KEY`.
4. Open **Settings → Pages**.
5. Set the source to **GitHub Actions**.
6. Push to `main`.

Do not place the Supabase service-role key in the app or GitHub Pages secrets. The browser app uses only the public anon key together with row-level security.