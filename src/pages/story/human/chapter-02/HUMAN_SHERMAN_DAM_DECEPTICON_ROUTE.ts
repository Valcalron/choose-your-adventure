import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SHERMAN_DAM_DECEPTICON_ROUTE",
  "origin": "human",
  "chapter": 2,
  "title": "The Outer Emergency Perimeter",
  "body": `Hours after leaving home, the trio reaches the first closure connected to the Sherman Dam emergency.

It is not the only one.

State police are turning ordinary traffic away miles from the river. Emergency vehicles have priority in every open lane. Farther ahead, military and federal checkpoints control the roads that still lead toward the dam. Bridges, service roads, overlooks, and access routes shown on the map have all been closed.

The airspace is restricted. Aircraft move overhead. Evacuation traffic continues in the opposite direction while radio reports warn that the fighting has not stopped.

This is nothing like slipping into the relay station after the Decepticons had already left. Sherman Dam is an active battle surrounding one of the most important infrastructure sites in the country. There is no neglected maintenance entrance waiting to be found, and being caught beyond these barriers could mean arrest, injury, or being trapped between Cybertronians.

{{friendOne}} looks toward the distant smoke.

“We came because we wanted answers.”

{{friendTwo}} looks at the checkpoints ahead.

“That does not mean we should walk into this.”

The question can no longer be avoided: should the three of you really go any farther?`,
  "memoryParagraphs": [
    {
      "requirements": [
        {
          "type": "memory",
          "id": "soundwave_answered"
        }
      ],
      "body": "You remember how quickly Soundwave answered at the relay station."
    },
    {
      "requirements": [
        {
          "type": "memory",
          "id": "soundwave_no_answer_at_dam"
        }
      ],
      "body": "This time your attempt to reach Soundwave went unanswered."
    }
  ],
  "choices": [
    {
      "id": "human_find_way_in_from_decepticon_perimeter",
      "label": "Find a way into the secured area.",
      "nextSceneId": "HUMAN_SHERMAN_DAM_SEARCH_FOR_ENTRY",
      "timeCostHours": 2,
      "effects": [
        {
          "type": "flag",
          "key": "actively_searching_for_sherman_entry",
          "value": true
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "ambition",
          "amount": 1
        }
      ]
    },
    {
      "id": "human_turn_back_from_sherman_decepticon_perimeter",
      "label": "Turn back before the trio crosses into the active emergency zone.",
      "nextSceneId": "HUMAN_SHERMAN_DAM_TURN_BACK",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "turned_back_at_sherman_perimeter",
          "value": true
        }
      ]
    },
    {
      "id": "human_observe_sherman_decepticon_perimeter",
      "label": "Remain outside the closures and watch for a safe chance to contact the Decepticons.",
      "nextSceneId": "HUMAN_SHERMAN_DAM_OBSERVE_FROM_DISTANCE",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "sherman_perimeter_plan",
          "value": "observe_for_decepticons"
        }
      ]
    },
    {
      "id": "human_study_sherman_decepticon_access",
      "label": "Study the closures for another route, but do not cross until all three agree.",
      "nextSceneId": "HUMAN_SHERMAN_DAM_ACCESS_MAP",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "sherman_perimeter_plan",
          "value": "study_access"
        }
      ]
    }
  ]
};

export default page;
