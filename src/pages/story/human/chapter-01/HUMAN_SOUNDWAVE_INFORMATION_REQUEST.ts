import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_INFORMATION_REQUEST",
  "origin": "human",
  "chapter": 1,
  "title": "What Has Value",
  "speaker": "Soundwave",
  "body": `“What information would make us useful?” you ask.

“Information unavailable through Decepticon observation.”

He lists no specific target.

“Human access. Local interpretation. Behavioral context. Verification.”

The answer explains the categories without giving the trio an assignment.

“Capability not yet established.”`,
  "choices": [
    {
      "id": "human_soundwave_information_request_assessment",
      "label": "Remain on the channel while Soundwave continues assessing the trio.",
      "nextSceneId": "HUMAN_SOUNDWAVE_INITIATOR",
      "timeCostHours": 1
    }
  ]
};

export default page;
