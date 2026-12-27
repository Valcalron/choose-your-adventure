import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_INFORMATION_PUBLIC",
  "origin": "human",
  "chapter": 1,
  "title": "Nothing He Could Not Hear",
  "speaker": "Soundwave",
  "body": `You repeat only what public broadcasts have already established.

“Information redundant.”

Soundwave identifies the restriction immediately.

“Private observations withheld. Caution noted.”

He does not gain much, but he learns that the trio understands the value of controlling information.`,
  "choices": [
    {
      "id": "human_soundwave_information_public_assessment",
      "label": "Remain on the channel while Soundwave continues assessing the trio.",
      "nextSceneId": "HUMAN_SOUNDWAVE_INITIATOR",
      "timeCostHours": 1
    }
  ]
};

export default page;
