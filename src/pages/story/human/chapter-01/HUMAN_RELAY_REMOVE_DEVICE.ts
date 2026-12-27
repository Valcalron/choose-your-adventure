import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RELAY_REMOVE_DEVICE",
  "origin": "human",
  "chapter": 1,
  "title": "Take It With You",
  "body": `You decide not to leave the Decepticon device attached to the station.

The first connection resists. The second releases with a metallic snap. When the final clamp comes free, the casing contracts around its remaining components as though protecting itself.

Every purple light flashes once.

A warning tone begins.

No voice answers. You do not know whether the signal stayed local or was transmitted elsewhere.

What you do know is that the device is no longer hidden beneath the transformer housing, and the warning tone is loud enough to attract the emergency crews if it continues.

The three of you carry it out together.`,
  "choices": [
    {
      "id": "human_escape_with_relay_device",
      "label": "Escape with the recovered device before the crews find you.",
      "nextSceneId": "HUMAN_RELAY_RETURN_HOME",
      "timeCostHours": 3,
      "effects": [
        {
          "type": "flag",
          "key": "escaped_with_relay_device",
          "value": true
        }
      ]
    }
  ]
};

export default page;
