import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_LIE_MAINTAINED",
  "origin": "human",
  "chapter": 1,
  "title": "Deception Inefficient",
  "speaker": "Unknown Decepticon",
  "body": `You repeat the claim and refuse to provide names.

“Deception: inefficient.”

Soundwave does not argue. He does not need to.

The device has your voices, approximate sizes, movement patterns, and the fact that three humans entered the site deliberately.

“Information already acquired.”

The channel remains open, but he offers nothing further.`,
  "choices": [
    {
      "id": "human_leave_after_maintaining_lie",
      "label": "End the connection and get out of the relay yard.",
      "nextSceneId": "HUMAN_SOUNDWAVE_CUT_AND_RUN",
      "timeCostHours": 1
    },
    {
      "id": "human_change_to_truth_after_maintaining_lie",
      "label": "Change course and identify yourselves truthfully.",
      "nextSceneId": "HUMAN_SOUNDWAVE_TRUTH",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "admitted_lie_to_soundwave",
          "value": true
        }
      ]
    }
  ]
};

export default page;
