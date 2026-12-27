import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_PURPOSE_UNDERSTAND",
  "origin": "human",
  "chapter": 1,
  "title": "Understanding Must Be Earned",
  "speaker": "Soundwave",
  "body": `You explain that the Decepticons appeared on Earth without warning, attacked a power station, and vanished before anyone could ask what they wanted.

You came because you wanted answers from the faction responsible.

“Objective understood,” Soundwave says.

“Information is acquired through utility, leverage, or observation. Curiosity alone establishes none.”

A brief tone passes through the device.

“Information currently possessed?”`,
  "choices": [
    {
      "id": "human_share_all_information_with_soundwave",
      "label": "Tell Soundwave exactly what the trio learned at the relay site.",
      "nextSceneId": "HUMAN_SOUNDWAVE_INFORMATION_FULL",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_information_shared",
          "value": "full"
        }
      ]
    },
    {
      "id": "human_share_only_public_information",
      "label": "Give only information already available through public reports.",
      "nextSceneId": "HUMAN_SOUNDWAVE_INFORMATION_PUBLIC",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_information_shared",
          "value": "public"
        }
      ]
    },
    {
      "id": "human_ask_what_information_soundwave_wants",
      "label": "Ask what information would make the trio useful to him.",
      "nextSceneId": "HUMAN_SOUNDWAVE_INFORMATION_REQUEST",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "asked_soundwave_information_value",
          "value": true
        }
      ]
    },
    {
      "id": "human_end_after_understanding_followup",
      "label": "Refuse to provide more information and end the exchange.",
      "nextSceneId": "HUMAN_SOUNDWAVE_CONTACT_END",
      "timeCostHours": 1
    }
  ]
};

export default page;
