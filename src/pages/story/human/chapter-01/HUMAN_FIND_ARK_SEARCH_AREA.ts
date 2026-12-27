import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_FIND_ARK_SEARCH_AREA",
  "origin": "human",
  "chapter": 1,
  "title": "Somewhere in This Region",
  "body": `The three of you travel into the region isolated on the map.

You do not know that a Cybertronian ship is hidden inside a mountain. You only know the Autobots must be coming from somewhere nearby.

The search becomes physical now.

You track repeated tire marks along roads that should see little traffic. You note damaged shoulders broad enough for heavy vehicles, places where unusually large tracks leave the pavement, and routes that appear useless until compared with the directions Autobots have taken after public sightings.

{{friendOne}} watches for vehicles matching known Autobots.

{{friendTwo}} compares every turn with the marked map.

The clues pull the trio away from ordinary traffic and toward rougher ground.

You are getting close enough that someone is going to notice.`,
  "choices": [
    {
      "id": "human_continue_ark_search_until_caught",
      "label": "Continue toward the place the tracks seem to lead.",
      "nextSceneId": "HUMAN_HOUND_INTERCEPTION",
      "timeCostHours": 2,
      "effects": [
        {
          "type": "flag",
          "key": "found_ark_region",
          "value": true
        }
      ]
    },
    {
      "id": "human_turn_back_before_ark",
      "label": "Turn back before getting any closer.",
      "nextSceneId": "HUMAN_HOME_HUB",
      "timeCostHours": 2
    }
  ]
};

export default page;
