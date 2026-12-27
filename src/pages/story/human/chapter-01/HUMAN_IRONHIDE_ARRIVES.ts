import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_IRONHIDE_ARRIVES",
  "origin": "human",
  "chapter": 1,
  "title": "What Do You Really Want?",
  "speaker": "Ironhide",
  "body": `Hound gestures toward the map.

“They were looking for us.”

Ironhide's expression hardens.

“And they found us?”

“They found the region,” Hound corrects. “By tracking our public sightings and the roads we use.”

Ironhide looks down at the trio.

“You three followed Autobots all the way out here?”

“Not one Autobot,” {{friendOne}} says. “Several.”

{{friendTwo}} taps the map. “We followed the pattern.”

Ironhide studies the routes drawn across it.

“We’d better take a closer look at that map.”

{{friendOne}} shuffles the map to the side and folds part of it over.

“Wait a minute. You can’t just take it.”

Ironhide looks at the map, then back at {{friendOne}}.

“Wasn’t planning to.”

He opens a communication channel.

“Ironhide to Prime. We’ve got three humans out here with Hound. They tracked our movements close enough to find the area.”

There is a brief pause while Optimus answers through the private channel.

Ironhide turns his attention back to you.

“You came all this way, mapped our routes, and kept going after you knew you were getting close.”

His optics settle on you.

“So what do you really want?”`,
  "choices": [
    {
      "id": "human_tell_ironhide_want_to_help",
      "label": "Tell Ironhide the three of you want to help.",
      "nextSceneId": "HUMAN_IRONHIDE_HELP_ARGUMENT",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "offered_to_help_autobots",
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
      "id": "human_leave_when_ironhide_asks",
      "label": "Tell Ironhide you will leave.",
      "nextSceneId": "HUMAN_HOME_HUB",
      "timeCostHours": 2,
      "effects": [
        {
          "type": "flag",
          "key": "left_after_ironhide_question",
          "value": true
        }
      ]
    }
  ]
};

export default page;
