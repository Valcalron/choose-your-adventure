import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_MATERIAL_GATE",
  "origin": "human",
  "chapter": 1,
  "title": "Material Status",
  "speaker": "Soundwave",
  "body": `The unit emits another confirming tone while Soundwave compares the conversation with its sensor record.`,
  "choices": [
    {
      "id": "human_soundwave_material_gate_has_component",
      "label": "Continue.",
      "nextSceneId": "HUMAN_SOUNDWAVE_RECOVERED_MATERIAL",
      "timeCostHours": 1,
      "requirements": [
        {
          "type": "inventory",
          "item": "Discarded Cybertronian component"
        }
      ]
    },
    {
      "id": "human_soundwave_material_gate_no_component",
      "label": "Continue.",
      "nextSceneId": "HUMAN_SOUNDWAVE_FUTURE_CONTACT",
      "timeCostHours": 1,
      "requirements": [
        {
          "type": "flag",
          "key": "searched_relay_site",
          "equals": false
        }
      ]
    }
  ]
};

export default page;
