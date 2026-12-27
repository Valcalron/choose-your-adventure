import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_GAIN_CONTACT",
  "origin": "human",
  "chapter": 1,
  "title": "Contact Achieved",
  "speaker": "Soundwave",
  "body": `You admit that reaching a Decepticon directly was the goal.

“Contact achieved.”

The statement sounds less like approval than confirmation of a completed test.

“Consequences not yet determined.”

Soundwave records that the trio approached deliberately rather than by accident.`,
  "choices": [
    {
      "id": "human_soundwave_gain_contact_assessment",
      "label": "Remain on the channel while Soundwave continues assessing the trio.",
      "nextSceneId": "HUMAN_SOUNDWAVE_INITIATOR",
      "timeCostHours": 1
    }
  ]
};

export default page;
