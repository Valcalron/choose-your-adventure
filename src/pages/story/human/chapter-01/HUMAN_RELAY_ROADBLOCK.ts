import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RELAY_ROADBLOCK",
  "origin": "human",
  "chapter": 1,
  "title": "The Checkpoint",
  "body": `A police officer signals for the vehicle to stop before it reaches the temporary barriers.

You ask whether civilians are being allowed into the relay station.

The answer is immediate: no.

The site is unstable, emergency crews are still working, and no one without official authorization is being admitted. The officer directs you toward the open lane leading away from the checkpoint.

{{friendOne}} waits until the officer steps back before speaking.

“We asked. Now we either leave, or we find another way after we are out of sight.”`,
  "choices": [
    {
      "id": "human_accept_relay_roadblock_and_leave",
      "label": "Accept the refusal, turn around, and leave.",
      "nextSceneId": "HUMAN_RELAY_TURN_BACK",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "accepted_relay_roadblock",
          "value": true
        }
      ]
    },
    {
      "id": "human_leave_roadblock_for_maintenance_route",
      "label": "Drive away from the checkpoint, park out of sight, and use the maintenance route.",
      "nextSceneId": "HUMAN_RELAY_DEVICE_HUB",
      "timeCostHours": 2,
      "effects": [
        {
          "type": "flag",
          "key": "circumvented_relay_roadblock",
          "value": true
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "curiosity",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "ambition",
          "amount": 1
        }
      ]
    }
  ]
};

export default page;
