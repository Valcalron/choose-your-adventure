import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RELAY_DEVICE_HUB",
  "origin": "human",
  "chapter": 1,
  "title": "Among the Damage",
  "body": `You are careful enough to get inside.

The Decepticons are gone. The Autobots and most emergency crews have moved on.

What remains is scorched ground, torn power lines, collapsed equipment, and enormous footprints pressed into the dirt.

Then you notice something attached beneath one of the damaged transformer housings.

It does not belong to the power station.

The device is built from dark Cybertronian metal. Narrow connections have been driven directly into the relay equipment, and a faint purple light pulses beneath its casing.

Most of the device appears connected to the damaged power system. One pulsing section is separate from the energy-transfer components.

The Decepticons did not remove everything when they left.

The device may be damaged.

It may also still be active.`,
  "choices": [
    {
      "id": "human_examine_relay_device",
      "label": "Examine the device without touching it.",
      "nextSceneId": "HUMAN_RELAY_EXAMINE_DEVICE",
      "timeCostHours": 1,
      "requirements": [
        {
          "type": "flag",
          "key": "examined_relay_device",
          "equals": false
        }
      ],
      "effects": [
        {
          "type": "flag",
          "key": "examined_relay_device",
          "value": true
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "curiosity",
          "amount": 1
        }
      ],
      "chanceRedirect": {
        "probability": 0.15,
        "nextSceneId": "HUMAN_RELAY_CAUGHT_BY_WORKER",
        "effects": [
          {
            "type": "flag",
            "key": "caught_at_relay_site",
            "value": true
          },
          {
            "type": "flag",
            "key": "relay_caught_during",
            "value": "examining the device"
          }
        ]
      }
    },
    {
      "id": "human_document_relay_device",
      "label": "Photograph and sketch the device and its connections.",
      "nextSceneId": "HUMAN_RELAY_DOCUMENT_DEVICE",
      "timeCostHours": 1,
      "requirements": [
        {
          "type": "flag",
          "key": "documented_relay_device",
          "equals": false
        }
      ],
      "effects": [
        {
          "type": "flag",
          "key": "documented_relay_device",
          "value": true
        },
        {
          "type": "inventory_add",
          "item": "Relay device photographs and sketches"
        }
      ],
      "chanceRedirect": {
        "probability": 0.15,
        "nextSceneId": "HUMAN_RELAY_CAUGHT_BY_WORKER",
        "effects": [
          {
            "type": "flag",
            "key": "caught_at_relay_site",
            "value": true
          },
          {
            "type": "flag",
            "key": "relay_caught_during",
            "value": "documenting the device"
          }
        ]
      }
    },
    {
      "id": "human_search_relay_site",
      "label": "Search the rest of the relay site, then return to the device.",
      "nextSceneId": "HUMAN_RELAY_SEARCH_SITE",
      "timeCostHours": 2,
      "requirements": [
        {
          "type": "flag",
          "key": "searched_relay_site",
          "equals": false
        }
      ],
      "effects": [
        {
          "type": "flag",
          "key": "searched_relay_site",
          "value": true
        },
        {
          "type": "inventory_add",
          "item": "Discarded Cybertronian component"
        }
      ],
      "chanceRedirect": {
        "probability": 0.15,
        "nextSceneId": "HUMAN_RELAY_CAUGHT_BY_WORKER",
        "effects": [
          {
            "type": "flag",
            "key": "caught_at_relay_site",
            "value": true
          },
          {
            "type": "flag",
            "key": "relay_caught_during",
            "value": "searching the relay yard"
          }
        ]
      }
    },
    {
      "id": "human_activate_relay_communicator_without_site_search",
      "label": "Activate the section that may be a communicator.",
      "nextSceneId": "HUMAN_RELAY_SOUNDWAVE_CONTACT",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "contacted_soundwave_at_relay",
          "value": true
        },
        {
          "type": "flag",
          "key": "first_decepticon_contact",
          "value": "soundwave"
        },
        {
          "type": "stat",
          "group": "faction",
          "key": "decepticon",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "relationship",
          "key": "soundwave",
          "amount": 1
        }
      ],
      "chanceRedirect": {
        "probability": 0.15,
        "nextSceneId": "HUMAN_RELAY_SOUNDWAVE_GUARD_INTERRUPT",
        "effects": [
          {
            "type": "flag",
            "key": "caught_at_relay_site",
            "value": true
          },
          {
            "type": "flag",
            "key": "relay_caught_during",
            "value": "activating the communicator"
          },
          {
            "type": "flag",
            "key": "relay_guard_interrupted_soundwave",
            "value": true
          }
        ]
      },
      "requirements": [
        {
          "type": "flag",
          "key": "searched_relay_site",
          "equals": false
        }
      ]
    },
    {
      "id": "human_activate_relay_communicator_after_site_search",
      "label": "Activate the section that may be a communicator.",
      "nextSceneId": "HUMAN_RELAY_SOUNDWAVE_OBSERVATION_QUESTION",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "contacted_soundwave_at_relay",
          "value": true
        },
        {
          "type": "flag",
          "key": "first_decepticon_contact",
          "value": "soundwave"
        },
        {
          "type": "stat",
          "group": "faction",
          "key": "decepticon",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "relationship",
          "key": "soundwave",
          "amount": 1
        }
      ],
      "chanceRedirect": {
        "probability": 0.15,
        "nextSceneId": "HUMAN_RELAY_SOUNDWAVE_GUARD_INTERRUPT",
        "effects": [
          {
            "type": "flag",
            "key": "caught_at_relay_site",
            "value": true
          },
          {
            "type": "flag",
            "key": "relay_caught_during",
            "value": "activating the communicator"
          },
          {
            "type": "flag",
            "key": "relay_guard_interrupted_soundwave",
            "value": true
          }
        ]
      },
      "requirements": [
        {
          "type": "flag",
          "key": "searched_relay_site",
          "equals": true
        }
      ]
    },
    {
      "id": "human_remove_relay_device",
      "label": "Try to remove the entire device from the relay equipment.",
      "nextSceneId": "HUMAN_RELAY_REMOVE_DEVICE",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "removed_relay_device",
          "value": true
        },
        {
          "type": "inventory_add",
          "item": "Recovered Decepticon relay device"
        }
      ],
      "chanceRedirect": {
        "probability": 0.15,
        "nextSceneId": "HUMAN_RELAY_CAUGHT_BY_WORKER",
        "effects": [
          {
            "type": "flag",
            "key": "caught_at_relay_site",
            "value": true
          },
          {
            "type": "flag",
            "key": "relay_caught_during",
            "value": "removing the device"
          }
        ]
      }
    },
    {
      "id": "human_leave_relay_site",
      "label": "Leave the device alone and escape with whatever evidence you collected.",
      "nextSceneId": "HUMAN_RELAY_RETURN_HOME",
      "timeCostHours": 2,
      "effects": [
        {
          "type": "flag",
          "key": "left_relay_site_without_contact",
          "value": true
        }
      ],
      "chanceRedirect": {
        "probability": 0.15,
        "nextSceneId": "HUMAN_RELAY_CAUGHT_BY_WORKER",
        "effects": [
          {
            "type": "flag",
            "key": "caught_at_relay_site",
            "value": true
          },
          {
            "type": "flag",
            "key": "relay_caught_during",
            "value": "leaving the relay yard"
          }
        ]
      }
    }
  ]
};

export default page;
