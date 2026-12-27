import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_IRONHIDE_HELP_ARGUMENT",
  "origin": "human",
  "chapter": 1,
  "title": "Then Give Us Rules",
  "speaker": "Ironhide",
  "body": `“The Autobots are protecting people,” you say. “You are fighting on a planet that is not yours, and we want to know whether there is something we can do to help.”

Ironhide remains skeptical.

“Helpin’ sounds good right up until somebody gets stepped on. Humans don’t belong underfoot in an active Cybertronian base.”

{{friendOne}} looks past him toward the route Hound is guarding.

“But I saw that you have Spike and Sparkplug in there.”

Ironhide pauses.

Hound glances toward him.

“They were interviewed after the oil-rig attack,” {{friendOne}} continues. “We recognized them. If it is too dangerous for humans, why are they allowed inside?”

Ironhide does not deny it.

“They didn’t track us down and show up uninvited.”

“No,” you say. “But they are helping.”

That is harder for him to dismiss.

“Spike and Sparkplug know when to listen,” Ironhide says. “They stay with an escort, and even then, it ain’t safe.”

“Then give us rules,” {{friendTwo}} says. “We are not asking you to put us in the middle of a battle.”

Ironhide reopens the communication channel.

“Ironhide to Prime. There’s more to this than three humans wanderin’ too close. They know about the Witwickys, they say they want to help, and they’re not takin’ ‘go home’ for an answer.”

He keeps his optics on you while he waits.

“Prime’s decision. Not mine.”`,
  "choices": [
    {
      "id": "human_wait_for_optimus",
      "label": "Wait for Optimus Prime's decision.",
      "nextSceneId": "HUMAN_WAIT_FOR_OPTIMUS_OPEN",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "waiting_for_optimus",
          "value": true
        }
      ]
    },
    {
      "id": "human_leave_before_optimus",
      "label": "Decide not to push farther and leave.",
      "nextSceneId": "HUMAN_HOME_HUB",
      "timeCostHours": 2
    }
  ]
};

export default page;
