import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_FIND_ARK_REFINED_MAP",
  "origin": "human",
  "chapter": 1,
  "title": "The Roads Begin to Converge",
  "body": `More reports add more confusion at first.

Then the pattern sharpens.

Several Autobots have appeared in different places but arrived from similar directions. After rescues and battles, separate vehicles have been seen joining the same highways, leaving populated areas, and continuing toward the same remote region.

The trio cannot identify an exact location. You can isolate an area.

{{friendOne}} circles it on the map.

{{friendTwo}} studies the roads leading in. “That is where they keep disappearing.”

The next step cannot be solved from the house.`,
  "choices": [
    {
      "id": "human_head_to_refined_ark_area",
      "label": "Travel together to the area marked on the map.",
      "nextSceneId": "HUMAN_FIND_ARK_SEARCH_AREA",
      "timeCostHours": 2
    },
    {
      "id": "human_pause_refined_ark_search",
      "label": "Keep the map but return to the home decisions for now.",
      "nextSceneId": "HUMAN_HOME_HUB",
      "timeCostHours": 1
    }
  ]
};

export default page;
