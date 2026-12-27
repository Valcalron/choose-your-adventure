import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_HELP",
  "origin": "human",
  "chapter": 1,
  "title": "A Calculated Risk",
  "speaker": "Unknown Cybertronian",
  "body": `"Do not touch the damaged panel." The voice is controlled despite the static cutting through it. "Remove the debris from the lower hinge. Slowly." Behind you, {{friendOne}} watches the road while {{friendTwo}} keeps one hand near your shoulder.`,
  "choices": [
    {
      "id": "human_follow_instruction",
      "label": "Follow the instructions exactly and keep both friends informed.",
      "nextSceneId": "HUMAN_END_CONTACT",
      "effects": [
        {
          "type": "stat",
          "group": "personality",
          "key": "obedience",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "relationship",
          "key": "soundwave",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "relationship",
          "key": "friendTwo",
          "amount": 1
        },
        {
          "type": "flag",
          "key": "earned_first_decepticon_trust",
          "value": true
        }
      ]
    },
    {
      "id": "human_question",
      "label": "Ask who it is before helping further.",
      "nextSceneId": "HUMAN_END_CONTACT",
      "effects": [
        {
          "type": "stat",
          "group": "personality",
          "key": "honesty",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "leadership",
          "amount": 1
        }
      ]
    }
  ]
};

export default page;
