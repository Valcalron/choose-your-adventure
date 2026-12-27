import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_ARK_ENTRY_OPEN",
  "origin": "human",
  "chapter": 1,
  "title": "Allowed Inside",
  "speaker": "Optimus Prime",
  "body": `Optimus studies the three of you before nodding.

“Then you understand that courage is not enough. Responsibility means knowing when to act—and when to listen.”

He states the rules clearly.

You will remain with an escort or with Spike and Sparkplug. You will not enter damaged, restricted, or unsafe areas. You will not touch Cybertronian equipment without permission. During an alert, you will obey instructions immediately. If ordered to leave, you will leave without argument.

“Under those conditions,” Optimus says, “you may enter the Ark.”

Hound and Ironhide move aside, revealing the route they had been guarding.`,
  "remember": [
    {
      "id": "autobots_granted_entry",
      "actor": "Optimus Prime",
      "faction": "autobot",
      "tone": "positive",
      "description": "Optimus granted the three of you supervised access to the Ark."
    }
  ],
  "choices": [
    {
      "id": "human_enter_ark_command_area",
      "label": "Follow Optimus into the Ark's main command area.",
      "nextSceneId": "HUMAN_ARK_COMMAND_AREA",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "entered_ark",
          "value": true
        }
      ]
    }
  ]
};

export default page;
