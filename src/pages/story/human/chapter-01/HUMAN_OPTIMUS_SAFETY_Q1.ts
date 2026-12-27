import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_OPTIMUS_SAFETY_Q1",
  "origin": "human",
  "chapter": 1,
  "title": "The First Condition",
  "speaker": "Optimus Prime",
  "body": `“Accepting danger is not the same as understanding your responsibility,” Optimus says.

He asks the first question.

“If an Autobot orders you to leave immediately, will you obey—even if you believe you can help?”`,
  "choices": [
    {
      "id": "human_q1_we_will",
      "label": "We will.",
      "nextSceneId": "HUMAN_OPTIMUS_SAFETY_Q2",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "optimus_safety_answer_one",
          "value": "yes"
        }
      ]
    },
    {
      "id": "human_q1_no",
      "label": "No. Not if we believe leaving would make things worse.",
      "nextSceneId": "HUMAN_OPTIMUS_REFUSES_ENTRY",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "optimus_safety_answer_one",
          "value": "no"
        }
      ]
    },
    {
      "id": "human_q1_leave",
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
