import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RELAY_APPROACH",
  "origin": "human",
  "chapter": 1,
  "title": "At the Roadblocks",
  "body": `Emergency crews and police have blocked the main roads leading toward the damaged power-relay center.

From a distance, the three of you can see the checkpoint, the emergency vehicles, and smoke still rising beyond the hills.

{{friendOne}} studies the roadblock.

“Driving up openly would tell us whether anyone is being allowed through.”

{{friendTwo}} looks toward an older utility route leaving the highway before the checkpoint.

“Or we could decide this is far enough and leave.”

The trio has not crossed the restricted perimeter yet. You still have a choice about how far to push the investigation.`,
  "choices": [
    {
      "id": "human_drive_to_relay_roadblock",
      "label": "Drive to the roadblock and ask whether you can enter.",
      "nextSceneId": "HUMAN_RELAY_ROADBLOCK",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "approached_relay_roadblock",
          "value": true
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "honesty",
          "amount": 1
        }
      ]
    },
    {
      "id": "human_use_relay_maintenance_route",
      "label": "Leave the vehicle before the checkpoint and use the old maintenance route.",
      "nextSceneId": "HUMAN_RELAY_DEVICE_HUB",
      "timeCostHours": 2,
      "effects": [
        {
          "type": "flag",
          "key": "entered_relay_by_maintenance_route",
          "value": true
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "curiosity",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "ambition",
          "amount": 1
        }
      ]
    },
    {
      "id": "human_turn_away_from_relay",
      "label": "Turn around and leave before approaching the roadblock.",
      "nextSceneId": "HUMAN_RELAY_TURN_BACK",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "turned_back_from_relay",
          "value": true
        }
      ]
    }
  ]
};

export default page;
