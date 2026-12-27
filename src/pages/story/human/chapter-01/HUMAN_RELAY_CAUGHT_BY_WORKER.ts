import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RELAY_CAUGHT_BY_WORKER",
  "origin": "human",
  "chapter": 1,
  "title": "Someone Was Still Watching the Site",
  "body": `The trio gets no warning beyond the crunch of boots on broken gravel.

“Hey! You three are not supposed to be in here.”

A utility worker steps around the damaged equipment. A temporary security armband is fastened over one sleeve, and a radio is already in his hand.

He has seen enough to understand the problem: three unauthorized civilians inside a closed disaster site, standing near equipment no human crew recognizes.

{{friendOne}} shifts closer to the evidence you collected.

{{friendTwo}} watches the worker's radio.

The worker points toward the maintenance route behind you.

“Step away from that machinery. Now.”`,
  "choices": [
    {
      "id": "human_cooperate_with_relay_worker",
      "label": "Tell the truth, step away, and cooperate.",
      "nextSceneId": "HUMAN_RELAY_CAUGHT_COOPERATE",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "cooperated_with_relay_worker",
          "value": true
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "honesty",
          "amount": 1
        },
        {
          "type": "inventory_remove",
          "item": "Recovered Decepticon relay device"
        }
      ]
    },
    {
      "id": "human_bluff_relay_worker",
      "label": "Claim that the trio was sent to document the alien damage.",
      "nextSceneId": "HUMAN_RELAY_CAUGHT_BLUFF",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "bluffed_relay_worker",
          "value": true
        },
        {
          "type": "inventory_remove",
          "item": "Recovered Decepticon relay device"
        }
      ]
    },
    {
      "id": "human_run_from_relay_worker",
      "label": "Keep the trio together and run for the maintenance route.",
      "nextSceneId": "HUMAN_RELAY_CAUGHT_RUN",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "ran_from_relay_worker",
          "value": true
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "aggression",
          "amount": 1
        }
      ]
    }
  ]
};

export default page;
