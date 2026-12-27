import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_RELAY_DEVICE_ALARM",
  "origin": "human",
  "chapter": 1,
  "title": "Too Loud",
  "body": `You work the first connection free.

The second releases with a metallic snap.

When the final clamp comes loose, the device contracts around its remaining components and every purple light flashes at once.

{{relayDeviceCarry}}

A warning tone erupts from the casing.

It is not a quiet electronic chirp. The sound is sharp, mechanical, and loud enough to carry across the entire relay yard.

{{friendTwo}} stares at the device in your hands.

“That is going to bring every worker still here.”

{{friendOne}} is already moving toward the maintenance route.

“Run.”

The channel closes, but the warning tone continues.`,
  "choices": [
    {
      "id": "human_run_with_soundwave_relay_device",
      "label": "Run with the device before the workers reach you.",
      "nextSceneId": "HUMAN_SOUNDWAVE_ESCAPE_WITH_RELAY_DEVICE",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "completed_first_soundwave_contact",
          "value": true
        },
        {
          "type": "flag",
          "key": "relay_device_alarm_triggered",
          "value": true
        }
      ]
    }
  ]
};

export default page;
