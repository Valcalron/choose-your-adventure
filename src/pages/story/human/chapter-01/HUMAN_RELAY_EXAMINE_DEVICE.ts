import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RELAY_EXAMINE_DEVICE",
  "origin": "human",
  "chapter": 1,
  "title": "A Separate Pulse",
  "body": `The three of you study the device without touching it.

Most of its connections were driven into the station to measure, collect, or redirect energy. Several are burned out. A few are still drawing a small amount of power.

One pulsing section does not appear to control the transfer equipment.

{{friendOne}} follows the narrow line leading away from it.

“That part is separate.”

{{friendTwo}} watches the regular purple pulse.

“A transmitter?”

“Or a receiver,” you say.

You cannot read the Cybertronian markings, but you now know which part of the device is most likely to communicate with something beyond the relay yard.

Nothing forces you to activate it yet.`,
  "choices": [
    {
      "id": "human_return_to_relay_device_after_examining",
      "label": "Return to the other investigation options.",
      "nextSceneId": "HUMAN_RELAY_DEVICE_HUB",
      "timeCostHours": 1
    }
  ]
};

export default page;
