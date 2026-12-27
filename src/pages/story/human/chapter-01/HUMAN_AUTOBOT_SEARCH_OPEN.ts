import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_AUTOBOT_SEARCH_OPEN",
  "origin": "human",
  "chapter": 1,
  "title": "A Credible Sighting",
  "body": `One report finally sounds credible enough to follow.

Emergency crews describe a red sports car arriving near a damaged roadway shortly before an enormous red Autobot helped move wreckage and clear a path for trapped motorists.

By the time you, {{friendOne}}, and {{friendTwo}} reach the area, the rescue is nearly over.

A red Lamborghini pulls away from the scene.

The Autobot insignia is visible on it.

Unlike the Decepticons, who usually leave an attack by flying too fast to follow or disappearing out over the ocean, this Autobot is using the road.

{{friendOne}} points after it. “We can actually follow that one.”

{{friendTwo}} is already moving. “Then we had better not lose him.”`,
  "choices": [
    {
      "id": "human_follow_sideswipe",
      "label": "Follow the red Lamborghini.",
      "nextSceneId": "HUMAN_FOLLOW_SIDESWIPE",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "followed_sideswipe",
          "value": true
        }
      ]
    }
  ]
};

export default page;
