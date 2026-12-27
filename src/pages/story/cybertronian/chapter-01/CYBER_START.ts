import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "CYBER_START",
  "origin": "cybertronian",
  "chapter": 1,
  "title": "First Light",
  "body": `Your optics activate beneath emergency lighting. {{friendOne}} is already awake in the neighboring berth, and {{friendTwo}} is forcing a damaged restraint open. The chamber around the three of you is intact, but the city beyond it is not. Sirens pulse through the walls. Someone outside is arguing about whether newly sparked frames should be moved, armed, or abandoned.`,
  "choices": [
    {
      "id": "cyber_step_out",
      "label": "Lead {{friendOne}} and {{friendTwo}} outside and demand an explanation.",
      "nextSceneId": "CYBER_ASSERT",
      "effects": [
        {
          "type": "stat",
          "group": "personality",
          "key": "leadership",
          "amount": 1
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
          "key": "friendOne",
          "amount": 1
        }
      ]
    },
    {
      "id": "cyber_listen",
      "label": "Signal both friends to remain still and listen before revealing you are awake.",
      "nextSceneId": "CYBER_LISTEN",
      "effects": [
        {
          "type": "stat",
          "group": "personality",
          "key": "curiosity",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "faction",
          "key": "independent",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "relationship",
          "key": "friendTwo",
          "amount": 1
        }
      ]
    },
    {
      "id": "cyber_help",
      "label": "Take your friends toward the emergency signal in the damaged district.",
      "nextSceneId": "CYBER_HELP",
      "effects": [
        {
          "type": "stat",
          "group": "personality",
          "key": "mercy",
          "amount": 1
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
