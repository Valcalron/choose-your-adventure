import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_HOME_ARGUMENT",
  "origin": "human",
  "chapter": 1,
  "title": "Not Your Decision",
  "body": `“No,” you say. “The danger is still outside. Leaving now would be reckless.”

The room goes still.

{{friendTwo}} is the first to answer.

“This stopped being about keeping us safe. You are trying to make the decision for all three of us.”

The argument grows sharper. {{friendOne}} gathers their belongings while {{friendTwo}} pulls the covering away from the front door.

They are going. You can continue insisting that the house is the only safe place, or admit that they are right and leave with them.`,
  "choices": [
    {
      "id": "human_argument_yes_stay",
      "label": "Yes. Stay inside. The danger is not worth the risk.",
      "nextSceneId": "ENDING_DOOR_STAYED_CLOSED",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "chose_isolation",
          "value": true
        }
      ]
    },
    {
      "id": "human_argument_no_leave",
      "label": "No. They are right. Leave the house with them.",
      "nextSceneId": "HUMAN_OIL_RIG_NEWS",
      "timeCostHours": 1
    }
  ]
};

export default page;
