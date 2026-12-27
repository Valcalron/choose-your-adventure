import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_PURPOSE_CURIOSITY",
  "origin": "human",
  "chapter": 1,
  "title": "You Wanted an Answer",
  "speaker": "Soundwave",
  "body": `You admit the simplest truth.

You found something the Decepticons left behind. You believed part of it could communicate. You wanted to know whether anyone would answer.

“Curiosity confirmed.”

“Behavior resulted in entry to a restricted disaster site, exposure to damaged alien technology, and direct contact with an unknown military force.”

“Survival probability reduced.”

He still does not disconnect.

“Expected gain?”`,
  "choices": [
    {
      "id": "human_expected_proof_of_connection",
      "label": "Say you wanted proof that the device was still connected to someone.",
      "nextSceneId": "HUMAN_SOUNDWAVE_GAIN_PROOF",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_expected_gain",
          "value": "proof"
        }
      ]
    },
    {
      "id": "human_expected_direct_contact",
      "label": "Say you wanted direct contact with a Decepticon.",
      "nextSceneId": "HUMAN_SOUNDWAVE_GAIN_CONTACT",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_expected_gain",
          "value": "contact"
        }
      ]
    },
    {
      "id": "human_expected_negotiation_chance",
      "label": "Say you hoped contact might create an opportunity to negotiate.",
      "nextSceneId": "HUMAN_SOUNDWAVE_GAIN_NEGOTIATION",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_expected_gain",
          "value": "negotiation"
        }
      ]
    },
    {
      "id": "human_expected_nothing_beyond_answer",
      "label": "Say you expected nothing beyond learning whether anyone would answer.",
      "nextSceneId": "HUMAN_SOUNDWAVE_GAIN_NOTHING",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_expected_gain",
          "value": "answer"
        }
      ]
    },
    {
      "id": "human_end_after_curiosity_followup",
      "label": "End the exchange without explaining further.",
      "nextSceneId": "HUMAN_SOUNDWAVE_CONTACT_END",
      "timeCostHours": 1
    }
  ]
};

export default page;
