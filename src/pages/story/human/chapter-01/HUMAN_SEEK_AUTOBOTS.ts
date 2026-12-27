import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SEEK_AUTOBOTS",
  "origin": "human",
  "chapter": 1,
  "title": "Looking for the Ones Who Help",
  "body": `Finding the Autobots is easier than finding the Decepticons, but only by comparison.

The three of you follow the latest credible reports: emergency crews describing strange vehicles, witnesses claiming that enormous machines helped clear debris, and radio stations trying to separate real sightings from panic.

{{friendOne}} reminds you that the Autobots may move before you arrive.

{{friendTwo}} reminds you that any place the Autobots appear may also attract Decepticons.

Neither turns back.

The trio leaves to find the Autobots. The exact encounter will depend on which report proves real.`,
  "choices": [
    {
      "id": "human_continue_autobot_search",
      "label": "Continue following the Autobot reports.",
      "nextSceneId": "HUMAN_AUTOBOT_SEARCH_OPEN",
      "timeCostHours": 1
    },
    {
      "id": "human_research_stay_home",
      "label": "Remain inside after all. You are not ready to look for either faction.",
      "nextSceneId": "ENDING_DOOR_STAYED_CLOSED",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "chose_isolation",
          "value": true
        }
      ]
    }
  ]
};

export default page;
