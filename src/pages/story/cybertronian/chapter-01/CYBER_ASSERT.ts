import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "CYBER_ASSERT",
  "origin": "cybertronian",
  "chapter": 1,
  "title": "A Place in the Conflict",
  "body": `The argument stops when the three of you enter. One worker tells you to return to your cradles. Another says no one has the authority to order any of you anywhere now. {{friendOne}} looks toward you; {{friendTwo}} looks toward the exits.`,
  "choices": [
    {
      "id": "cyber_choose_order",
      "label": "Ask who is still capable of maintaining order.",
      "nextSceneId": "CYBER_END_FIRST_LIGHT",
      "effects": [
        {
          "type": "stat",
          "group": "faction",
          "key": "decepticon",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "obedience",
          "amount": 1
        }
      ]
    },
    {
      "id": "cyber_choose_self",
      "label": "Tell them the three of you will decide your own functions.",
      "nextSceneId": "CYBER_END_FIRST_LIGHT",
      "effects": [
        {
          "type": "stat",
          "group": "faction",
          "key": "independent",
          "amount": 2
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "leadership",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "relationship",
          "key": "friendOne",
          "amount": 1
        }
      ]
    }
  ]
};

export default page;
