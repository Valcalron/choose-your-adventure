import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_DECEPTICON_QUIET_WEEK",
  "origin": "human",
  "chapter": 2,
  "title": "A Week Without an Answer",
  "body": `By the end of the first week, the damaged relay station is no longer the first story on every broadcast.

Repair crews continue working behind the roadblocks. Officials repeat that the investigation is ongoing. Newspapers print grainy photographs of the attack beside guesses about where the alien machines went.

For everyone else, the event begins becoming something that happened last week.

For the three of you, it remains present every day.

You return to familiar routines. Conversations begin including ordinary things again. Someone makes a joke without forcing it. An evening passes in which the communicator is not the first subject discussed.

Still, every meeting ends with the same check: the purple light has not changed, and Soundwave has not returned.

The silence gives the trio time to become more organized, but it provides no answer about whether you are being ignored, tested, or simply remembered for later.`,
  "choices": [
    {
      "id": "human_continue_life_and_monitor_news",
      "label": "Continue your normal routines while monitoring television, radio, and newspapers together.",
      "nextSceneId": "HUMAN_DECEPTICON_SECOND_WEEK",
      "timeCostHours": 120,
      "effects": [
        {
          "type": "flag",
          "key": "maintained_normal_routines",
          "value": true
        }
      ]
    },
    {
      "id": "human_build_energy_target_map_during_week",
      "label": "Spend the evenings building a map of major energy sites and suspicious outages.",
      "nextSceneId": "HUMAN_DECEPTICON_SECOND_WEEK",
      "timeCostHours": 120,
      "effects": [
        {
          "type": "flag",
          "key": "built_decepticon_energy_target_map",
          "value": true
        },
        {
          "type": "stat",
          "group": "faction",
          "key": "decepticon",
          "amount": 1
        }
      ]
    },
    {
      "id": "human_study_first_soundwave_conversation",
      "label": "Review every word Soundwave said and prepare better questions for another conversation.",
      "nextSceneId": "HUMAN_DECEPTICON_SECOND_WEEK",
      "timeCostHours": 120,
      "effects": [
        {
          "type": "flag",
          "key": "prepared_second_soundwave_questions",
          "value": true
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "curiosity",
          "amount": 1
        }
      ]
    }
  ]
};

export default page;
