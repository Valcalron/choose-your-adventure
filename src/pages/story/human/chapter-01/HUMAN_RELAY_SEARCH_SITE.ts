import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RELAY_SEARCH_SITE",
  "origin": "human",
  "chapter": 1,
  "title": "What the Attack Left Behind",
  "body": `You leave the device untouched and search the rest of the relay yard.

Deep Cybertronian footprints cross the scorched ground. Transformation marks cut into the road where enormous bodies shifted between vehicle and robot modes.

Burned channels run through equipment that was never designed to carry so much energy at once.

Near a collapsed support, {{friendOne}} finds a small piece of dark metal unlike anything used at the station. It appears to have broken from a larger Cybertronian assembly.

{{friendTwo}} studies the positions of the tracks.

“One of them stayed near the relay equipment while the others moved around the site.”

The damage supports that conclusion. Someone operated the equipment while the attack continued around them.

You take the discarded component and return to the pulsing device.

{{relayComponentCarry}}`,
  "choices": [
    {
      "id": "human_return_to_relay_device_after_searching",
      "label": "Return to the device with what you found.",
      "nextSceneId": "HUMAN_RELAY_DEVICE_HUB",
      "timeCostHours": 1
    }
  ]
};

export default page;
