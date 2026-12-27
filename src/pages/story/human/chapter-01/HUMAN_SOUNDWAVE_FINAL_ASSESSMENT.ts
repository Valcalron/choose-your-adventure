import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_FINAL_ASSESSMENT",
  "origin": "human",
  "chapter": 1,
  "title": "Assessment",
  "speaker": "Soundwave",
  "body": `{{soundwaveFinalAssessment}}

Every answer remains stored. Whatever classification Soundwave assigns, the trio is no longer merely three unidentified humans who entered the wrong place.`,
  "choices": [
    {
      "id": "human_complete_soundwave_assessment",
      "label": "Listen as Soundwave concludes the assessment.",
      "nextSceneId": "HUMAN_SOUNDWAVE_CONTACT_END",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "completed_soundwave_assessment",
          "value": true
        }
      ],
      "conditionalRedirects": [
        {
          "requirements": [
            {
              "type": "flag_not",
              "key": "lied_to_soundwave_at_first_contact",
              "equals": true
            },
            {
              "type": "flag_not",
              "key": "lied_to_soundwave_about_relay_site",
              "equals": true
            },
            {
              "type": "flag_not",
              "key": "lied_to_soundwave_about_affiliation",
              "equals": true
            },
            {
              "type": "flag_not",
              "key": "lied_to_soundwave_about_material",
              "equals": true
            },
            {
              "type": "flag_not",
              "key": "relay_guard_interrupted_soundwave",
              "equals": true
            },
            {
              "type": "flag_not",
              "key": "relay_worker_witnessed_soundwave",
              "equals": true
            },
            {
              "type": "flag",
              "key": "soundwave_future_contact",
              "equals": "accepted"
            },
            {
              "type": "stat",
              "group": "relationship",
              "key": "soundwave",
              "min": 3
            }
          ],
          "nextSceneId": "HUMAN_SOUNDWAVE_TAKE_RELAY_DEVICE",
          "effects": [
            {
              "type": "flag",
              "key": "soundwave_authorized_relay_device",
              "value": true
            }
          ]
        },
        {
          "requirements": [
            {
              "type": "flag_not",
              "key": "lied_to_soundwave_at_first_contact",
              "equals": true
            },
            {
              "type": "flag_not",
              "key": "lied_to_soundwave_about_relay_site",
              "equals": true
            },
            {
              "type": "flag_not",
              "key": "lied_to_soundwave_about_affiliation",
              "equals": true
            },
            {
              "type": "flag_not",
              "key": "lied_to_soundwave_about_material",
              "equals": true
            },
            {
              "type": "flag_not",
              "key": "relay_guard_interrupted_soundwave",
              "equals": true
            },
            {
              "type": "flag_not",
              "key": "relay_worker_witnessed_soundwave",
              "equals": true
            },
            {
              "type": "flag",
              "key": "soundwave_future_contact",
              "equals": "conditional"
            },
            {
              "type": "stat",
              "group": "relationship",
              "key": "soundwave",
              "min": 2
            }
          ],
          "nextSceneId": "HUMAN_SOUNDWAVE_TAKE_RELAY_DEVICE",
          "effects": [
            {
              "type": "flag",
              "key": "soundwave_authorized_relay_device",
              "value": true
            }
          ]
        },
        {
          "requirements": [
            {
              "type": "flag_not",
              "key": "lied_to_soundwave_at_first_contact",
              "equals": true
            },
            {
              "type": "flag_not",
              "key": "lied_to_soundwave_about_relay_site",
              "equals": true
            },
            {
              "type": "flag_not",
              "key": "lied_to_soundwave_about_affiliation",
              "equals": true
            },
            {
              "type": "flag_not",
              "key": "lied_to_soundwave_about_material",
              "equals": true
            },
            {
              "type": "flag_not",
              "key": "relay_guard_interrupted_soundwave",
              "equals": true
            },
            {
              "type": "flag_not",
              "key": "relay_worker_witnessed_soundwave",
              "equals": true
            },
            {
              "type": "flag",
              "key": "soundwave_future_contact",
              "equals": "friend_safety_condition"
            },
            {
              "type": "stat",
              "group": "relationship",
              "key": "soundwave",
              "min": 2
            }
          ],
          "nextSceneId": "HUMAN_SOUNDWAVE_TAKE_RELAY_DEVICE",
          "effects": [
            {
              "type": "flag",
              "key": "soundwave_authorized_relay_device",
              "value": true
            }
          ]
        },
        {
          "requirements": [
            {
              "type": "flag_not",
              "key": "lied_to_soundwave_at_first_contact",
              "equals": true
            },
            {
              "type": "flag_not",
              "key": "lied_to_soundwave_about_relay_site",
              "equals": true
            },
            {
              "type": "flag_not",
              "key": "lied_to_soundwave_about_affiliation",
              "equals": true
            },
            {
              "type": "flag_not",
              "key": "lied_to_soundwave_about_material",
              "equals": true
            },
            {
              "type": "flag_not",
              "key": "relay_guard_interrupted_soundwave",
              "equals": true
            },
            {
              "type": "flag_not",
              "key": "relay_worker_witnessed_soundwave",
              "equals": true
            },
            {
              "type": "flag",
              "key": "soundwave_future_contact",
              "equals": "mutual_value"
            },
            {
              "type": "stat",
              "group": "relationship",
              "key": "soundwave",
              "min": 2
            }
          ],
          "nextSceneId": "HUMAN_SOUNDWAVE_TAKE_RELAY_DEVICE",
          "effects": [
            {
              "type": "flag",
              "key": "soundwave_authorized_relay_device",
              "value": true
            }
          ]
        }
      ]
    }
  ]
};

export default page;
