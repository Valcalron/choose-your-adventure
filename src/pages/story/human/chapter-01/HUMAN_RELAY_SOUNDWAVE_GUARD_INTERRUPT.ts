import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RELAY_SOUNDWAVE_GUARD_INTERRUPT",
  "origin": "human",
  "chapter": 1,
  "title": "Two Voices at Once",
  "body": `You press the section pulsing separately from the energy-transfer components.

The purple light stops.

Then every light on the device activates at once.

The alert reaches Soundwave instantly.

A narrow tone sounds from the damaged speaker.

“Unauthorized access detected.”

Before he can ask anything else, a human voice cuts across the relay yard.

“Step away from that equipment!”

A utility worker wearing a temporary security armband has come around the damaged transformer housing. His radio is raised, but the voice coming from the alien device stops him in place.

The speaker continues.

“Three organic life-signs confirmed. Identify yourselves.”

The worker looks from the device to the three of you.

Soundwave already knows someone activated the unit. The only question is how much more he learns before the worker ends the intrusion.`,
  "choices": [
    {
      "id": "human_tell_soundwave_truth",
      "label": "Give your names and admit that you deliberately came to investigate.",
      "nextSceneId": "HUMAN_SOUNDWAVE_TRUTH",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "stat",
          "group": "personality",
          "key": "honesty",
          "amount": 1
        }
      ]
    },
    {
      "id": "human_ask_soundwave_identity",
      "label": "Refuse to identify yourselves until the speaker does.",
      "nextSceneId": "HUMAN_SOUNDWAVE_IDENTITY",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "stat",
          "group": "personality",
          "key": "leadership",
          "amount": 1
        }
      ]
    },
    {
      "id": "human_lie_to_soundwave",
      "label": "Claim to be workers assigned to inspect the damaged relay station.",
      "nextSceneId": "HUMAN_SOUNDWAVE_LIE",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "lied_to_soundwave_at_first_contact",
          "value": true
        }
      ]
    },
    {
      "id": "human_demand_answers_from_soundwave",
      "label": "Demand to know why the Decepticons attacked and what the device was doing.",
      "nextSceneId": "HUMAN_SOUNDWAVE_DEMAND",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "stat",
          "group": "personality",
          "key": "aggression",
          "amount": 1
        }
      ]
    },
    {
      "id": "human_cut_soundwave_connection",
      "label": "Break the connection and run.",
      "nextSceneId": "HUMAN_SOUNDWAVE_CUT_AND_RUN",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "cut_first_soundwave_contact_short",
          "value": true
        }
      ]
    },
    {
      "id": "human_stay_silent_with_soundwave",
      "label": "Stay silent and see what the speaker reveals.",
      "nextSceneId": "HUMAN_SOUNDWAVE_SILENCE",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "stat",
          "group": "personality",
          "key": "curiosity",
          "amount": 1
        }
      ]
    },
    {
      "id": "human_end_soundwave_contact_for_worker",
      "label": "Warn the worker that the device is live, step away, and cooperate.",
      "nextSceneId": "HUMAN_RELAY_CAUGHT_COOPERATE",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "ended_soundwave_contact_for_worker",
          "value": true
        },
        {
          "type": "inventory_remove",
          "item": "Recovered Decepticon relay device"
        }
      ]
    }
  ]
};

export default page;
