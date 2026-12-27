import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_TRUTH",
  "origin": "human",
  "chapter": 1,
  "title": "Names Recorded",
  "speaker": "Unknown Decepticon",
  "body": `You give your name, then identify {{friendOne}} and {{friendTwo}}.

You admit that the three of you crossed the roadblocks deliberately, entered the relay yard, found the device, and activated what you believed was its communication system.

The answer comes without hesitation.

“Identities recorded.”

The words make it clear that the speaker is not merely listening. He is storing everything.

“Purpose?”`,
  "choices": [
    {
      "id": "human_explain_soundwave_understanding",
      "label": "Say you want to understand what the Decepticons want and why they came to Earth.",
      "nextSceneId": "HUMAN_SOUNDWAVE_PURPOSE_UNDERSTAND",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_contact_purpose",
          "value": "understanding"
        }
      ]
    },
    {
      "id": "human_offer_soundwave_help",
      "label": "Say that humans may be useful and ask whether the Decepticons need help on Earth.",
      "nextSceneId": "HUMAN_SOUNDWAVE_PURPOSE_USEFULNESS",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_contact_purpose",
          "value": "usefulness"
        },
        {
          "type": "stat",
          "group": "faction",
          "key": "decepticon",
          "amount": 1
        }
      ]
    },
    {
      "id": "human_admit_soundwave_curiosity",
      "label": "Admit that you wanted to know whether the device would answer.",
      "nextSceneId": "HUMAN_SOUNDWAVE_PURPOSE_CURIOSITY",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_contact_purpose",
          "value": "curiosity"
        }
      ]
    },
    {
      "id": "human_end_soundwave_after_truth",
      "label": "End the connection and leave before the conversation goes farther.",
      "nextSceneId": "HUMAN_SOUNDWAVE_CUT_AND_RUN",
      "timeCostHours": 1
    }
  ]
};

export default page;
