import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_HOME_HUB",
  "origin": "human",
  "chapter": 1,
  "title": "Back Home",
  "body": `The three of you return home with more answers than you had before and more questions than the television could have answered.

You know the Autobots came from Cybertron. You know their war followed them to Earth. You know they intend to stop Megatron and protect the people caught in the conflict.

You also know that meeting one Autobot does not make the situation safe.

The house is still here. Food, rest, news, and the map on the table are all waiting. For the moment, the next decision belongs to the three of you.`,
  "memoryParagraphs": [
    {
      "requirements": [
        {
          "type": "memory",
          "id": "autobots_declined_help"
        }
      ],
      "body": "You have not forgotten the answer at the Ark: the Autobots did not want additional human help. The reason does not change the fact that you came away without an invitation."
    },
    {
      "requirements": [
        {
          "type": "memory",
          "id": "autobots_refused_entry"
        }
      ],
      "body": "You remember being refused entry to the Ark. If you seek the Autobots again, that encounter will still be part of your history."
    }
  ],
  "choices": [
    {
      "id": "human_home_eat",
      "label": "Eat together and talk while things are quiet.",
      "nextSceneId": "HUMAN_HOME_EAT",
      "timeCostHours": 1
    },
    {
      "id": "human_home_sleep",
      "label": "Rest and get several hours of sleep.",
      "nextSceneId": "HUMAN_HOME_REST",
      "timeCostHours": 8
    },
    {
      "id": "human_home_watch_news",
      "label": "Watch the news for new attacks, rescues, and sightings.",
      "nextSceneId": "HUMAN_HOME_WATCH_NEWS",
      "timeCostHours": 1
    },
    {
      "id": "human_home_discuss_sideswipe",
      "label": "Discuss Sideswipe and what each of you thinks about the Autobots.",
      "nextSceneId": "HUMAN_HOME_DISCUSS",
      "timeCostHours": 1
    },
    {
      "id": "human_home_review_information",
      "label": "Review everything the trio has confirmed so far.",
      "nextSceneId": "HUMAN_HOME_REVIEW",
      "timeCostHours": 1
    },
    {
      "id": "human_home_search_autobots",
      "label": "Search for the Autobots again and try to find where they come from.",
      "nextSceneId": "HUMAN_FIND_ARK_MAP",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "searching_for_ark",
          "value": true
        }
      ]
    },
    {
      "id": "human_home_search_decepticons",
      "label": "Investigate the original power-relay station and look for what the Decepticons left behind.",
      "nextSceneId": "HUMAN_RELAY_TRIP_PREPARATION",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "seeking_faction",
          "value": "decepticons"
        },
        {
          "type": "flag",
          "key": "examined_relay_device",
          "value": false
        },
        {
          "type": "flag",
          "key": "documented_relay_device",
          "value": false
        },
        {
          "type": "flag",
          "key": "searched_relay_site",
          "value": false
        },
        {
          "type": "flag",
          "key": "contacted_soundwave_at_relay",
          "value": false
        },
        {
          "type": "flag",
          "key": "relay_guard_interrupted_soundwave",
          "value": false
        },
        {
          "type": "flag",
          "key": "reported_relay_findings",
          "value": false
        }
      ]
    },
    {
      "id": "human_home_withdraw_after_sideswipe",
      "label": "Stay home and stop looking for either faction.",
      "nextSceneId": "ENDING_DOOR_STAYED_CLOSED_AFTER_AUTOBOT",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "chose_isolation_after_autobot_contact",
          "value": true
        }
      ]
    }
  ]
};

export default page;
