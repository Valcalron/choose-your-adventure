import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RESEARCH_AUTOBOTS",
  "origin": "human",
  "chapter": 1,
  "title": "About the Autobots",
  "body": `You explain why the Autobots are the faction worth finding first.

{{friendOne}} accepts your reasoning because the Autobots have already risked themselves to save people they did not know.

{{friendTwo}} reaches the same decision for a different reason: a faction willing to speak to humans, help emergency workers, and appear in public is at least possible to approach.

Neither of them argues against your choice. They go with you.

Finding useful information in 1984 is slow. There is no internet to search. The three of you change television channels, tune through radio reports, check newspapers, and make calls that lead mostly to busy signals or people repeating the same eyewitness accounts.

What you can confirm is limited:

The Autobots use the red insignia shown during the interview. Optimus Prime appears to lead them. They have repeatedly stopped to protect civilians. They disguise themselves as vehicles just as the Decepticons do. They are most often seen near rescues, damaged infrastructure, or places the Decepticons have already attacked.

That makes the Autobots easier to find than the Decepticons—but not easy, and not safe.`,
  "choices": [
    {
      "id": "human_seek_autobots",
      "label": "Leave and follow the latest credible report of Autobot activity.",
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
      "id": "human_research_decepticons_second",
      "label": "Spend another hour learning about the Decepticons before leaving.",
      "nextSceneId": "HUMAN_RESEARCH_BOTH_AUTOBOT_FIRST",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "researched_autobots",
          "value": true
        },
        {
          "type": "flag",
          "key": "researched_decepticons",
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
