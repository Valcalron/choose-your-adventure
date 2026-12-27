import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SHERMAN_DAM_PERIMETER_WATCH",
  "origin": "human",
  "chapter": 2,
  "title": "Between the Lines",
  "body": `The trio settles into cover with another secured line still ahead.

Whether you remained outside the marked closure or found a way beyond the first barricade, Sherman Dam itself remains protected by deeper checkpoints, emergency traffic, and an active Cybertronian battle.

Aircraft cross overhead. Distant impacts carry through the terrain. Emergency vehicles continue moving along the controlled routes.

You have found a way farther in than ordinary traffic can go. You have not found a safe path to the dam.

For now, the three of you watch for movement away from the main operation and avoid drawing attention from the patrols between you and the river corridor.`,
  "choices": [
    {
      "id": "human_leave_between_sherman_lines",
      "label": "Backtrack before the next patrol reaches this area.",
      "nextSceneId": "HUMAN_SHERMAN_DAM_TURN_BACK",
      "timeCostHours": 1
    },
    {
      "id": "human_continue_studying_inner_sherman_security",
      "label": "Remain concealed and study the deeper security line.",
      "nextSceneId": "HUMAN_SHERMAN_DAM_ACCESS_MAP",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "studied_inner_sherman_security",
          "value": true
        }
      ]
    }
  ]
};

export default page;
