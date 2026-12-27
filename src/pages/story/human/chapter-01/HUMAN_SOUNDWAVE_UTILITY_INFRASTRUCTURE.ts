import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_UTILITY_INFRASTRUCTURE",
  "origin": "human",
  "chapter": 1,
  "title": "Local Systems",
  "speaker": "Soundwave",
  "body": `You offer knowledge of roads, power distribution, maintenance access, and the way human infrastructure is actually used rather than merely how it appears on a map.

“Utility category: logistical.”

“Verification required.”

Soundwave records the offer without accepting it.

“Potential retained.”`,
  "choices": [
    {
      "id": "human_soundwave_utility_infrastructure_assessment",
      "label": "Remain on the channel while Soundwave continues assessing the trio.",
      "nextSceneId": "HUMAN_SOUNDWAVE_INITIATOR",
      "timeCostHours": 1
    }
  ]
};

export default page;
