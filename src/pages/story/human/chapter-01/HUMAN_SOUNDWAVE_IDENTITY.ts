import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_IDENTITY",
  "origin": "human",
  "chapter": 1,
  "title": "Soundwave",
  "speaker": "Soundwave",
  "body": `“Identify yourself first,” you say.

The pause lasts less than a second.

“Soundwave.”

The name means nothing to the three of you yet, but the way he gives it makes clear that he expects it to matter.

“Your identities remain unconfirmed.”`,
  "choices": [
    {
      "id": "human_tell_truth_after_soundwave_identity",
      "label": "Give your names and explain why you entered the site.",
      "nextSceneId": "HUMAN_SOUNDWAVE_TRUTH",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "stat",
          "group": "personality",
          "key": "honesty",
          "amount": 1
        }
      ]
    },
    {
      "id": "human_demand_answers_after_soundwave_identity",
      "label": "Ask Soundwave why the Decepticons attacked the relay station.",
      "nextSceneId": "HUMAN_SOUNDWAVE_DEMAND",
      "timeCostHours": 1
    },
    {
      "id": "human_cut_connection_after_soundwave_identity",
      "label": "End the connection now that you have his name.",
      "nextSceneId": "HUMAN_SOUNDWAVE_CUT_AND_RUN",
      "timeCostHours": 1
    }
  ]
};

export default page;
