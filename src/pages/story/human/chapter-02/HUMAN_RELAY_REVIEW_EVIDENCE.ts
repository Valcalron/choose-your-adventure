import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RELAY_REVIEW_EVIDENCE",
  "origin": "human",
  "chapter": 2,
  "title": "What the Site Confirmed",
  "body": `The trio clears the table and lays out every photograph, sketch, note, and piece of Cybertronian material that made it home.

You begin with what is certain.

The Decepticons targeted the relay station for energy. They attached Cybertronian equipment directly to human infrastructure. The device could monitor, measure, and communicate.

{{relayEvidenceReview}}

Then you write down what remains uncertain.

You do not know where the Decepticons are based. You do not know what they plan to attack next. Even with the communicator in front of you, none of you knows what it does while untouched or what Soundwave may still be able to do from his side.

The facts are organized. Now the trio has to decide how to respond to them.`,
  "choices": [
    {
      "id": "human_discuss_future_soundwave_contact",
      "label": "Decide what the trio will do if Soundwave contacts you again.",
      "nextSceneId": "HUMAN_RELAY_SOUNDWAVE_CONTACT_PLAN",
      "timeCostHours": 1,
      "requirements": [
        {
          "type": "flag",
          "key": "contacted_soundwave_at_relay",
          "equals": true
        },
        {
          "type": "inventory",
          "item": "Recovered Decepticon relay device"
        }
      ]
    },
    {
      "id": "human_report_relay_findings_after_review",
      "label": "Report the findings and ask that they be passed to the Autobots.",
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
      "id": "human_research_autobots_after_relay_review",
      "label": "Use what you learned to begin researching the Autobots.",
      "nextSceneId": "HUMAN_RELAY_RESEARCH_AUTOBOTS",
      "timeCostHours": 1
    },
    {
      "id": "human_stop_after_relay_review",
      "label": "Put everything away and stop looking for either faction.",
      "nextSceneId": "ENDING_DOOR_STAYED_CLOSED",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "chose_isolation_after_relay",
          "value": true
        }
      ]
    },
    {
      "id": "human_search_decepticons_after_relay_review",
      "label": "Use the relay evidence to continue searching for Decepticon activity.",
      "nextSceneId": "HUMAN_DECEPTICON_SEARCH_AFTER_RELAY",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "seeking_faction",
          "value": "decepticons"
        },
        {
          "type": "flag",
          "key": "continued_decepticon_search_after_relay",
          "value": true
        },
        {
          "type": "stat",
          "group": "faction",
          "key": "decepticon",
          "amount": 1
        }
      ]
    }
  ]
};

export default page;
