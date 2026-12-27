import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RELAY_CAUGHT_RUN",
  "origin": "human",
  "chapter": 1,
  "title": "Run Before the Radio Answers",
  "body": `You do not give the worker time to finish speaking into the radio.

The three of you run together, cutting between damaged structures and dropping into the same drainage channel used to enter the site.

The worker shouts after you. Another voice answers through his radio.

No one follows into the channel quickly enough.

The drainage channel carries the trio beneath the temporary fencing and out beyond the perimeter. You climb back to the surface beside the highway, several hundred yards beyond the roadblock.

You have escaped the worker, but you are still standing outside the closed site with the barricades visible behind you. Whether you escaped with evidence or with alien equipment depends on what you had already taken when the worker appeared.`,
  "choices": [
    {
      "id": "human_reach_highway_after_running_from_relay_worker",
      "label": "Regroup on the highway outside the perimeter.",
      "nextSceneId": "HUMAN_RELAY_OUTSIDE_PERIMETER",
      "timeCostHours": 1
    }
  ]
};

export default page;
