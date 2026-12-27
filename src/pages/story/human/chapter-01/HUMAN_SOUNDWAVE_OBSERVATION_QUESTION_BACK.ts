import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_OBSERVATION_QUESTION_BACK",
  "origin": "human",
  "chapter": 1,
  "title": "Operational Supervision",
  "speaker": "Unknown Decepticon",
  "body": `“Why did one of you stay near the machinery?” you ask.

“Energy-transfer supervision.”

The reply confirms that the track pattern was correctly understood.

“Observation validated.”

He provides no name for the Decepticon who operated the equipment and no explanation of the larger plan.

“Identify yourselves.”`,
  "choices": [
    {
      "id": "human_tell_soundwave_truth",
      "label": "Give your names and admit that you deliberately came to investigate.",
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
      "id": "human_ask_soundwave_identity",
      "label": "Refuse to identify yourselves until the speaker does.",
      "nextSceneId": "HUMAN_SOUNDWAVE_IDENTITY",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "stat",
          "group": "personality",
          "key": "leadership",
          "amount": 1
        }
      ]
    },
    {
      "id": "human_lie_to_soundwave",
      "label": "Claim to be workers assigned to inspect the damaged relay station.",
      "nextSceneId": "HUMAN_SOUNDWAVE_LIE",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "lied_to_soundwave_at_first_contact",
          "value": true
        }
      ]
    },
    {
      "id": "human_demand_answers_from_soundwave",
      "label": "Demand to know why the Decepticons attacked and what the device was doing.",
      "nextSceneId": "HUMAN_SOUNDWAVE_DEMAND",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "stat",
          "group": "personality",
          "key": "aggression",
          "amount": 1
        }
      ]
    },
    {
      "id": "human_cut_soundwave_connection",
      "label": "Break the connection and run.",
      "nextSceneId": "HUMAN_SOUNDWAVE_CUT_AND_RUN",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "cut_first_soundwave_contact_short",
          "value": true
        }
      ]
    },
    {
      "id": "human_stay_silent_with_soundwave",
      "label": "Stay silent and see what the speaker reveals.",
      "nextSceneId": "HUMAN_SOUNDWAVE_SILENCE",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "stat",
          "group": "personality",
          "key": "curiosity",
          "amount": 1
        }
      ]
    }
  ]
};

export default page;
