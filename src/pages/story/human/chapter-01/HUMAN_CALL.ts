import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_CALL",
  "origin": "human",
  "chapter": 1,
  "title": "The Wrong Kind of Emergency",
  "body": `The dispatcher never finishes the second question. A yellow compact car rounds the bend far too quickly, brakes hard, and transforms before your eyes. {{friendOne}} pulls {{friendTwo}} back as the machine rises over all three of you.`,
  "choices": [
    {
      "id": "human_stay",
      "label": "Stay together and explain exactly what happened.",
      "nextSceneId": "HUMAN_END_CONTACT",
      "effects": [
        {
          "type": "stat",
          "group": "faction",
          "key": "autobot",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "honesty",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "relationship",
          "key": "bumblebee",
          "amount": 1
        }
      ]
    },
    {
      "id": "human_leave",
      "label": "Get {{friendOne}} and {{friendTwo}} away before either side decides you know too much.",
      "nextSceneId": "HUMAN_END_CONTACT",
      "effects": [
        {
          "type": "stat",
          "group": "faction",
          "key": "independent",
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
