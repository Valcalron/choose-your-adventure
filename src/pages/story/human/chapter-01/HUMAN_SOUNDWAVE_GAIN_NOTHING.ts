import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_GAIN_NOTHING",
  "origin": "human",
  "chapter": 1,
  "title": "The Answer Was Enough",
  "speaker": "Soundwave",
  "body": `You say you expected nothing beyond an answer.

“Expectation fulfilled.”

Soundwave pauses.

“Continued engagement indicates secondary interest.”

He has already noticed that the trio remained after receiving the answer they claimed was sufficient.

“Interest recorded.”`,
  "choices": [
    {
      "id": "human_soundwave_gain_nothing_assessment",
      "label": "Remain on the channel while Soundwave continues assessing the trio.",
      "nextSceneId": "HUMAN_SOUNDWAVE_INITIATOR",
      "timeCostHours": 1
    }
  ]
};

export default page;
