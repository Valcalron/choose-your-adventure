import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_OPTIMUS_SAFETY_Q3",
  "origin": "human",
  "chapter": 1,
  "title": "The Final Condition",
  "speaker": "Optimus Prime",
  "body": `Optimus asks one final question.

“If helping us places either of your friends in danger, are you prepared to stop rather than press forward?”`,
  "choices": [
    {
      "id": "human_q3_yes",
      "label": "Yes.",
      "nextSceneId": "HUMAN_ARK_ENTRY_OPEN",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "optimus_safety_answer_three",
          "value": "yes"
        },
        {
          "type": "flag",
          "key": "passed_optimus_safety_test",
          "value": true
        },
        {
          "type": "flag",
          "key": "accepted_ark_safety_rules",
          "value": true
        },
        {
          "type": "stat",
          "group": "faction",
          "key": "autobot",
          "amount": 1
        }
      ]
    },
    {
      "id": "human_q3_no",
      "label": "No. Each of us should decide what risks to accept.",
      "nextSceneId": "HUMAN_OPTIMUS_REFUSES_ENTRY",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "optimus_safety_answer_three",
          "value": "no"
        }
      ]
    },
    {
      "id": "human_q3_leave",
      "label": "Decide not to accept that condition and leave.",
      "nextSceneId": "HUMAN_HOME_HUB",
      "timeCostHours": 2,
      "effects": [
        {
          "type": "flag",
          "key": "left_during_optimus_safety_test",
          "value": true
        }
      ]
    }
  ]
};

export default page;
