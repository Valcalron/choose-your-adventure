import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_WAIT_FOR_OPTIMUS_OPEN",
  "origin": "human",
  "chapter": 1,
  "title": "Prime's Decision",
  "body": `Hound and Ironhide remain between the trio and the concealed route.

The map stays with {{friendOne}}.

Somewhere beyond them, Optimus Prime is deciding whether three humans who tracked the Autobots' movements, refused to surrender their map, and asked to help should be sent home or heard out.

What Optimus decides—and whether he comes outside to meet them—will be developed next.`,
  "choices": [
    {
      "id": "human_wait_for_optimus_to_arrive",
      "label": "Wait for Optimus Prime to come outside.",
      "nextSceneId": "HUMAN_OPTIMUS_ARRIVES",
      "timeCostHours": 1
    },
    {
      "id": "human_leave_before_optimus_arrives",
      "label": "Decide not to push any farther and return home.",
      "nextSceneId": "HUMAN_HOME_HUB",
      "timeCostHours": 2,
      "effects": [
        {
          "type": "flag",
          "key": "left_before_meeting_optimus",
          "value": true
        }
      ]
    }
  ]
};

export default page;
