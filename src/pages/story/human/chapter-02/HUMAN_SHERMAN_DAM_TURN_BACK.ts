import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SHERMAN_DAM_TURN_BACK",
  "origin": "human",
  "chapter": 2,
  "title": "Far Enough",
  "body": `The trio turns away from the outer emergency perimeter.

You came far enough to understand that reaching Sherman Dam would require more than determination. It would require crossing a national disaster response while an alien battle is still underway.

Turning back does not erase the communicator, the relay evidence, or Soundwave's unanswered signal. It only means the three of you refuse to gamble your lives on reaching the dam tonight.

The radio continues reporting the attack as you begin the long drive home.`,
  "choices": [
    {
      "id": "human_return_home_after_sherman_turnback",
      "label": "Return home and continue following the crisis from a distance.",
      "nextSceneId": "HUMAN_SHERMAN_DAM_HOME_WATCH",
      "timeCostHours": 12,
      "effects": [
        {
          "type": "flag",
          "key": "followed_sherman_crisis_from_home",
          "value": true
        }
      ]
    }
  ]
};

export default page;
