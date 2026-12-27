import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RELAY_TURN_BACK",
  "origin": "human",
  "chapter": 1,
  "title": "Back From the Perimeter",
  "body": `The damaged power station disappears behind you as the trio drives away.

Turning back does not erase what happened there. It only means you chose not to cross a guarded perimeter today.

At home, the television, the newspapers, and the road map are still available. So is the choice to stop involving yourselves entirely.`,
  "choices": [
    {
      "id": "human_map_autobots_after_relay_turnback",
      "label": "Stay home, gather reports, and map the Autobots' movements instead.",
      "nextSceneId": "HUMAN_FIND_ARK_MAP",
      "timeCostHours": 48,
      "effects": [
        {
          "type": "flag",
          "key": "researched_autobots",
          "value": true
        },
        {
          "type": "flag",
          "key": "built_autobot_sighting_map",
          "value": true
        },
        {
          "type": "flag",
          "key": "map_built_after_relay_turnback",
          "value": true
        }
      ]
    },
    {
      "id": "human_return_to_relay_after_turnback",
      "label": "Reconsider and prepare to return to the relay station.",
      "nextSceneId": "HUMAN_RELAY_TRIP_PREPARATION",
      "timeCostHours": 1
    },
    {
      "id": "human_stop_after_relay_turnback",
      "label": "Stay home and stop looking for either faction.",
      "nextSceneId": "ENDING_DOOR_STAYED_CLOSED",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "chose_isolation_after_relay_turnback",
          "value": true
        }
      ]
    }
  ]
};

export default page;
