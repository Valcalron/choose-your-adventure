import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SHERMAN_DAM_SEARCH_FOR_ENTRY",
  "origin": "human",
  "chapter": 2,
  "title": "Search for a Way In",
  "body": `The trio stops treating the road map as though every useful route must be a road.

You follow the outer edge of the closure on foot, staying on the public side while comparing the terrain with utility markings, drainage lines, and older service access shown on the map.

Most possibilities end at fencing, patrol vehicles, or open ground where anyone crossing would be immediately visible.

One does not.

A concrete drainage channel passes beneath the barricaded road and continues toward a lower utility corridor. It would carry the three of you beyond the first police closure without taking you through the checkpoint.

It would not place you at Sherman Dam. Federal and military security still lies farther ahead, and the channel may be watched from the other side.

{{friendOne}} studies the dark opening.

“It's a way past the first line.”

{{friendTwo}} looks toward the aircraft moving above the river corridor.

“Past one line. Not through all of them.”`,
  "choices": [
    {
      "id": "human_use_drainage_route_into_sherman_perimeter",
      "label": "Use the drainage channel to get past the first closure.",
      "nextSceneId": "HUMAN_SHERMAN_DAM_PERIMETER_WATCH",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "entered_first_sherman_closure",
          "value": true
        },
        {
          "type": "flag",
          "key": "sherman_entry_route",
          "value": "drainage_channel"
        }
      ]
    },
    {
      "id": "human_decline_sherman_drainage_route",
      "label": "Do not enter. Stay outside the closures and watch from a safe distance.",
      "nextSceneId": "HUMAN_SHERMAN_DAM_OBSERVE_FROM_DISTANCE",
      "timeCostHours": 1
    },
    {
      "id": "human_turn_back_after_finding_sherman_route",
      "label": "Decide that finding a route does not make using it wise, and turn back.",
      "nextSceneId": "HUMAN_SHERMAN_DAM_TURN_BACK",
      "timeCostHours": 1
    }
  ]
};

export default page;
