import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_DECEPTICON_SECOND_WEEK",
  "origin": "human",
  "chapter": 2,
  "title": "The Twelfth Day",
  "body": `During the second week, the communicator becomes part of the room without becoming ordinary.

No one touches it casually. No one forgets what it is. But the three of you learn how to eat, talk, plan, and continue living while it remains silent nearby.

The notebooks grow thicker. The first relay-site sketches are joined by maps, clipped newspaper articles, handwritten broadcast times, and lists of reports that might be real or might be panic.

Twelve days after returning home, the regular evening program disappears in the middle of a sentence.

The screen cuts to a network news desk beneath a red banner:

BREAKING NEWS — DECEPTICON ATTACK IN PROGRESS

The first report is confused. Aircraft have crossed restricted airspace. Emergency calls are coming from a major hydroelectric installation. Power fluctuations are spreading across several states, but officials have not yet named the site.

Then live helicopter footage replaces the anchor. Smoke rises above a massive concrete dam while emergency vehicles race away from the complex.`,
  "choices": [
    {
      "id": "human_follow_decepticon_breaking_news",
      "label": "Listen to the report.",
      "nextSceneId": "HUMAN_DECEPTICON_BREAKING_NEWS",
      "timeCostHours": 0,
      "effects": [
        {
          "type": "flag",
          "key": "decepticon_breaking_news_seen",
          "value": true
        }
      ]
    },
    {
      "id": "human_turn_off_decepticon_breaking_news",
      "label": "Turn off the television.",
      "nextSceneId": "ENDING_DOOR_STAYED_CLOSED",
      "timeCostHours": 0,
      "effects": [
        {
          "type": "flag",
          "key": "turned_off_decepticon_breaking_news",
          "value": true
        }
      ]
    }
  ]
};

export default page;
