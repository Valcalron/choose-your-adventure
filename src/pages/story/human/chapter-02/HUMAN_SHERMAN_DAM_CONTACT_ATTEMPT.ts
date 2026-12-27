import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SHERMAN_DAM_CONTACT_ATTEMPT",
  "origin": "human",
  "chapter": 2,
  "title": "No Answer",
  "body": `Several hours into the drive, the trio stops long enough to unwrap the communicator and place it where all three of you can see it.

You activate the same section that opened the channel at the relay station.

The slow purple pulse tightens into a narrow point. A second light travels across the casing, then disappears.

No voice follows.

You wait. {{friendOne}} checks the controls without touching them. {{friendTwo}} listens for the tone that preceded Soundwave's first answer.

Nothing changes.

Far ahead, Soundwave's systems register the contact attempt. He knows that the same three humans have tried to reach him during the Sherman Dam operation. He does not answer. Battlefield communications, command traffic, and the energy operation take priority.

The trio cannot know that. From inside the vehicle, all you know is that the device appeared to transmit something and Soundwave remained silent.

Whether the attempt failed, was ignored, or was merely recorded will have to remain unanswered for now.`,
  "remember": [
    {
      "id": "soundwave_no_answer_at_dam",
      "actor": "Soundwave",
      "faction": "decepticon",
      "tone": "neutral",
      "description": "You attempted to contact Soundwave on the way to the dam but received no answer."
    }
  ],
  "choices": [
    {
      "id": "human_continue_after_unanswered_soundwave_attempt",
      "label": "Put the communicator away and continue toward Sherman Dam.",
      "nextSceneId": "HUMAN_SHERMAN_DAM_DECEPTICON_ROUTE",
      "timeCostHours": 8
    }
  ]
};

export default page;
