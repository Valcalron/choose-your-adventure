import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RESEARCH_BOTH_DECEPTICON_FIRST",
  "origin": "human",
  "chapter": 1,
  "title": "Both Symbols",
  "body": `After learning what little the public knows about the Decepticons, you spend another hour gathering reports about the Autobots.

The information is incomplete, but the difference between the factions is clearer.

The Autobots can sometimes be found through rescue reports and public sightings. The Decepticons can usually be found only when they attack something they want.

{{friendOne}} and {{friendTwo}} still support your decision. They are ready to follow whichever path you choose next.`,
  "choices": [
    {
      "id": "human_seek_autobots_after_both_reverse",
      "label": "Follow the latest credible report of Autobot activity.",
      "nextSceneId": "HUMAN_SEEK_AUTOBOTS",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "seeking_faction",
          "value": "autobots"
        }
      ]
    },
    {
      "id": "human_wait_for_decepticons_after_both_reverse",
      "label": "Investigate what the Decepticons left at the original power-relay station.",
      "nextSceneId": "HUMAN_RELAY_TRIP_PREPARATION",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "seeking_faction",
          "value": "decepticons"
        },
        {
          "type": "flag",
          "key": "examined_relay_device",
          "value": false
        },
        {
          "type": "flag",
          "key": "documented_relay_device",
          "value": false
        },
        {
          "type": "flag",
          "key": "searched_relay_site",
          "value": false
        },
        {
          "type": "flag",
          "key": "contacted_soundwave_at_relay",
          "value": false
        },
        {
          "type": "flag",
          "key": "relay_guard_interrupted_soundwave",
          "value": false
        },
        {
          "type": "flag",
          "key": "reported_relay_findings",
          "value": false
        }
      ]
    },
    {
      "id": "human_research_stay_home",
      "label": "Remain inside after all. You are not ready to look for either faction.",
      "nextSceneId": "ENDING_DOOR_STAYED_CLOSED",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "chose_isolation",
          "value": true
        }
      ]
    }
  ]
};

export default page;
