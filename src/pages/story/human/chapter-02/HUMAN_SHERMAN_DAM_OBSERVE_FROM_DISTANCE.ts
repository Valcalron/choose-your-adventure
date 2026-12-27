import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SHERMAN_DAM_OBSERVE_FROM_DISTANCE",
  "origin": "human",
  "chapter": 2,
  "title": "Outside the Line",
  "body": `The trio stays outside the marked closure and searches for a legal place to stop.

From this distance, the dam itself remains hidden by terrain, smoke, and the emergency perimeter. You can see aircraft, hear distant impacts, and follow changing reports over the radio, but no safe path leads directly into the operation.

Remaining here may provide a chance to see one of the factions moving beyond the main battle. It also means accepting that the trio may wait for hours and see nothing useful.`,
  "choices": [
    {
      "id": "human_continue_observing_sherman_perimeter",
      "label": "Keep watching from outside the emergency line.",
      "nextSceneId": "HUMAN_SHERMAN_DAM_PERIMETER_WATCH",
      "timeCostHours": 2,
      "effects": [
        {
          "type": "flag",
          "key": "continued_sherman_perimeter_watch",
          "value": true
        }
      ]
    },
    {
      "id": "human_reconsider_and_leave_sherman_perimeter",
      "label": "Reconsider and begin the drive home.",
      "nextSceneId": "HUMAN_SHERMAN_DAM_TURN_BACK",
      "timeCostHours": 1
    }
  ]
};

export default page;
