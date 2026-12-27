import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_INITIATOR",
  "origin": "human",
  "chapter": 1,
  "title": "Initiator",
  "speaker": "Soundwave",
  "body": `The channel remains open.

Soundwave has recorded what the trio wants, what you claim to offer, and how much information you are willing to provide.

His next question is only one word.

“Initiator?”

He wants to know who made the decision to activate the Decepticon unit.`,
  "choices": [
    {
      "id": "human_claim_soundwave_initiator_player",
      "label": "Say that activating the device was your decision.",
      "nextSceneId": "HUMAN_SOUNDWAVE_AFFILIATION",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_contact_initiator",
          "value": "player"
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "leadership",
          "amount": 1
        }
      ]
    },
    {
      "id": "human_claim_soundwave_initiator_trio",
      "label": "Say that all three of you decided together.",
      "nextSceneId": "HUMAN_SOUNDWAVE_AFFILIATION",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_contact_initiator",
          "value": "trio"
        },
        {
          "type": "stat",
          "group": "relationship",
          "key": "friendOne",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "relationship",
          "key": "friendTwo",
          "amount": 1
        }
      ]
    },
    {
      "id": "human_claim_soundwave_initiator_friend_one",
      "label": "Say that {{friendOne}} first suggested testing the device.",
      "nextSceneId": "HUMAN_SOUNDWAVE_AFFILIATION",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_contact_initiator",
          "value": "friendOne"
        }
      ]
    },
    {
      "id": "human_claim_soundwave_initiator_friend_two",
      "label": "Say that {{friendTwo}} first suggested testing the device.",
      "nextSceneId": "HUMAN_SOUNDWAVE_AFFILIATION",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_contact_initiator",
          "value": "friendTwo"
        }
      ]
    },
    {
      "id": "human_refuse_soundwave_initiator",
      "label": "Tell Soundwave that it is not relevant.",
      "nextSceneId": "HUMAN_SOUNDWAVE_AFFILIATION",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_contact_initiator",
          "value": "withheld"
        }
      ]
    }
  ]
};

export default page;
