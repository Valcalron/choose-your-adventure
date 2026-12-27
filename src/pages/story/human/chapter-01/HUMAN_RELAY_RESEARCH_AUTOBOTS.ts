import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RELAY_RESEARCH_AUTOBOTS",
  "origin": "human",
  "chapter": 1,
  "title": "The Other Symbol",
  "body": `After entering the site attacked by the Decepticons, the three of you turn to the reports about the machines opposing them.

The Autobots use the red insignia shown in the broadcasts. Optimus Prime appears to lead them. They have repeatedly stopped during battles to protect civilians, assist emergency workers, and limit the damage caused by Decepticon attacks.

That does not make approaching them safe.

It does make them easier to find. Autobots are often reported near rescues and damaged infrastructure, and many of them travel by road rather than disappearing into the air.

{{friendOne}} looks between the notes about the two factions.

“We know how the Decepticons answer when somebody touches their equipment.”

{{friendTwo}} points to the latest credible rescue report.

“Now we could find out how the Autobots answer when somebody approaches them.”`,
  "choices": [
    {
      "id": "human_seek_autobots_after_relay_research",
      "label": "Follow the latest credible report of Autobot activity.",
      "nextSceneId": "HUMAN_SEEK_AUTOBOTS",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "researched_autobots",
          "value": true
        },
        {
          "type": "flag",
          "key": "seeking_faction",
          "value": "autobots"
        }
      ]
    },
    {
      "id": "human_return_home_after_relay_research",
      "label": "Return to the evidence before deciding.",
      "nextSceneId": "HUMAN_RELAY_RETURN_HOME",
      "timeCostHours": 1
    }
  ]
};

export default page;
