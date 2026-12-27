import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_INFORMATION_EXPOSURE",
  "origin": "human",
  "chapter": 1,
  "title": "Who Else Knows",
  "speaker": "Soundwave",
  "body": `Soundwave does not ask whether the trio trusts one another.

He asks the operational question.

“Information exposure?”

Then he clarifies.

“Who else knows of your destination, observations, or contact?”`,
  "choices": [
    {
      "id": "human_soundwave_exposure_trio_only",
      "label": "Say that only the three of you know what happened here.",
      "nextSceneId": "HUMAN_SOUNDWAVE_MATERIAL_GATE",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_information_exposure",
          "value": "trio_only"
        }
      ]
    },
    {
      "id": "human_soundwave_exposure_families",
      "label": "Say that family may know where you went, but not what you found.",
      "nextSceneId": "HUMAN_SOUNDWAVE_MATERIAL_GATE",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_information_exposure",
          "value": "families_destination_only"
        }
      ]
    },
    {
      "id": "human_soundwave_exposure_worker",
      "label": "Admit that a worker caught the trio inside the perimeter.",
      "nextSceneId": "HUMAN_SOUNDWAVE_MATERIAL_GATE",
      "timeCostHours": 1,
      "requirements": [
        {
          "type": "flag",
          "key": "caught_at_relay_site",
          "equals": true
        }
      ],
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_information_exposure",
          "value": "worker_witness"
        }
      ]
    },
    {
      "id": "human_soundwave_exposure_documented",
      "label": "Admit that the trio documented the device and may show the evidence to others.",
      "nextSceneId": "HUMAN_SOUNDWAVE_MATERIAL_GATE",
      "timeCostHours": 1,
      "requirements": [
        {
          "type": "flag",
          "key": "documented_relay_device",
          "equals": true
        }
      ],
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_information_exposure",
          "value": "documented_for_possible_release"
        }
      ]
    },
    {
      "id": "human_refuse_soundwave_exposure",
      "label": "Refuse to tell him who else may know.",
      "nextSceneId": "HUMAN_SOUNDWAVE_MATERIAL_GATE",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_information_exposure",
          "value": "withheld"
        }
      ]
    }
  ]
};

export default page;
