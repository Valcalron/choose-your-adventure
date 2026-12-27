import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_OPTIMUS_REFUSES_ENTRY",
  "origin": "human",
  "chapter": 1,
  "title": "Not Under Those Conditions",
  "speaker": "Optimus Prime",
  "body": `Optimus is not angry. His answer is regretful and final.

“I respect your willingness to face danger. But I cannot allow you into the Ark unless all three of you are prepared to follow those conditions.”

He does not question your courage. He refuses because allowing humans into an active Cybertronian base would also make their safety an Autobot responsibility.

Hound prepares to escort the trio back toward the public road.`,
  "remember": [
    {
      "id": "autobots_refused_entry",
      "actor": "Optimus Prime",
      "faction": "autobot",
      "tone": "negative",
      "description": "Optimus refused entry to the Ark because the trio did not agree to all the safety conditions."
    }
  ],
  "choices": [
    {
      "id": "human_return_home_after_prime_refusal",
      "label": "Accept Prime's decision and return home.",
      "nextSceneId": "HUMAN_HOME_HUB",
      "timeCostHours": 2,
      "effects": [
        {
          "type": "flag",
          "key": "optimus_refused_ark_entry",
          "value": true
        }
      ]
    }
  ]
};

export default page;
