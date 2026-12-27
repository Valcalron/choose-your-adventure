import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SHERMAN_DAM_NEWS",
  "origin": "human",
  "chapter": 2,
  "title": "Sherman Dam Under Attack",
  "body": `The headline fills the screen:

SHERMAN DAM UNDER ATTACK

Live helicopter footage shows the immense hydroelectric complex surrounded by smoke, warning lights, and evacuation traffic. The camera struggles to keep the dam in frame while aircraft cross overhead and enormous figures move between the power structures.

One machine turns far enough for the purple Decepticon insignia on its armor to become visible.

Reporters warn that the attackers have entered the generating complex and that severe disruptions are already spreading through the regional grid. Emergency crews are withdrawing. Roads on both sides of the river are closing. Communities downstream are being warned to monitor evacuation instructions.

Officials emphasize that Sherman Dam is not merely a local power station. It is a major national infrastructure site. A prolonged attack could interrupt electricity and water across a wide area; serious structural damage could turn the battle into a disaster affecting several states.

The Decepticons have chosen a target too important for the country to ignore.

{{friendOne}} looks from the broadcast to the maps accumulated over the last twelve days.

“There they are.”

{{friendTwo}} reaches for the notes and the things the trio agreed would be taken if this happened.

“If we go, we go together.”

The Autobots are almost certain to respond. The reason the trio approaches Sherman Dam will determine which side you try to reach first.`,
  "choices": [
    {
      "id": "human_go_to_sherman_for_decepticons",
      "label": "Go to Sherman Dam to find the Decepticons.",
      "nextSceneId": "HUMAN_SHERMAN_DAM_TRAVEL_START",
      "timeCostHours": 0,
      "effects": [
        {
          "type": "flag",
          "key": "sherman_dam_goal",
          "value": "decepticons"
        },
        {
          "type": "flag",
          "key": "seeking_faction",
          "value": "decepticons"
        }
      ]
    },
    {
      "id": "human_go_to_sherman_for_autobots",
      "label": "Go to Sherman Dam because the Autobots are likely to respond.",
      "nextSceneId": "HUMAN_SHERMAN_DAM_AUTOBOT_ROUTE",
      "timeCostHours": 12,
      "effects": [
        {
          "type": "flag",
          "key": "sherman_dam_goal",
          "value": "autobots"
        },
        {
          "type": "flag",
          "key": "seeking_faction",
          "value": "autobots"
        }
      ]
    },
    {
      "id": "human_abandon_search_after_sherman_news",
      "label": "Stay home and stop pursuing either faction.",
      "nextSceneId": "ENDING_DOOR_STAYED_CLOSED",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "chose_isolation_after_sherman_news",
          "value": true
        }
      ]
    }
  ]
};

export default page;
