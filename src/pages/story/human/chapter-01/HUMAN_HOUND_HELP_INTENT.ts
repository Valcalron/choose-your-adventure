import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_HOUND_HELP_INTENT",
  "origin": "human",
  "chapter": 1,
  "title": "Too Small for the Battlefield",
  "speaker": "Hound",
  "body": `You tell Hound that the Autobots are protecting people and that the three of you want to know whether there is anything humans can do to help.

Hound does not dismiss the intention, but he tries to make the danger plain.

“You are thinking of us as people you can walk up to. We are people—but we are also several tons each.”

He explains that an active Cybertronian base is full of large machines, damaged equipment, weapons, repairs, and Autobots moving quickly during emergencies.

“You are small enough to disappear behind one of our feet. During an alert, someone could hurt you without ever knowing you were there.”

Before the argument can go farther, a heavy vehicle approaches from the concealed route.

A red van slows, transforms, and rises beside Hound.

“What’s takin’ so long?” Ironhide asks.`,
  "remember": [
    {
      "id": "hound_safety_warning",
      "actor": "Hound",
      "faction": "autobot",
      "tone": "neutral",
      "description": "Hound warned that humans were too small to remain safe on a Cybertronian battlefield."
    }
  ],
  "choices": [
    {
      "id": "human_repeat_help_to_ironhide",
      "label": "Tell Ironhide the same thing: you want to help.",
      "nextSceneId": "HUMAN_IRONHIDE_ARRIVES",
      "timeCostHours": 1
    },
    {
      "id": "human_leave_after_hound_warning",
      "label": "Accept Hound's warning and leave.",
      "nextSceneId": "HUMAN_HOME_HUB",
      "timeCostHours": 2,
      "effects": [
        {
          "type": "flag",
          "key": "left_after_hound_warning",
          "value": true
        }
      ]
    }
  ]
};

export default page;
