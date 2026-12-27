import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_GAIN_PROOF",
  "origin": "human",
  "chapter": 1,
  "title": "Proof Obtained",
  "speaker": "Soundwave",
  "body": `You say you wanted proof that the device remained connected to someone.

“Proof acquired.”

Soundwave does not mock the goal.

“Method inefficient. Result conclusive.”

The trio now knows the abandoned-looking unit was still part of an active Decepticon network.`,
  "choices": [
    {
      "id": "human_soundwave_gain_proof_assessment",
      "label": "Remain on the channel while Soundwave continues assessing the trio.",
      "nextSceneId": "HUMAN_SOUNDWAVE_INITIATOR",
      "timeCostHours": 1
    }
  ]
};

export default page;
