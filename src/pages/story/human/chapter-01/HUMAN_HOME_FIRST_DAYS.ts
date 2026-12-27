import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_HOME_FIRST_DAYS",
  "origin": "human",
  "chapter": 1,
  "title": "Waiting",
  "body": `By the time you finish, the house looks less like a home and more like a shelter.

The windows are covered. Food and water are counted. One television or radio remains on whenever the power allows it. Every engine outside makes all three of you stop talking.

At first, hiding feels sensible. The world has changed in a single afternoon, and none of you knows what the machines want or where they may appear next.

So the three of you stay inside and wait.`,
  "choices": [
    {
      "id": "human_wait_first_days",
      "label": "Keep the house sealed while the first days pass.",
      "nextSceneId": "HUMAN_HOME_FIRST_CONVERSATION",
      "timeCostHours": 48
    }
  ]
};

export default page;
