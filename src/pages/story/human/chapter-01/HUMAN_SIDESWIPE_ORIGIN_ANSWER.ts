import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SIDESWIPE_ORIGIN_ANSWER",
  "origin": "human",
  "chapter": 1,
  "title": "A War From Cybertron",
  "speaker": "Sideswipe",
  "body": `“Cybertron,” Sideswipe answers. “That is where we are from.”

He explains that the Autobots and Decepticons were already at war long before either faction appeared on Earth. The conflict followed them here after the Decepticons attacked the Autobots' ship and both sides were brought down on this planet.

“Earth was not the reason the war started,” he says. “But Megatron is using your planet's energy to keep fighting it.”

The Autobots' immediate goal is to stop the Decepticons from stripping away Earth's energy, prevent their attacks, and protect the people caught in the conflict.

{{friendOne}} looks relieved to finally hear a direct answer.

{{friendTwo}} studies Sideswipe. “So you did not choose Earth. But you are choosing to defend it.”

Sideswipe nods once. “That is the idea.”`,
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
