import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_HOME_SECOND_CONVERSATION",
  "origin": "human",
  "chapter": 1,
  "title": "This Time They Decide",
  "body": `They stay because you ask them to.

Three more days pass behind the covered windows. Supplies disappear faster than expected. {{friendOne}} needs to return to people who are waiting. {{friendTwo}} has begun pacing whenever an engine passes outside.

This time, they are not asking permission.

“We stayed because you were scared, and because we were scared too,” {{friendOne}} says. “But we cannot make this house our entire lives.”

They gather their things. They are leaving. The only choice left is whether you remain behind or open the door with them.`,
  "choices": [
    {
      "id": "human_stay_after_second_request",
      "label": "Stay inside. You are not taking the risk.",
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
      "id": "human_leave_after_second_request",
      "label": "Go with them.",
      "nextSceneId": "HUMAN_OIL_RIG_NEWS",
      "timeCostHours": 1
    }
  ]
};

export default page;
