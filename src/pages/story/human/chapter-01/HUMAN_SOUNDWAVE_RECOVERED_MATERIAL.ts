import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_RECOVERED_MATERIAL",
  "origin": "human",
  "chapter": 1,
  "title": "Recovered Material",
  "speaker": "Soundwave",
  "body": `“Recovered material: status?”

The question confirms that the relay unit detected the broken Cybertronian component carried back from the damaged section of the site.`,
  "choices": [
    {
      "id": "human_admit_recovered_component",
      "label": "Admit that the trio has the component.",
      "nextSceneId": "HUMAN_SOUNDWAVE_FUTURE_CONTACT",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_material_status",
          "value": "admitted"
        }
      ]
    },
    {
      "id": "human_offer_return_component",
      "label": "Offer to return it if Soundwave arranges a safe exchange.",
      "nextSceneId": "HUMAN_SOUNDWAVE_FUTURE_CONTACT",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_material_status",
          "value": "offered_return"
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
      "id": "human_keep_recovered_component",
      "label": "Tell him the trio intends to keep it.",
      "nextSceneId": "HUMAN_SOUNDWAVE_FUTURE_CONTACT",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_material_status",
          "value": "retained_openly"
        }
      ]
    },
    {
      "id": "human_ask_why_soundwave_wants_component",
      "label": "Ask why the broken component matters to him.",
      "nextSceneId": "HUMAN_SOUNDWAVE_FUTURE_CONTACT",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_material_status",
          "value": "questioned_value"
        }
      ]
    },
    {
      "id": "human_conceal_recovered_component",
      "label": "Claim that the trio recovered nothing portable.",
      "nextSceneId": "HUMAN_SOUNDWAVE_FUTURE_CONTACT",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_material_status",
          "value": "concealed"
        },
        {
          "type": "flag",
          "key": "lied_to_soundwave_about_material",
          "value": true
        }
      ]
    },
    {
      "id": "human_refuse_recovered_component_answer",
      "label": "Refuse to discuss the component.",
      "nextSceneId": "HUMAN_SOUNDWAVE_FUTURE_CONTACT",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_material_status",
          "value": "withheld"
        }
      ]
    }
  ]
};

export default page;
