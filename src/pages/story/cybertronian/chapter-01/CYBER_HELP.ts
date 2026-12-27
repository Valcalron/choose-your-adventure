import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "CYBER_HELP",
  "origin": "cybertronian",
  "chapter": 1,
  "title": "Function Through Action",
  "body": `The damaged district is full of trapped workers. No one asks what functions the three of you were assigned. They only ask whether you can help. {{friendOne}} moves toward the nearest collapse while {{friendTwo}} waits for your direction.`,
  "choices": [
    {
      "id": "cyber_rescue",
      "label": "Join the rescue effort together.",
      "nextSceneId": "CYBER_END_FIRST_LIGHT",
      "effects": [
        {
          "type": "stat",
          "group": "faction",
          "key": "autobot",
          "amount": 2
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "mercy",
          "amount": 1
        }
      ]
    },
    {
      "id": "cyber_command",
      "label": "Organize the workers and your friends before entering the ruins.",
      "nextSceneId": "CYBER_END_FIRST_LIGHT",
      "effects": [
        {
          "type": "stat",
          "group": "personality",
          "key": "leadership",
          "amount": 2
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
    }
  ]
};

export default page;
