import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_DEMAND",
  "origin": "human",
  "chapter": 1,
  "title": "Minimal Answers",
  "speaker": "Unknown Decepticon",
  "body": `“Why did you attack this station?” you ask. “What was this device doing?”

The reply is precise and almost insultingly brief.

“Energy acquisition.”

A second light on the device pulses.

“Unit function: monitoring, measurement, communication.”

That confirms more than the public reports could have told you. The Decepticons came for energy, and the device was capable of reporting back after they left.

“Your authority to demand information: none.”

The speaker returns to his own question.

“Identify yourselves.”`,
  "choices": [
    {
      "id": "human_identify_after_soundwave_answers",
      "label": "Give your names now that he answered.",
      "nextSceneId": "HUMAN_SOUNDWAVE_TRUTH",
      "timeCostHours": 1
    },
    {
      "id": "human_ask_name_after_soundwave_answers",
      "label": "Ask who is speaking before saying anything else.",
      "nextSceneId": "HUMAN_SOUNDWAVE_IDENTITY",
      "timeCostHours": 1
    },
    {
      "id": "human_leave_after_soundwave_answers",
      "label": "Take the answers and cut the connection.",
      "nextSceneId": "HUMAN_SOUNDWAVE_CUT_AND_RUN",
      "timeCostHours": 1
    }
  ]
};

export default page;
