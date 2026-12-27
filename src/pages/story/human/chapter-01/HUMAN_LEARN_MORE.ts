import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_LEARN_MORE",
  "origin": "human",
  "chapter": 1,
  "title": "What Do We Need to Know?",
  "body": `The interview ends, but none of you moves toward the door yet.

The television keeps cycling between the red Autobot symbol and the purple Decepticon symbol. Reports repeat what is already known, contradict one another, and fill the gaps with guesses.

You explain that leaving without knowing more would be foolish.

{{friendOne}} nods. “Then decide what matters first.”

{{friendTwo}} looks from one symbol to the other. “Whichever one you choose, we stay together.”

They do not need to agree on every reason. They trust you to explain why one faction should be the first one the three of you try to understand—and possibly find.`,
  "choices": [
    {
      "id": "human_explain_autobot_reason",
      "label": "Explain why the Autobots are worth finding.",
      "nextSceneId": "HUMAN_RESEARCH_AUTOBOTS",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "first_researched_faction",
          "value": "autobots"
        }
      ]
    },
    {
      "id": "human_explain_decepticon_reason",
      "label": "Explain why the Decepticons are worth finding.",
      "nextSceneId": "HUMAN_RESEARCH_DECEPTICONS",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "first_researched_faction",
          "value": "decepticons"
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
