import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SHERMAN_DAM_TRAVEL_START",
  "origin": "human",
  "chapter": 2,
  "title": "Hours Away",
  "body": `The decision to go is immediate. Reaching Sherman Dam is not.

The trio gathers the maps, notes, camera, food, water, and every piece of Cybertronian material that might matter. Then you begin the long drive toward the dam.

The breaking-news broadcast follows through the car radio. Closures spread across the highways nearest the river. Evacuation traffic moves in the opposite direction. Each update changes which roads remain open and makes it clearer that the battle may look very different by the time you arrive.

Sherman Dam is still hours away.

{{friendOne}} looks toward the Decepticon communicator.

“Before we drive all that way, should we see whether he answers?”

{{friendTwo}} keeps watching the road ahead.

“If Soundwave is there, he may already know more than the news does.”`,
  "choices": [
    {
      "id": "human_begin_long_drive_to_sherman",
      "label": "Continue the long drive toward Sherman Dam.",
      "nextSceneId": "HUMAN_SHERMAN_DAM_TRAVEL_WITHOUT_DEVICE",
      "timeCostHours": 4,
      "conditionalRedirects": [
        {
          "requirements": [
            {
              "type": "inventory",
              "item": "Recovered Decepticon relay device"
            }
          ],
          "nextSceneId": "HUMAN_SHERMAN_DAM_CONTACT_ATTEMPT",
          "effects": [
            {
              "type": "flag",
              "key": "attempted_soundwave_contact_on_sherman_route",
              "value": true
            },
            {
              "type": "flag",
              "key": "soundwave_received_sherman_contact_attempt",
              "value": true
            },
            {
              "type": "flag",
              "key": "soundwave_busy_during_sherman_contact_attempt",
              "value": true
            }
          ]
        }
      ]
    }
  ]
};

export default page;
