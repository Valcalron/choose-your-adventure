import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_DECEPTICON_CHAPTER_TWO_WAITING",
  "origin": "human",
  "chapter": 2,
  "title": "The First Quiet Days",
  "body": `The first night, none of you sleeps well.

The communicator is wrapped, stored, and left where all three of you can see whether its purple light changes. Every sound in the room draws attention back to it.

By morning, it has done nothing.

The second day is the same. The three of you compare notes, repeat the limits you agreed on, and avoid touching the controls.

By the third day, ordinary life begins pressing back in. There are meals to eat, obligations to meet, errands to finish, and people who know nothing about the Decepticon device hidden in the room.

Soundwave does not speak. The communicator continues its slow pulse as though waiting costs it nothing.`,
  "choices": [
    {
      "id": "human_keep_rotating_communicator_watch",
      "label": "Set a rotating watch schedule and continue with ordinary life.",
      "nextSceneId": "HUMAN_DECEPTICON_QUIET_WEEK",
      "timeCostHours": 168,
      "effects": [
        {
          "type": "flag",
          "key": "communicator_watch_plan",
          "value": "rotating_watch"
        },
        {
          "type": "stat",
          "group": "relationship",
          "key": "friendOne",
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
      "id": "human_check_communicator_twice_daily",
      "label": "Keep it out of sight and check it only every morning and evening.",
      "nextSceneId": "HUMAN_DECEPTICON_QUIET_WEEK",
      "timeCostHours": 168,
      "effects": [
        {
          "type": "flag",
          "key": "communicator_watch_plan",
          "value": "twice_daily"
        }
      ]
    },
    {
      "id": "human_research_energy_sites_while_waiting",
      "label": "Use spare time to organize reports about power stations, fuel depots, and unexplained outages.",
      "nextSceneId": "HUMAN_DECEPTICON_QUIET_WEEK",
      "timeCostHours": 168,
      "effects": [
        {
          "type": "flag",
          "key": "researched_energy_targets_while_waiting",
          "value": true
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "curiosity",
          "amount": 1
        }
      ]
    }
  ]
};

export default page;
