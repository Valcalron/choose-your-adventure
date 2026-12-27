import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_FIND_ARK_MAP",
  "origin": "human",
  "chapter": 1,
  "title": "Find the Ark",
  "body": `The three of you spread a road map across the table.

For two days, you gather every credible report available from television, radio, newspapers, and eyewitness calls. Information is slow and incomplete in 1984, but the Autobots keep appearing often enough to leave a pattern.

They travel as ground vehicles. After rescues and battles, they return to ordinary roads instead of flying away or disappearing over the ocean. Wherever they are staying, they must be able to reach it by road.

{{friendOne}} marks where Autobots have been seen and when each sighting occurred.

{{friendTwo}} traces the direction they arrived from and the roads they used when leaving.

You compare reports, cross out obvious mistakes, and watch for the places where several routes begin pointing toward the same broad region.

The map cannot reveal an exact entrance. It can show where the Autobots repeatedly disappear from public view.`,
  "memoryParagraphs": [
    {
      "requirements": [
        {
          "type": "memory",
          "id": "autobots_declined_help"
        }
      ],
      "body": "You already offered to help once. Optimus said the Autobots did not need you; you remember that answer as you consider returning."
    },
    {
      "requirements": [
        {
          "type": "memory",
          "id": "autobots_refused_entry"
        }
      ],
      "body": "You remember the last time you approached the Ark and were refused entry."
    }
  ],
  "choices": [
    {
      "id": "human_collect_more_ark_sightings",
      "label": "Keep collecting sightings before choosing an area to search.",
      "nextSceneId": "HUMAN_FIND_ARK_REFINED_MAP",
      "timeCostHours": 4,
      "effects": [
        {
          "type": "flag",
          "key": "ark_search_map_refined",
          "value": true
        }
      ]
    },
    {
      "id": "human_follow_strongest_ark_route",
      "label": "Follow the strongest route on the map now.",
      "nextSceneId": "HUMAN_FIND_ARK_SEARCH_AREA",
      "timeCostHours": 2,
      "effects": [
        {
          "type": "flag",
          "key": "ark_search_left_early",
          "value": true
        }
      ]
    },
    {
      "id": "human_give_up_ark_search",
      "label": "Put the map away and remain home.",
      "nextSceneId": "HUMAN_HOME_HUB",
      "timeCostHours": 1
    }
  ]
};

export default page;
