import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_HOME_FIRST_CONVERSATION",
  "origin": "human",
  "chapter": 1,
  "title": "They Cannot Stay Forever",
  "body": `On the third day, {{friendOne}} finally says what both of them have been thinking.

“We helped make this place as safe as we can. But we have homes too. Families. People who do not know whether we are all right.”

{{friendTwo}} looks toward the covered front window.

“We can stay a little longer if you truly need us. But we cannot live boarded inside forever.”`,
  "choices": [
    {
      "id": "human_let_friends_go",
      "label": "Let both friends return to their own homes. You will remain here.",
      "nextSceneId": "ENDING_DOOR_STAYED_CLOSED",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "chose_isolation",
          "value": true
        }
      ]
    },
    {
      "id": "human_ask_friends_stay",
      "label": "Ask them to stay a few more days.",
      "nextSceneId": "HUMAN_HOME_SECOND_CONVERSATION",
      "timeCostHours": 72,
      "effects": [
        {
          "type": "flag",
          "key": "friends_stayed_once",
          "value": true
        }
      ]
    },
    {
      "id": "human_agree_leave_house",
      "label": "Agree to leave the house with them.",
      "nextSceneId": "HUMAN_OIL_RIG_NEWS",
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
      "id": "human_control_friends",
      "label": "Insist the danger is still outside and that no one should leave.",
      "nextSceneId": "HUMAN_HOME_ARGUMENT",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "stat",
          "group": "relationship",
          "key": "friendOne",
          "amount": -1
        },
        {
          "type": "stat",
          "group": "relationship",
          "key": "friendTwo",
          "amount": -1
        }
      ]
    },
    {
      "id": "human_regular_checkins",
      "label": "Let them go home, but establish regular check-ins.",
      "nextSceneId": "HUMAN_HOME_CHECKINS",
      "timeCostHours": 72,
      "effects": [
        {
          "type": "flag",
          "key": "regular_checkins",
          "value": true
        }
      ]
    }
  ]
};

export default page;
