import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RESEARCH_DECEPTICONS",
  "origin": "human",
  "chapter": 1,
  "title": "About the Decepticons",
  "body": `You explain why the Decepticons are the faction worth understanding—and finding—first.

{{friendOne}} accepts your reasoning because knowing what the attackers want may be the best way to survive them.

{{friendTwo}} is more uneasy, but still agrees to follow your lead. “Then we do this together, and we do not get between them and whatever they came to take.”

Neither friend abandons you because of the choice.

Research is difficult in 1984. There is no central source of information and no internet to search. The three of you work through television reports, radio broadcasts, newspapers, emergency bulletins, and whatever eyewitness accounts reporters have managed to collect.

What you can confirm is limited:

The Decepticons use the purple insignia shown during the interview. Megatron appears to command them. They target oil, electricity, communications, transportation, and other strategic resources. Soundwave can deploy smaller machines, including Ravage and Rumble. They rarely remain anywhere the public can approach them peacefully.

You cannot simply look up where the Decepticons are.

The only reliable way to find them is during an active attack.`,
  "choices": [
    {
      "id": "human_wait_for_decepticon_attack",
      "label": "Investigate the original power-relay station after the fighting has moved on.",
      "nextSceneId": "HUMAN_RELAY_TRIP_PREPARATION",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "researched_decepticons",
          "value": true
        },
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
      "id": "human_research_autobots_second",
      "label": "Spend another hour learning about the Autobots before leaving.",
      "nextSceneId": "HUMAN_RESEARCH_BOTH_DECEPTICON_FIRST",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "researched_decepticons",
          "value": true
        },
        {
          "type": "flag",
          "key": "researched_autobots",
          "value": true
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
