import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_UTILITY_INTERMEDIARY",
  "origin": "human",
  "chapter": 1,
  "title": "Between Two Species",
  "speaker": "Soundwave",
  "body": `You offer to explain human reactions and communicate with people who might panic or misunderstand Cybertronian intentions.

“Intermediary function: premature.”

The refusal is not absolute.

“Trust insufficient. Access unverified. Communication ability demonstrated.”

He records the possibility for later.`,
  "choices": [
    {
      "id": "human_soundwave_utility_intermediary_assessment",
      "label": "Remain on the channel while Soundwave continues assessing the trio.",
      "nextSceneId": "HUMAN_SOUNDWAVE_INITIATOR",
      "timeCostHours": 1
    }
  ]
};

export default page;
