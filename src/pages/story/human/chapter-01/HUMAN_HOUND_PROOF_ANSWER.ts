import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_HOUND_PROOF_ANSWER",
  "origin": "human",
  "chapter": 1,
  "title": "You Proved It",
  "speaker": "Hound",
  "body": `You admit that the three of you wanted to see whether the stories were true—whether the Autobots really had a hidden base somewhere in the region.

Hound looks at the folded map and then at the route behind him.

“You proved it,” he says. “You followed enough of us home to find the right area.”

He is not impressed by the risk you took merely to satisfy your curiosity.

“You also proved that looking for something hidden can bring you close enough to become part of its problems.”

He answers what little he safely can, but he does not reveal the entrance or invite the trio farther in.`,
  "choices": [
    {
      "id": "human_leave_after_proving_ark",
      "label": "Accept that answer and return home.",
      "nextSceneId": "HUMAN_HOME_HUB",
      "timeCostHours": 2,
      "effects": [
        {
          "type": "flag",
          "key": "proved_ark_region_true",
          "value": true
        }
      ]
    },
    {
      "id": "human_change_answer_to_help",
      "label": "Tell Hound that now you know it is true, you want to help.",
      "nextSceneId": "HUMAN_HOUND_HELP_INTENT",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "offered_to_help_autobots",
          "value": true
        }
      ]
    }
  ]
};

export default page;
