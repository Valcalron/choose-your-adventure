import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_HOME_CHECKINS",
  "origin": "human",
  "chapter": 1,
  "title": "Scheduled Voices",
  "body": `The arrangement works at first.

{{friendOne}} and {{friendTwo}} return to their own homes. The three of you agree on regular times to call. Each successful check-in becomes proof that everyone is still alive and still free.

For several days, you remain inside and mark every call.

Then {{friendTwo}} asks you to meet them somewhere away from the house. {{friendOne}} will be there too.

“We are not asking you to chase the machines,” they say. “We are asking you to open the door.”`,
  "choices": [
    {
      "id": "human_meet_friends",
      "label": "Leave the house and meet them.",
      "nextSceneId": "HUMAN_OIL_RIG_NEWS_MEETING",
      "timeCostHours": 1,
      "effects": [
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
      "id": "human_refuse_meeting",
      "label": "Refuse. You are staying inside.",
      "nextSceneId": "ENDING_DOOR_STAYED_CLOSED",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "chose_isolation",
          "value": true
        }
      ]
    }
  ]
};

export default page;
