import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_HOUND_SECURITY_WARNING",
  "origin": "human",
  "chapter": 1,
  "title": "The Pattern on the Map",
  "body": `You do not accept Hound's attempt to send the three of you away.

“We found this area using television reports, newspapers, a road map, and tire tracks,” you tell him. “We are not investigators. We do not have special equipment. If we could find you, other people can too.”

{{friendOne}} unfolds the map across the hood of the vehicle.

“We marked every reliable Autobot sighting we could find.”

{{friendTwo}} points to the lines crossing the paper.

“Then we tracked which direction they arrived from and which roads they used when they left. After enough sightings, the routes started pointing toward the same area.”

Hound leans closer to examine the markings.

“You followed public reports until they formed a pattern.”

“Yes,” you say. “Then we followed the roads and tracks.”

Hound glances toward the concealed route behind him.

“You did not find the entrance.”

“We got close enough for you to stop us.”

Before Hound can answer, the sound of a heavy vehicle approaches from behind him.

A red van comes into view, slows, and transforms.

Ironhide rises beside Hound and looks between the scout, the three humans, and the marked map.

“What’s takin’ so long?”`,
  "choices": [
    {
      "id": "human_continue_with_ironhide",
      "label": "Explain the map and why you came.",
      "nextSceneId": "HUMAN_IRONHIDE_ARRIVES",
      "timeCostHours": 1
    }
  ]
};

export default page;
