import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_HOME_WATCH_NEWS",
  "origin": "human",
  "chapter": 1,
  "title": "Watching for Patterns",
  "body": `The news repeats old footage, adds several uncertain sightings, and corrects details that other stations reported incorrectly.

You now recognize enough to separate some facts from panic. A red insignia near a rescue is likely meaningful. A purple insignia near an energy site is a warning. Reports of ordinary vehicles behaving strangely may be useful, but many are only frightened guesses.

{{friendOne}} writes down the most credible Autobot sightings.

{{friendTwo}} notes where Decepticon attacks have targeted energy and infrastructure.`,
  "choices": [
    {
      "id": "human_return_home_after_news",
      "label": "Return to the other options.",
      "nextSceneId": "HUMAN_HOME_HUB",
      "timeCostHours": 1
    },
    {
      "id": "human_use_news_to_find_ark",
      "label": "Start plotting the Autobot sightings on a map.",
      "nextSceneId": "HUMAN_FIND_ARK_MAP",
      "timeCostHours": 1
    }
  ]
};

export default page;
