import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_HIDE",
  "origin": "human",
  "chapter": 1,
  "title": "Observer",
  "body": `The three of you remain low behind the embankment. Two machines arrive from opposite directions. Neither knows you are there yet, and both are searching for the same damaged device. {{friendOne}} looks ready to move. {{friendTwo}} is waiting to see what you decide.`,
  "choices": [
    {
      "id": "human_warn_autobot",
      "label": "Warn the one with blue optics.",
      "nextSceneId": "HUMAN_END_CONTACT",
      "effects": [
        {
          "type": "stat",
          "group": "faction",
          "key": "autobot",
          "amount": 2
        },
        {
          "type": "flag",
          "key": "chose_first_warning",
          "value": "autobot"
        }
      ]
    },
    {
      "id": "human_warn_decepticon",
      "label": "Warn the one with red optics.",
      "nextSceneId": "HUMAN_END_CONTACT",
      "effects": [
        {
          "type": "stat",
          "group": "faction",
          "key": "decepticon",
          "amount": 2
        },
        {
          "type": "flag",
          "key": "chose_first_warning",
          "value": "decepticon"
        }
      ]
    },
    {
      "id": "human_warn_neither",
      "label": "Warn neither. Keep the trio hidden and learn what both sides want.",
      "nextSceneId": "HUMAN_END_CONTACT",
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
          "key": "ambition",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "relationship",
          "key": "friendTwo",
          "amount": 1
        }
      ]
    }
  ]
};

export default page;
