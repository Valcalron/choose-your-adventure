import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RELAY_CAUGHT_BLUFF",
  "origin": "human",
  "chapter": 1,
  "title": "Credentials",
  "body": `You claim that the trio was sent to document the alien damage.

The worker holds out one hand.

“Identification.”

None of you has any.

The story lasts less than a minute. The worker does not know who you are, but he knows every authorized crew that entered through the roadblocks.

He keeps the trio away from the alien equipment and walks all three of you back toward the closure while reporting the intrusion over his radio.

Another worker meets him at the checkpoint. Together they take you through the gate and past the final barricade.

The bluff does not get you released inside the site. It gets you deposited on the shoulder of the highway outside the perimeter.

You still leave with anything the workers did not see or recognize as part of the station.`,
  "choices": [
    {
      "id": "human_reach_highway_after_relay_worker_bluff",
      "label": "Regroup on the highway outside the perimeter.",
      "nextSceneId": "HUMAN_RELAY_OUTSIDE_PERIMETER",
      "timeCostHours": 1
    }
  ]
};

export default page;
