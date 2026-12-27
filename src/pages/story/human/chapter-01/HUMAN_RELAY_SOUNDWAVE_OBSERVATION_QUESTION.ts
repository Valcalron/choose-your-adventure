import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RELAY_SOUNDWAVE_OBSERVATION_QUESTION",
  "origin": "human",
  "chapter": 1,
  "title": "State What You Observed",
  "speaker": "Unknown Decepticon",
  "body": `You activate the section pulsing separately from the energy-transfer components.

The alert reaches Soundwave instantly.

The unit identifies three organic life-signs, confirms that the surrounding relay yard was searched, and begins transmitting what its damaged sensors can still detect.

“Unauthorized access detected.”

A second tone follows.

“Site-survey behavior detected.”

The voice offers no introduction.

“State what you observed.”`,
  "choices": [
    {
      "id": "human_report_all_relay_observations",
      "label": "Tell him everything the trio observed at the site.",
      "nextSceneId": "HUMAN_SOUNDWAVE_OBSERVATION_FULL",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_observation_report",
          "value": "full"
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "honesty",
          "amount": 1
        }
      ]
    },
    {
      "id": "human_hide_recovered_component_from_soundwave",
      "label": "Report the damage and tracks, but conceal the recovered component.",
      "nextSceneId": "HUMAN_SOUNDWAVE_OBSERVATION_PARTIAL",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_observation_report",
          "value": "partial"
        },
        {
          "type": "flag",
          "key": "concealed_component_from_soundwave",
          "value": true
        }
      ]
    },
    {
      "id": "human_ask_why_decepticon_stayed_at_relay",
      "label": "Ask why one Decepticon remained near the relay equipment.",
      "nextSceneId": "HUMAN_SOUNDWAVE_OBSERVATION_QUESTION_BACK",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "asked_soundwave_about_relay_operator",
          "value": true
        }
      ]
    },
    {
      "id": "human_refuse_observation_report",
      "label": "Refuse to discuss what the trio found.",
      "nextSceneId": "HUMAN_SOUNDWAVE_OBSERVATION_REFUSED",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_observation_report",
          "value": "refused"
        }
      ]
    },
    {
      "id": "human_lie_no_useful_observations",
      "label": "Claim that the trio found nothing useful.",
      "nextSceneId": "HUMAN_SOUNDWAVE_OBSERVATION_LIE",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_observation_report",
          "value": "lied"
        },
        {
          "type": "flag",
          "key": "lied_to_soundwave_about_relay_site",
          "value": true
        }
      ]
    }
  ]
};

export default page;
