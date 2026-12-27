import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_HOME_ARRIVAL",
  "origin": "human",
  "chapter": 1,
  "title": "Behind a Locked Door",
  "body": `Home does not feel as safe as it did that morning.

The doors lock. The curtains close. Every window becomes a weakness, every appliance something that might be listening, and every vehicle outside something that might not be a vehicle at all.

{{friendOne}} and {{friendTwo}} stay with you. Neither of them laughs when you start talking about covering the windows and moving anything unnecessary away from the house.

For now, all three of you agree on one thing: make the house secure before deciding anything else.`,
  "choices": [
    {
      "id": "human_secure_house",
      "label": "Board the windows, gather supplies, and prepare to stay inside.",
      "nextSceneId": "HUMAN_HOME_FIRST_DAYS",
      "timeCostHours": 3,
      "effects": [
        {
          "type": "flag",
          "key": "house_secured",
          "value": true
        }
      ]
    }
  ]
};

export default page;
