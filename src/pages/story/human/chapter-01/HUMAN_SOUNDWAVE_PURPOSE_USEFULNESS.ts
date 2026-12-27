import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_PURPOSE_USEFULNESS",
  "origin": "human",
  "chapter": 1,
  "title": "Utility Unproven",
  "speaker": "Soundwave",
  "body": `You point out that the Decepticons are operating on an unfamiliar planet.

Humans know the roads, power systems, institutions, and habits of the people living here. That knowledge might be useful.

“Utility: possible.”

“Loyalty: unverified. Competence: partially demonstrated. Risk tolerance: excessive.”

{{friendOne}} leans closer to the device.

“The Autobots have humans helping them. Why don't you?”

Soundwave answers without hesitation.

“Autobot precedent: irrelevant.”

A second tone passes through the speaker.

“Assistance does not equal utility.”

Then he returns to the point he considers measurable.

“Specify utility.”`,
  "choices": [
    {
      "id": "human_offer_infrastructure_knowledge",
      "label": "Offer knowledge of roads, power systems, and local infrastructure.",
      "nextSceneId": "HUMAN_SOUNDWAVE_UTILITY_INFRASTRUCTURE",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_utility_offer",
          "value": "infrastructure"
        }
      ]
    },
    {
      "id": "human_offer_public_observation",
      "label": "Offer to watch public reports and identify useful patterns.",
      "nextSceneId": "HUMAN_SOUNDWAVE_UTILITY_OBSERVATION",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_utility_offer",
          "value": "observation"
        }
      ]
    },
    {
      "id": "human_offer_intermediary_role",
      "label": "Offer to explain human behavior and serve as an intermediary.",
      "nextSceneId": "HUMAN_SOUNDWAVE_UTILITY_INTERMEDIARY",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_utility_offer",
          "value": "intermediary"
        }
      ]
    },
    {
      "id": "human_ask_soundwave_requirements",
      "label": "Ask what service Soundwave would require from them.",
      "nextSceneId": "HUMAN_SOUNDWAVE_UTILITY_REQUIREMENTS",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "asked_soundwave_requirements",
          "value": true
        }
      ]
    },
    {
      "id": "human_withdraw_offer_to_soundwave",
      "label": "Withdraw the offer and end the connection.",
      "nextSceneId": "HUMAN_SOUNDWAVE_CONTACT_END",
      "timeCostHours": 1
    }
  ]
};

export default page;
