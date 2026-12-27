import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RELAY_REPORT_FINDINGS",
  "origin": "human",
  "chapter": 1,
  "title": "Report From Inside the Perimeter",
  "body": `The authorities already know the relay station was attacked.

They do not know everything the three of you found after the fighting moved on.

You call the information number being repeated with the emergency broadcasts. At first, the dispatcher assumes you are reporting something seen on television. That changes when you describe the dark Cybertronian device, its purple pulse, the way it was connected directly to the power equipment, and the evidence the trio brought away from the site.

The call is transferred to someone taking detailed reports about Cybertronian technology.

You explain that the equipment was left by the Decepticons and that the Autobots should be told what remained at the station. The person on the line records the location, the device description, and everything the trio is willing to share. They cannot promise that an Autobot will contact you.

{{friendOne}} looks toward the notes and photographs.

“At least the information is moving toward the people trying to stop them.”

{{friendTwo}} looks at the Autobot sightings already gathered.

“And if we want to make sure the Autobots know, we may still have to find them ourselves.”`,
  "choices": [
    {
      "id": "human_turn_relay_report_toward_autobots",
      "label": "Turn away from the Decepticon trail and begin looking for the Autobots.",
      "nextSceneId": "HUMAN_RELAY_RESEARCH_AUTOBOTS",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "researched_autobots",
          "value": true
        },
        {
          "type": "stat",
          "group": "faction",
          "key": "autobot",
          "amount": 1
        }
      ]
    }
  ]
};

export default page;
