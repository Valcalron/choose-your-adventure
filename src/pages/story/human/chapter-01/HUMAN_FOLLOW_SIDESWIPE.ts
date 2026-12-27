import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_FOLLOW_SIDESWIPE",
  "origin": "human",
  "chapter": 1,
  "title": "He Notices",
  "body": `The red Lamborghini notices you almost immediately.

At first, he seems willing to believe that your vehicle simply happens to be traveling the same direction. Then you remain behind him through one turn, another, and a third.

He accelerates.

You keep following.

{{friendOne}} watches the distance between the vehicles widen. “He is testing us.”

{{friendTwo}} grips the seat. “No. He is trying to lose us.”

The Lamborghini leaves the main road and takes a route toward an isolated stretch where there are no pedestrians and few other vehicles.

Then he stops.

The doors open. Red body panels separate and shift. The car rises, transforms, and turns to face all three of you.

Sideswipe folds his arms.

“You have been following me for miles.”

{{friendOne}} says quietly, “At least we found one.”

{{friendTwo}} answers, “That does not mean he is happy about it.”

“I noticed,” Sideswipe says.

His irritation is obvious, but he has chosen to confront you rather than abandon you on the road.`,
  "choices": [
    {
      "id": "human_explain_to_sideswipe",
      "label": "Admit following him was reckless, then explain that the Autobots seem to care about people.",
      "nextSceneId": "HUMAN_SIDESWIPE_CONTACT",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "first_autobot_contact",
          "value": "sideswipe"
        },
        {
          "type": "stat",
          "group": "faction",
          "key": "autobot",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "relationship",
          "key": "sideswipe",
          "amount": 1
        },
        {
          "type": "flag",
          "key": "asked_sideswipe_origin",
          "value": false
        },
        {
          "type": "flag",
          "key": "asked_sideswipe_leaving",
          "value": false
        },
        {
          "type": "flag",
          "key": "asked_sideswipe_decepticons",
          "value": false
        }
      ]
    }
  ]
};

export default page;
