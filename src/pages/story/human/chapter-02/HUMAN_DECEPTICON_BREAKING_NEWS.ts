import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_DECEPTICON_BREAKING_NEWS",
  "origin": "human",
  "chapter": 2,
  "title": "A National Emergency",
  "body": `Every network has interrupted regular programming.

The anchor repeats that the attackers have been identified as Decepticons. Military aircraft are being redirected. State and federal emergency agencies are closing roads, moving civilians away from the river, and warning nearby communities to prepare for power loss.

The scale of the response makes one thing clear before the location is even confirmed: this is not another isolated relay-station attack.

A map appears beside the live footage. The reporter pauses, listens to someone through an earpiece, and then looks directly into the camera.

“We have now confirmed that the facility under attack is Sherman Dam.”

{{friendOne}} stops writing.

{{friendTwo}} looks from the television to the maps spread across the table.

Sherman Dam is one of the largest hydroelectric and water-control projects in the country. Damage there could affect power, water delivery, transportation, and communities far beyond the immediate battle site.`,
  "choices": [
    {
      "id": "human_continue_to_sherman_dam_report",
      "label": "Listen to the rest of the report.",
      "nextSceneId": "HUMAN_SHERMAN_DAM_NEWS",
      "timeCostHours": 0,
      "effects": [
        {
          "type": "flag",
          "key": "sherman_dam_identity_confirmed",
          "value": true
        }
      ]
    },
    {
      "id": "human_turn_off_sherman_dam_confirmation",
      "label": "Turn off the television.",
      "nextSceneId": "ENDING_DOOR_STAYED_CLOSED",
      "timeCostHours": 0,
      "effects": [
        {
          "type": "flag",
          "key": "turned_off_sherman_dam_confirmation",
          "value": true
        }
      ]
    }
  ]
};

export default page;
