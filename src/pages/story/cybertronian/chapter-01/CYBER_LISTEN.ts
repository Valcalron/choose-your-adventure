import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "CYBER_LISTEN",
  "origin": "cybertronian",
  "chapter": 1,
  "title": "The First Division",
  "body": `The three of you hear enough to understand that the old authority is failing and a new movement is gaining strength. Neither side agrees on whether newly sparked Cybertronians are citizens, resources, or recruits.`,
  "choices": [
    {
      "id": "cyber_reveal",
      "label": "Reveal the trio and ask to hear both arguments.",
      "nextSceneId": "CYBER_END_FIRST_LIGHT",
      "effects": [
        {
          "type": "stat",
          "group": "personality",
          "key": "honesty",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "faction",
          "key": "independent",
          "amount": 1
        }
      ]
    },
    {
      "id": "cyber_follow_recruiter",
      "label": "Lead {{friendOne}} and {{friendTwo}} after the voice speaking about changing Cybertron.",
      "nextSceneId": "CYBER_END_FIRST_LIGHT",
      "effects": [
        {
          "type": "stat",
          "group": "faction",
          "key": "decepticon",
          "amount": 2
        },
        {
          "type": "flag",
          "key": "heard_early_decepticon_recruitment",
          "value": true
        }
      ]
    }
  ]
};

export default page;
