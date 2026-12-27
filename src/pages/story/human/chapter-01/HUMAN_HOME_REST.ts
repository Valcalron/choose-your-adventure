import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_HOME_REST",
  "origin": "human",
  "chapter": 1,
  "title": "A Few Hours of Sleep",
  "body": `The three of you take turns keeping the television low and finally sleep.

Nothing reaches the house while you rest. When everyone wakes, the Cybertronian war is still on Earth and the same decisions are waiting. At least now you are making them without exhaustion deciding for you.`,
  "choices": [
    {
      "id": "human_return_home_after_rest",
      "label": "Get up and decide what comes next.",
      "nextSceneId": "HUMAN_HOME_HUB",
      "timeCostHours": 1
    }
  ]
};

export default page;
