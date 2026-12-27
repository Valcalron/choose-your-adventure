import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_GAIN_NEGOTIATION",
  "origin": "human",
  "chapter": 1,
  "title": "Negotiation Requires Leverage",
  "speaker": "Soundwave",
  "body": `You say that contact might allow negotiation.

“Negotiation requires value, leverage, or mutual need.”

Soundwave has identified none of those yet.

“Current position: inquiry without leverage.”

He does not dismiss negotiation forever. He dismisses the idea that merely opening the channel was enough.`,
  "choices": [
    {
      "id": "human_soundwave_gain_negotiation_assessment",
      "label": "Remain on the channel while Soundwave continues assessing the trio.",
      "nextSceneId": "HUMAN_SOUNDWAVE_INITIATOR",
      "timeCostHours": 1
    }
  ]
};

export default page;
