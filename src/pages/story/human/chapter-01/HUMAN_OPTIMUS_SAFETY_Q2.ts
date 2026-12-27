import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_OPTIMUS_SAFETY_Q2",
  "origin": "human",
  "chapter": 1,
  "title": "The Second Condition",
  "speaker": "Optimus Prime",
  "body": `Optimus accepts the first answer and continues.

“Will you remain with an escort and stay out of every area declared unsafe?”`,
  "choices": [
    {
      "id": "human_q2_we_will",
      "label": "We will.",
      "nextSceneId": "HUMAN_OPTIMUS_SAFETY_Q3",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "optimus_safety_answer_two",
          "value": "yes"
        }
      ]
    },
    {
      "id": "human_q2_no",
      "label": "No. We need to be able to decide where we can safely go.",
      "nextSceneId": "HUMAN_OPTIMUS_REFUSES_ENTRY",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "optimus_safety_answer_two",
          "value": "no"
        }
      ]
    },
    {
      "id": "human_q2_leave",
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
