import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_SILENCE",
  "origin": "human",
  "chapter": 1,
  "title": "Silence Is Still Information",
  "speaker": "Unknown Decepticon",
  "body": `None of you answers.

The device continues its faint electronic tone.

Then the speaker states what he already knows.

“Three organic life-signs confirmed.”

A brief pause follows.

“Silence does not prevent observation.”

He does not fill the quiet with explanations. He waits to see which of you breaks first.`,
  "choices": [
    {
      "id": "human_identify_after_silence",
      "label": "Break the silence and identify the trio.",
      "nextSceneId": "HUMAN_SOUNDWAVE_TRUTH",
      "timeCostHours": 1
    },
    {
      "id": "human_ask_identity_after_silence",
      "label": "Ask who is watching you.",
      "nextSceneId": "HUMAN_SOUNDWAVE_IDENTITY",
      "timeCostHours": 1
    },
    {
      "id": "human_remain_silent_and_run",
      "label": "Reveal nothing, break the connection, and run.",
      "nextSceneId": "HUMAN_SOUNDWAVE_CUT_AND_RUN",
      "timeCostHours": 1
    }
  ]
};

export default page;
