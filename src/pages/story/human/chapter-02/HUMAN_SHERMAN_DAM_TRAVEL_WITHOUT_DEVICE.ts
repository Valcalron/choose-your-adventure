import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SHERMAN_DAM_TRAVEL_WITHOUT_DEVICE",
  "origin": "human",
  "chapter": 2,
  "title": "The Long Drive",
  "body": `The trio has no working Decepticon communicator to try.

The radio becomes your only connection to the attack. Reports change as the drive continues: new road closures, expanding power failures, military aircraft, and warnings for civilians to remain away from the river corridor.

There is nothing to do except keep moving and hope the routes ahead remain open long enough to reach the outer emergency perimeter.`,
  "choices": [
    {
      "id": "human_finish_drive_to_sherman_without_device",
      "label": "Continue toward the outer closures.",
      "nextSceneId": "HUMAN_SHERMAN_DAM_DECEPTICON_ROUTE",
      "timeCostHours": 8
    }
  ]
};

export default page;
