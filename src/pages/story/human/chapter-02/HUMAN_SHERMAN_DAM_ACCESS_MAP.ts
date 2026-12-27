import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SHERMAN_DAM_ACCESS_MAP",
  "origin": "human",
  "chapter": 2,
  "title": "No Easy Way Around",
  "body": `The trio studies every route on the map against what you can see and what the radio reports.

The main highways are blocked. Service roads feed into controlled checkpoints. Roads near the river are being used by emergency crews. The remaining terrain would require leaving the vehicle and crossing unfamiliar ground while military aircraft and Cybertronians move overhead.

A route around the first barricade may exist. A safe route to the dam does not.

{{friendOne}} folds the map back to the outer roads.

“Getting around one checkpoint is not the same as getting through all of this.”

{{friendTwo}} looks at you.

“So we decide together. No one pushes ahead because we already drove this far.”`,
  "choices": [
    {
      "id": "human_keep_searching_for_sherman_entry",
      "label": "Keep searching for a way into the secured area.",
      "nextSceneId": "HUMAN_SHERMAN_DAM_SEARCH_FOR_ENTRY",
      "timeCostHours": 2,
      "effects": [
        {
          "type": "flag",
          "key": "actively_searching_for_sherman_entry",
          "value": true
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "ambition",
          "amount": 1
        }
      ]
    },
    {
      "id": "human_return_to_sherman_observation_after_map",
      "label": "Stay outside the closures and watch from a safe distance.",
      "nextSceneId": "HUMAN_SHERMAN_DAM_OBSERVE_FROM_DISTANCE",
      "timeCostHours": 1
    },
    {
      "id": "human_turn_back_after_sherman_access_map",
      "label": "Accept that there is no safe route and turn back.",
      "nextSceneId": "HUMAN_SHERMAN_DAM_TURN_BACK",
      "timeCostHours": 1
    }
  ]
};

export default page;
