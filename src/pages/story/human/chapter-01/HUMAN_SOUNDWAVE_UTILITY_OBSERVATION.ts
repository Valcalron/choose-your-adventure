import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_UTILITY_OBSERVATION",
  "origin": "human",
  "chapter": 1,
  "title": "Patterns in Public",
  "speaker": "Soundwave",
  "body": `You offer to monitor television, radio, newspapers, road closures, and emergency reports for patterns the Decepticons may not immediately recognize.

“Utility category: open-source observation.”

“Risk: misinformation. Advantage: human context.”

He records the proposal.

“Potential retained.”`,
  "choices": [
    {
      "id": "human_soundwave_utility_observation_assessment",
      "label": "Remain on the channel while Soundwave continues assessing the trio.",
      "nextSceneId": "HUMAN_SOUNDWAVE_INITIATOR",
      "timeCostHours": 1
    }
  ]
};

export default page;
