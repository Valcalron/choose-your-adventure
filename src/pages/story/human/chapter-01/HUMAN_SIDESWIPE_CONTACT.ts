import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SIDESWIPE_CONTACT",
  "origin": "human",
  "chapter": 1,
  "title": "The Autobot You Found",
  "speaker": "Sideswipe",
  "body": `You admit that following him without knowing where he was going was reckless.

Then you explain why you did it.

“The Autobots seem to care about people.”

Sideswipe's expression eases, though the irritation does not disappear.

“We do.”

He glances back toward the road before looking down at the three of you again.

“But following an Autobot is a good way to end up wherever the Decepticons are headed next.”

You tell him about the interview with Spike and Sparkplug and the oil-rig attack.

“The Witwickys told you the truth,” Sideswipe says. “The Decepticons want Earth's energy. Humans matter to them when you are useful, in the way, or making noise.”

{{friendOne}} asks whether he can take you to the other Autobots.

Sideswipe does not answer immediately.

“You followed me without knowing whether I was alone or whether anyone was following me.”

{{friendTwo}} exhales. “So it was a bad idea.”

“Very.”

He looks at you again.

“But you managed to keep up, and you did not turn around when I noticed you.”

The approval is reluctant, but it is there.

Sideswipe is willing to help. He simply does not look pleased about becoming responsible for three humans who decided to follow him.

“So,” he says, “what exactly do you want from the Autobots?”`,
  "remember": [
    {
      "id": "sideswipe_spoke",
      "actor": "Sideswipe",
      "faction": "autobot",
      "tone": "positive",
      "description": "Sideswipe stopped and spoke with the trio despite his concerns about being followed."
    }
  ],
  "choices": [
    {
      "id": "human_ask_sideswipe_origin",
      "label": "Ask where the Autobots came from, why they are here, and what their goal is.",
      "nextSceneId": "HUMAN_SIDESWIPE_ORIGIN_ANSWER",
      "timeCostHours": 1,
      "requirements": [
        {
          "type": "flag",
          "key": "asked_sideswipe_origin",
          "equals": false
        }
      ],
      "effects": [
        {
          "type": "flag",
          "key": "asked_sideswipe_origin",
          "value": true
        }
      ]
    },
    {
      "id": "human_ask_sideswipe_leaving",
      "label": "Ask whether the Autobots are planning to leave Earth.",
      "nextSceneId": "HUMAN_SIDESWIPE_LEAVING_ANSWER",
      "timeCostHours": 1,
      "requirements": [
        {
          "type": "flag",
          "key": "asked_sideswipe_leaving",
          "equals": false
        }
      ],
      "effects": [
        {
          "type": "flag",
          "key": "asked_sideswipe_leaving",
          "value": true
        }
      ]
    },
    {
      "id": "human_ask_sideswipe_decepticons",
      "label": "Ask what the Decepticons want from Earth.",
      "nextSceneId": "HUMAN_SIDESWIPE_DECEPTICON_ANSWER",
      "timeCostHours": 1,
      "requirements": [
        {
          "type": "flag",
          "key": "asked_sideswipe_decepticons",
          "equals": false
        }
      ],
      "effects": [
        {
          "type": "flag",
          "key": "asked_sideswipe_decepticons",
          "value": true
        }
      ]
    },
    {
      "id": "human_leave_sideswipe_and_go_home",
      "label": "Thank Sideswipe and go home with {{friendOne}} and {{friendTwo}}.",
      "nextSceneId": "HUMAN_HOME_HUB",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "left_sideswipe_safely",
          "value": true
        }
      ]
    }
  ]
};

export default page;
