import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RELAY_CAUGHT_COOPERATE",
  "origin": "human",
  "chapter": 1,
  "title": "Escorted Out",
  "body": `You admit that the three of you slipped past the roadblocks to investigate the attack site.

The worker is angry, but the damaged station concerns him more than punishing three civilians.

He orders all of you away from the unfamiliar machinery and calls for another worker to escort the trio through the damaged yard.

Anything physically removed from the station stays behind. Photographs, sketches, and memories are harder to take away.

The workers walk all three of you past the maintenance gate, through the temporary checkpoint, and beyond the final barricade.

They leave the trio on the shoulder of the highway outside the closed perimeter.

The investigation ends earlier than planned, but it does not end empty-handed.`,
  "choices": [
    {
      "id": "human_reach_highway_after_relay_worker_cooperation",
      "label": "Regroup on the highway outside the perimeter.",
      "nextSceneId": "HUMAN_RELAY_OUTSIDE_PERIMETER",
      "timeCostHours": 1
    }
  ]
};

export default page;
