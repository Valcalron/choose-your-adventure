import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_FUTURE_CONTACT",
  "origin": "human",
  "chapter": 1,
  "title": "Further Contact",
  "speaker": "Soundwave",
  "body": `Soundwave has enough information to classify the trio, but he asks one final question before closing the channel.

“Future contact accepted?”`,
  "choices": [
    {
      "id": "human_accept_future_soundwave_contact",
      "label": "Accept future contact.",
      "nextSceneId": "HUMAN_SOUNDWAVE_FINAL_ASSESSMENT",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_future_contact",
          "value": "accepted"
        },
        {
          "type": "stat",
          "group": "relationship",
          "key": "soundwave",
          "amount": 1
        }
      ]
    },
    {
      "id": "human_future_contact_requires_information",
      "label": "Accept only when Soundwave has useful information to offer.",
      "nextSceneId": "HUMAN_SOUNDWAVE_FINAL_ASSESSMENT",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_future_contact",
          "value": "mutual_value"
        }
      ]
    },
    {
      "id": "human_future_contact_trio_initiates",
      "label": "Say that only the trio will decide when to contact him again.",
      "nextSceneId": "HUMAN_SOUNDWAVE_FINAL_ASSESSMENT",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_future_contact",
          "value": "trio_initiated_only"
        }
      ]
    },
    {
      "id": "human_future_contact_friend_safety",
      "label": "Accept only if neither friend is endangered by the contact.",
      "nextSceneId": "HUMAN_SOUNDWAVE_FINAL_ASSESSMENT",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_future_contact",
          "value": "friend_safety_condition"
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
      "id": "human_refuse_future_soundwave_contact",
      "label": "Refuse. This was a one-time exchange.",
      "nextSceneId": "HUMAN_SOUNDWAVE_FINAL_ASSESSMENT",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_future_contact",
          "value": "refused"
        }
      ]
    },
    {
      "id": "human_ask_future_contact_requirements",
      "label": "Ask what future contact would require.",
      "nextSceneId": "HUMAN_SOUNDWAVE_FUTURE_REQUIREMENTS",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_future_contact",
          "value": "requirements_requested"
        }
      ]
    }
  ]
};

export default page;
