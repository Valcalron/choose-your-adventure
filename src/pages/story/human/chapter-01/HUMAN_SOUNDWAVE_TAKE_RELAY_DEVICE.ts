import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_TAKE_RELAY_DEVICE",
  "origin": "human",
  "chapter": 1,
  "title": "One Final Instruction",
  "speaker": "Soundwave",
  "body": `Soundwave does not close the channel.

A sequence of lights travels across the relay unit as though he is checking it one final time.

“Assessment complete.”

The purple pulse steadies.

“Relay unit: no longer required at current location.”

{{friendOne}} looks from the device to the speaker grille.

“You want us to take it?”

“Correct.”

The instruction is direct.

“Remove the unit. Retain it.”`,
  "remember": [
    {
      "id": "soundwave_authorized_device",
      "actor": "Soundwave",
      "faction": "decepticon",
      "tone": "positive",
      "description": "Soundwave authorized you to take the device with you."
    }
  ],
  "choices": [
    {
      "id": "human_remove_relay_device_for_soundwave",
      "label": "Follow Soundwave's instruction and remove the device.",
      "nextSceneId": "HUMAN_SOUNDWAVE_RELAY_DEVICE_ALARM",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "removed_relay_device",
          "value": true
        },
        {
          "type": "flag",
          "key": "removed_relay_device_for_soundwave",
          "value": true
        },
        {
          "type": "inventory_add",
          "item": "Recovered Decepticon relay device"
        }
      ]
    }
  ]
};

export default page;
