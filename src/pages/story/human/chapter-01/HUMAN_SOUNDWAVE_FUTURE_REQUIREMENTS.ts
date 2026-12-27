import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_FUTURE_REQUIREMENTS",
  "origin": "human",
  "chapter": 1,
  "title": "Conditions",
  "speaker": "Soundwave",
  "body": `“What would future contact require?” you ask.

“Controlled exposure. Verifiable information. Demonstrated competence.”

Soundwave does not promise protection, access, or trust.

“Contact remains conditional.”`,
  "choices": [
    {
      "id": "human_accept_soundwave_contact_conditions",
      "label": "Accept those conditions for now.",
      "nextSceneId": "HUMAN_SOUNDWAVE_FINAL_ASSESSMENT",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_future_contact",
          "value": "conditional"
        }
      ]
    },
    {
      "id": "human_reject_soundwave_contact_conditions",
      "label": "Reject the conditions and end future contact.",
      "nextSceneId": "HUMAN_SOUNDWAVE_FINAL_ASSESSMENT",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_future_contact",
          "value": "refused"
        }
      ]
    }
  ]
};

export default page;
