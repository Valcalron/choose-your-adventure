import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_AFFILIATION",
  "origin": "human",
  "chapter": 1,
  "title": "Affiliation",
  "speaker": "Soundwave",
  "body": `Soundwave records the answer without comment.

“Affiliation?”

The question is broader than employment. He wants to know whether the trio answers to a human authority, another organization, the Autobots, or only yourselves.`,
  "choices": [
    {
      "id": "human_soundwave_affiliation_independent",
      "label": "Say that the trio is acting independently.",
      "nextSceneId": "HUMAN_SOUNDWAVE_INFORMATION_EXPOSURE",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_affiliation",
          "value": "independent"
        },
        {
          "type": "stat",
          "group": "faction",
          "key": "independent",
          "amount": 1
        }
      ]
    },
    {
      "id": "human_soundwave_affiliation_none_yet",
      "label": "Say that none of you has chosen an allegiance.",
      "nextSceneId": "HUMAN_SOUNDWAVE_INFORMATION_EXPOSURE",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_affiliation",
          "value": "unaligned"
        }
      ]
    },
    {
      "id": "human_soundwave_affiliation_both_factions",
      "label": "Say that the trio is trying to understand both factions.",
      "nextSceneId": "HUMAN_SOUNDWAVE_INFORMATION_EXPOSURE",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_affiliation",
          "value": "investigating_both"
        }
      ]
    },
    {
      "id": "human_soundwave_affiliation_autobot_interest",
      "label": "Admit that the trio may also seek contact with the Autobots.",
      "nextSceneId": "HUMAN_SOUNDWAVE_INFORMATION_EXPOSURE",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_affiliation",
          "value": "autobot_interest"
        }
      ]
    },
    {
      "id": "human_soundwave_affiliation_government_lie",
      "label": "Claim that the trio is working with a human government agency.",
      "nextSceneId": "HUMAN_SOUNDWAVE_INFORMATION_EXPOSURE",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_affiliation",
          "value": "false_government_claim"
        },
        {
          "type": "flag",
          "key": "lied_to_soundwave_about_affiliation",
          "value": true
        }
      ]
    },
    {
      "id": "human_refuse_soundwave_affiliation",
      "label": "Refuse to name any affiliation.",
      "nextSceneId": "HUMAN_SOUNDWAVE_INFORMATION_EXPOSURE",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_affiliation",
          "value": "withheld"
        }
      ]
    }
  ]
};

export default page;
