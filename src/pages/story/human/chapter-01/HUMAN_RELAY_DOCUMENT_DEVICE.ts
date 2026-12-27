import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RELAY_DOCUMENT_DEVICE",
  "origin": "human",
  "chapter": 1,
  "title": "Evidence",
  "body": `You document everything you can without disturbing it.

The trio photographs the full device, each connection point, the Cybertronian markings, and the way the casing has been fitted beneath the damaged transformer housing.

{{friendOne}} sketches the parts that are difficult to capture from a single angle.

{{friendTwo}} records where the device was found and which sections of the relay station were damaged around it.

The evidence is not proof of what every component does.

It is proof that the Decepticons attached something unfamiliar to the power station and left it operating after the attack.

You keep the photographs and notes. The device remains where it was.`,
  "choices": [
    {
      "id": "human_return_to_relay_device_after_documenting",
      "label": "Return to the device and continue investigating.",
      "nextSceneId": "HUMAN_RELAY_DEVICE_HUB",
      "timeCostHours": 1
    }
  ]
};

export default page;
