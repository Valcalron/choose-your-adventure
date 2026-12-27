import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RELAY_TRIP_PREPARATION",
  "origin": "human",
  "chapter": 1,
  "title": "Before You Leave",
  "body": `The decision is made, but the damaged relay station is far enough away that the trio has time to stop at your house before heading toward the roadblocks.

{{friendOne}} is already checking the route.

{{friendTwo}} looks at the things scattered near the door.

“If we are really doing this, we should decide what we are carrying.”

You have pockets for small items. A backpack would make it easier to carry photographs, notes, supplies, or anything found at the site—but it would also be one more thing to keep track of while sneaking through a restricted area.`,
  "memoryParagraphs": [
    {
      "requirements": [
        {
          "type": "memory",
          "id": "autobots_declined_help"
        }
      ],
      "body": "The Autobots had an opportunity to accept your offer of help, but they declined. You remember that as you prepare to investigate the other faction."
    },
    {
      "requirements": [
        {
          "type": "memory",
          "id": "autobots_refused_entry"
        }
      ],
      "body": "Your previous attempt to gain entry to the Ark ended in a refusal. That experience is still with you."
    }
  ],
  "choices": [
    {
      "id": "human_take_backpack_to_relay",
      "label": "Take a backpack before leaving the house.",
      "nextSceneId": "HUMAN_RELAY_APPROACH",
      "timeCostHours": 0,
      "effects": [
        {
          "type": "inventory_add",
          "item": "Backpack"
        },
        {
          "type": "flag",
          "key": "relay_trip_carry_choice",
          "value": "backpack"
        }
      ]
    },
    {
      "id": "human_leave_with_pockets_only",
      "label": "Leave without a pack and rely on your pockets.",
      "nextSceneId": "HUMAN_RELAY_APPROACH",
      "timeCostHours": 0,
      "effects": [
        {
          "type": "flag",
          "key": "relay_trip_carry_choice",
          "value": "pockets"
        }
      ]
    }
  ]
};

export default page;
