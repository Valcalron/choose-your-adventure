import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_UTILITY_REQUIREMENTS",
  "origin": "human",
  "chapter": 1,
  "title": "No Assignment Yet",
  "speaker": "Soundwave",
  "body": `“What would you require us to do?” you ask.

“No assignment authorized.”

Soundwave will not hand unknown humans a task merely because they volunteered.

“Future contact contingent upon demonstrated competence and controlled risk.”

The relay unit emits a single confirming tone.

“Offer retained.”`,
  "choices": [
    {
      "id": "human_soundwave_utility_requirements_assessment",
      "label": "Remain on the channel while Soundwave continues assessing the trio.",
      "nextSceneId": "HUMAN_SOUNDWAVE_INITIATOR",
      "timeCostHours": 1
    }
  ]
};

export default page;
