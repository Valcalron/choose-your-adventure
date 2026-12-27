import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_OPTIMUS_ARRIVES",
  "origin": "human",
  "chapter": 1,
  "title": "Optimus Prime",
  "speaker": "Optimus Prime",
  "body": `Heavy footsteps approach from beyond the concealed route.

Hound and Ironhide shift aside just enough for a red-and-blue Autobot to come forward. He stops several careful steps away from you, {{friendOne}}, and {{friendTwo}}.

“Greetings. I am Optimus Prime.”

His voice is deep but measured.

“Ironhide tells me that you tracked our movements, found this region, and came here because you wish to help.”

You confirm it.

Optimus lowers himself slightly so that he does not tower over the three of you quite as much.

“Your willingness to help is appreciated. But you must understand why we keep our distance from most humans.”

He gestures toward himself, Hound, and Ironhide.

“Even the smallest among us is many times your size and weight. An accident that would cause little harm to a Cybertronian could seriously injure—or kill—a human.”

Ironhide folds his arms. “One wrong step during an alert, and we might not even see you in time.”

“The Ark is not simply our shelter,” Optimus continues. “It is a damaged spacecraft and an active military base. Equipment is being repaired. Weapons are moved. Autobots may be called into battle without warning.”

He looks at all three of you.

“Helping us would require discipline, patience, and obedience to every safety instruction.”`,
  "choices": [
    {
      "id": "human_agree_to_ark_rules",
      "label": "Agree to follow every rule and safety instruction.",
      "nextSceneId": "HUMAN_ARK_ENTRY_OPEN",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "accepted_ark_safety_rules",
          "value": true
        },
        {
          "type": "stat",
          "group": "faction",
          "key": "autobot",
          "amount": 1
        }
      ]
    },
    {
      "id": "human_ask_what_help_is_needed",
      "label": "Ask what kind of help the Autobots actually need from humans.",
      "nextSceneId": "HUMAN_OPTIMUS_ALREADY_HAS_HELP",
      "timeCostHours": 1
    },
    {
      "id": "human_say_accept_the_risk",
      "label": "Say that the three of you understand the danger and accept the risk.",
      "nextSceneId": "HUMAN_OPTIMUS_SAFETY_Q1",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "claimed_to_accept_ark_risk",
          "value": true
        }
      ]
    },
    {
      "id": "human_leave_after_meeting_optimus",
      "label": "Thank Optimus for speaking with you and leave.",
      "nextSceneId": "HUMAN_HOME_HUB",
      "timeCostHours": 2,
      "effects": [
        {
          "type": "flag",
          "key": "left_after_meeting_optimus",
          "value": true
        }
      ]
    }
  ]
};

export default page;
