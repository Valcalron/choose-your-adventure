import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_LIE",
  "origin": "human",
  "chapter": 1,
  "title": "Statement Inconsistent",
  "speaker": "Unknown Decepticon",
  "body": `You claim that the three of you are workers assigned to inspect the damage.

The answer is immediate.

“Statement inconsistent.”

The device has already identified three organic life-signs moving through a restricted site without the equipment, vehicles, or communication traffic used by the official crews.

“No authorized inspection team matches observed behavior.”

{{friendOne}} looks at you.

{{friendTwo}} whispers, “He knew before we finished saying it.”

The speaker asks again.

“Identify yourselves.”`,
  "remember": [
    {
      "id": "soundwave_challenged_statement",
      "actor": "Soundwave",
      "faction": "decepticon",
      "tone": "negative",
      "description": "Soundwave challenged a false statement during your first contact."
    }
  ],
  "choices": [
    {
      "id": "human_admit_lie_to_soundwave",
      "label": "Admit the lie and give your real names.",
      "nextSceneId": "HUMAN_SOUNDWAVE_TRUTH",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "admitted_lie_to_soundwave",
          "value": true
        }
      ]
    },
    {
      "id": "human_maintain_lie_to_soundwave",
      "label": "Maintain the story and refuse to provide anything else.",
      "nextSceneId": "HUMAN_SOUNDWAVE_LIE_MAINTAINED",
      "timeCostHours": 1
    },
    {
      "id": "human_run_after_soundwave_detects_lie",
      "label": "Cut the connection and run.",
      "nextSceneId": "HUMAN_SOUNDWAVE_CUT_AND_RUN",
      "timeCostHours": 1
    }
  ]
};

export default page;
