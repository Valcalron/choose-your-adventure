import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SIDESWIPE_DECEPTICON_ANSWER",
  "origin": "human",
  "chapter": 1,
  "title": "What Megatron Wants",
  "speaker": "Sideswipe",
  "body": `“Energy,” Sideswipe says. “Oil, electricity, fuel—anything they can convert and use.”

The Decepticons need power for themselves, their weapons, and their war. Megatron intends to take Earth's resources, strengthen the Decepticons, and use that strength to continue his conquest.

Humans are not always the target of an attack. That does not make the attacks safe.

“If people are standing between the Decepticons and what they want,” Sideswipe says, “Megatron expects the people to move. He does not care what happens when they cannot.”

That matches what Spike and Sparkplug described. The Decepticons may not arrive intending to kill humans, but they will not protect anyone from the damage they cause.`,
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
