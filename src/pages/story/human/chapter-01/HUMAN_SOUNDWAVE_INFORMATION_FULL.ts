import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_INFORMATION_FULL",
  "origin": "human",
  "chapter": 1,
  "title": "Useful Detail",
  "speaker": "Soundwave",
  "body": `You share the complete account available to the trio.

Soundwave compares every statement with the relay unit's telemetry.

“Consistency: high. Information value: limited but verified.”

He records both the facts and the willingness to disclose them.

“Cooperation noted.”`,
  "choices": [
    {
      "id": "human_soundwave_information_full_assessment",
      "label": "Remain on the channel while Soundwave continues assessing the trio.",
      "nextSceneId": "HUMAN_SOUNDWAVE_INITIATOR",
      "timeCostHours": 1
    }
  ]
};

export default page;
