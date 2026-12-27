import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_HOME_DISCUSS",
  "origin": "human",
  "chapter": 1,
  "title": "What the Three of You Think",
  "body": `{{friendOne}} believes Sideswipe was irritated because following him was dangerous, not because he wanted to abandon you.

{{friendTwo}} agrees that the Autobots seem to care about humans, but points out that every Autobot sighting may still bring the Decepticons close behind.

Neither friend regrets supporting the decision to find him.

They still support you now. The question is whether the trio has learned enough to stop searching—or enough to search more carefully.`,
  "memoryParagraphs": [
    {
      "requirements": [
        {
          "type": "memory",
          "id": "autobots_declined_help"
        }
      ],
      "body": "Your offer to help the Autobots had been turned down. That experience belongs in the conversation as much as what you have heard on the news."
    },
    {
      "requirements": [
        {
          "type": "memory",
          "id": "autobots_refused_entry"
        }
      ],
      "body": "You also remember the conditions under which Optimus refused to let you enter."
    }
  ],
  "choices": [
    {
      "id": "human_return_home_after_discussion",
      "label": "Return to the other options.",
      "nextSceneId": "HUMAN_HOME_HUB",
      "timeCostHours": 1
    }
  ]
};

export default page;
