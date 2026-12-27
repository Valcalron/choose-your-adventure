import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_HOME_EAT",
  "origin": "human",
  "chapter": 1,
  "title": "Something Ordinary",
  "body": `The three of you make something to eat and sit together.

For one hour, the conversation is allowed to become ordinary again. Sideswipe's answers still come up, but so do practical matters: supplies, family, work, and how long any of you can keep living around emergency broadcasts.

The meal does not solve anything. It does remind all three of you that fear is not the only thing left in the world.`,
  "choices": [
    {
      "id": "human_return_home_after_eating",
      "label": "Return to the map and the television.",
      "nextSceneId": "HUMAN_HOME_HUB",
      "timeCostHours": 1
    }
  ]
};

export default page;
