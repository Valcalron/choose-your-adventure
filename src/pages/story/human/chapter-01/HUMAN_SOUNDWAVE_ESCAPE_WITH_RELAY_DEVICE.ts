import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_ESCAPE_WITH_RELAY_DEVICE",
  "origin": "human",
  "chapter": 1,
  "title": "Run for the Highway",
  "body": `The three of you run together.

The alarm continues to sound from the Cybertronian device as you cut between damaged structures and drop into the drainage route used to enter the site.

Voices rise behind you. A worker shouts for someone to check the maintenance side of the perimeter.

The trio does not stop.

You carry the device beneath the temporary fencing and climb out beside the highway beyond the final barricade.

Only then does the warning tone finally cut off.

The relay unit is still active. Its purple light returns to a slow, steady pulse in your hands.`,
  "choices": [
    {
      "id": "human_reach_highway_with_soundwave_device",
      "label": "Keep moving toward the vehicle outside the perimeter.",
      "nextSceneId": "HUMAN_RELAY_OUTSIDE_PERIMETER",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "chapter_one_complete",
          "value": true
        },
        {
          "type": "flag",
          "key": "completed_decepticon_chapter_one",
          "value": true
        }
      ]
    }
  ]
};

export default page;
