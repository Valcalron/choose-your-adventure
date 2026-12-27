import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_HOME_REVIEW",
  "origin": "human",
  "chapter": 1,
  "title": "What Is Confirmed",
  "body": `The trio separates confirmed information from rumor.

The Autobots and Decepticons are from Cybertron. Their war began before they reached Earth. Optimus Prime leads the Autobots, and Megatron commands the Decepticons.

The Autobots have repeatedly protected humans. The Decepticons are taking Earth's energy and do not protect the people caught around their operations.

Autobots can often be followed by road. Decepticons usually leave too quickly by air or disappear out over the ocean.

That final difference may make finding the Autobots' base possible.`,
  "choices": [
    {
      "id": "human_return_home_after_review",
      "label": "Return to the other options.",
      "nextSceneId": "HUMAN_HOME_HUB",
      "timeCostHours": 1
    },
    {
      "id": "human_begin_ark_search_after_review",
      "label": "Get out a map and begin tracing the Autobots.",
      "nextSceneId": "HUMAN_FIND_ARK_MAP",
      "timeCostHours": 1
    }
  ]
};

export default page;
