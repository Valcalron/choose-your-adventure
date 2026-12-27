import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_HOUND_INTERCEPTION",
  "origin": "human",
  "chapter": 1,
  "title": "Caught Before the Entrance",
  "speaker": "Hound",
  "body": `You never see the Ark's entrance.

A military-green vehicle appears on the route ahead before the trio can follow the tracks any farther. It stops across the path, transforms, and rises between you and whatever lies beyond.

The Autobot insignia is visible.

Hound studies the vehicle, the three humans inside it, and the folded map covered in marks.

“You are a long way from the nearest town,” he says.

{{friendOne}} looks down at the sightings plotted across the map.

“We may have figured out where the Autobots are coming from.”

Hound's attention settles on the circled region and the routes converging toward it. He looks back toward the concealed approach behind him.

“That,” he says, “is exactly what worries me.”

He is not openly hostile, but he is a scout protecting something the Autobots never intended the public to find.

The trio successfully found the area containing the Ark.

Hound caught all three of you before you could reach its entrance.

“Why were you searching for our base?”`,
  "choices": [
    {
      "id": "human_tell_hound_more_information",
      "label": "Tell Hound you want more information—and explain how easily the trio tracked the Autobots.",
      "nextSceneId": "HUMAN_HOUND_SECURITY_WARNING",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "warned_autobots_about_tracking",
          "value": true
        },
        {
          "type": "flag",
          "key": "chapter_one_complete",
          "value": true
        }
      ]
    },
    {
      "id": "human_tell_hound_want_to_help",
      "label": "Tell Hound the three of you want to help.",
      "nextSceneId": "HUMAN_HOUND_HELP_INTENT",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "offered_to_help_autobots",
          "value": true
        },
        {
          "type": "flag",
          "key": "chapter_one_complete",
          "value": true
        }
      ]
    },
    {
      "id": "human_tell_hound_wanted_proof",
      "label": "Admit that you wanted to see whether the Autobots really had a base here.",
      "nextSceneId": "HUMAN_HOUND_PROOF_ANSWER",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "stat",
          "group": "personality",
          "key": "honesty",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "curiosity",
          "amount": 1
        },
        {
          "type": "flag",
          "key": "chapter_one_complete",
          "value": true
        }
      ]
    },
    {
      "id": "human_leave_hound_immediately",
      "label": "Tell Hound you will leave.",
      "nextSceneId": "HUMAN_HOME_HUB",
      "timeCostHours": 2,
      "effects": [
        {
          "type": "flag",
          "key": "left_ark_region_when_asked",
          "value": true
        },
        {
          "type": "flag",
          "key": "chapter_one_complete",
          "value": true
        }
      ]
    }
  ]
};

export default page;
