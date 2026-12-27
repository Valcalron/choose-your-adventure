import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RELAY_RETURN_HOME",
  "origin": "human",
  "chapter": 1,
  "title": "What You Brought Home",
  "body": `The three of you make it back without being stopped by the roadblocks.

{{relayReturnSummary}}

The relay station is behind you. The evidence is not.

Before deciding what comes next, the trio needs to place everything together, separate what is known from what is only suspected, and agree on what to do if Soundwave ever speaks through the communicator again.`,
  "choices": [
    {
      "id": "human_report_relay_findings_for_autobots",
      "label": "Report what the trio found and ask that the information be passed to the Autobots.",
      "nextSceneId": "HUMAN_RELAY_REPORT_FINDINGS",
      "timeCostHours": 1,
      "requirements": [
        {
          "type": "flag_not",
          "key": "contacted_soundwave_at_relay",
          "equals": true
        },
        {
          "type": "flag_not",
          "key": "reported_relay_findings",
          "equals": true
        }
      ],
      "effects": [
        {
          "type": "flag",
          "key": "reported_relay_findings",
          "value": true
        },
        {
          "type": "flag",
          "key": "seeking_faction",
          "value": "autobots"
        },
        {
          "type": "flag",
          "key": "pivoted_from_decepticon_investigation_to_autobots",
          "value": true
        },
        {
          "type": "stat",
          "group": "faction",
          "key": "autobot",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "honesty",
          "amount": 1
        }
      ]
    },
    {
      "id": "human_review_relay_evidence",
      "label": "Review everything collected at the relay site.",
      "nextSceneId": "HUMAN_RELAY_REVIEW_EVIDENCE",
      "timeCostHours": 1
    },
    {
      "id": "human_investigate_autobots_after_relay",
      "label": "Research the Autobots before deciding which faction to approach next.",
      "nextSceneId": "HUMAN_RELAY_RESEARCH_AUTOBOTS",
      "timeCostHours": 1
    },
    {
      "id": "human_stop_after_relay_investigation",
      "label": "Put the evidence away and stop searching for either faction.",
      "nextSceneId": "ENDING_DOOR_STAYED_CLOSED",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "chose_isolation_after_relay",
          "value": true
        }
      ]
    }
  ]
};

export default page;
