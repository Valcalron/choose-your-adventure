import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_OPTIMUS_ALREADY_HAS_HELP",
  "origin": "human",
  "chapter": 1,
  "title": "Help Already Given",
  "speaker": "Optimus Prime",
  "body": `“What could humans realistically do to help you?” you ask.

Optimus answers honestly.

“Spike and Sparkplug have already helped us understand Earth, its people, and many of its machines. Their knowledge has proven valuable.”

He looks from you to your friends.

“At present, we do not require additional human assistance. I will not place you in danger merely to reward your willingness to help.”

The answer is not dismissive. It is simply the truth: the Autobots already have human assistance, and they do not need more people inside an active military base merely because those people volunteered.`,
  "remember": [
    {
      "id": "autobots_declined_help",
      "actor": "Optimus Prime",
      "faction": "autobot",
      "tone": "negative",
      "description": "You offered to help the Autobots. Optimus told you that no additional human assistance was needed."
    }
  ],
  "choices": [
    {
      "id": "human_accept_no_help_needed",
      "label": "Accept Prime's answer and return home.",
      "nextSceneId": "HUMAN_HOME_HUB",
      "timeCostHours": 2,
      "effects": [
        {
          "type": "flag",
          "key": "accepted_autobots_need_no_more_humans",
          "value": true
        }
      ]
    }
  ]
};

export default page;
