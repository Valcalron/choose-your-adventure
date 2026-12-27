import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_CONTACT_END",
  "origin": "human",
  "chapter": 1,
  "title": "Recorded",
  "speaker": "Soundwave",
  "body": `“Data retained,” Soundwave says.

The purple lights contract into a single narrow point.

“Further contact: possible.”

The channel closes.

The device returns to its slow pulse, but the three of you now understand what that pulse means.

It was never abandoned in the ordinary sense.

It was still connected to someone.

Soundwave received the alert the instant you activated it, listened to every answer, and kept whatever the device could learn about you.`,
  "choices": [
    {
      "id": "human_leave_after_soundwave_contact",
      "label": "Leave the relay site before anyone else arrives.",
      "nextSceneId": "HUMAN_RELAY_RETURN_HOME",
      "timeCostHours": 2,
      "effects": [
        {
          "type": "flag",
          "key": "completed_first_soundwave_contact",
          "value": true
        }
      ],
      "requirements": [
        {
          "type": "flag",
          "key": "relay_guard_interrupted_soundwave",
          "equals": false
        }
      ]
    },
    {
      "id": "human_finish_soundwave_contact_with_worker_present",
      "label": "Turn back to the worker and cooperate now that the channel is closed.",
      "nextSceneId": "HUMAN_RELAY_CAUGHT_COOPERATE",
      "timeCostHours": 1,
      "requirements": [
        {
          "type": "flag",
          "key": "relay_guard_interrupted_soundwave",
          "equals": true
        }
      ],
      "effects": [
        {
          "type": "flag",
          "key": "relay_worker_witnessed_soundwave",
          "value": true
        },
        {
          "type": "inventory_remove",
          "item": "Recovered Decepticon relay device"
        }
      ]
    }
  ]
};

export default page;
