import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SIDESWIPE_LEAVING_ANSWER",
  "origin": "human",
  "chapter": 1,
  "title": "Not While Megatron Is Here",
  "speaker": "Sideswipe",
  "body": `Sideswipe does not pretend the answer is simple.

“Eventually? Maybe. Right now? No.”

He explains that the Autobots cannot leave Earth while Megatron and the Decepticons are still attacking it. Even if the Autobots found a way to depart immediately, doing so would leave humans facing a war they did not begin and cannot fight alone.

“We are not abandoning your planet to Megatron,” he says.

He does not promise how long the Autobots will remain. He only makes it clear that their departure is not close enough for the trio to wait for everything to return to normal.`,
  "choices": [
    {
      "id": "human_return_to_sideswipe_questions",
      "label": "Ask Sideswipe another question.",
      "nextSceneId": "HUMAN_SIDESWIPE_CONTACT",
      "timeCostHours": 1
    },
    {
      "id": "human_leave_sideswipe_and_go_home",
      "label": "Thank Sideswipe and go home with {{friendOne}} and {{friendTwo}}.",
      "nextSceneId": "HUMAN_HOME_HUB",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "left_sideswipe_safely",
          "value": true
        }
      ]
    }
  ]
};

export default page;
