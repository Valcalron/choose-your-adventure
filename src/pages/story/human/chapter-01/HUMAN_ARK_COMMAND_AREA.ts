import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_ARK_COMMAND_AREA",
  "origin": "human",
  "chapter": 1,
  "title": "The Main Command Area",
  "body": `The passage opens into the Ark's main command area.

The chamber was built for Cybertronians. Consoles rise far above the three humans, illuminated displays cover the walls, and Teletraan I dominates the room. The damaged spacecraft functions as the Autobots' headquarters, though scorched metal and unfinished repairs still show what happened to it.

Autobots work at stations, cross the room on assignments, and move around the newcomers with visible care.

Optimus keeps the trio close to the edge of the main walkway.

“Remain together and stay where your escort can see you.”

Hound stays nearby. Ironhide moves ahead to warn the others that humans are entering.

Spike and Sparkplug are already in the command area. Spike notices the newcomers first.

“More humans?”

Sparkplug looks toward Optimus. “They find this place the same way we did?”

“No,” Hound answers. “They tracked us.”

That earns the trio several new looks from around the room.

{{friendOne}} stares up at Teletraan I but does not move toward it.

“I want to see that.”

“We just promised not to wander,” {{friendTwo}} says.

So the three of you remain exactly where Optimus placed you and wait for him to decide what happens next.`,
  "choices": [
    {
      "id": "human_wait_in_ark_command_area",
      "label": "Wait quietly for Optimus's instructions.",
      "nextSceneId": "HUMAN_ARK_HUMAN_ORIENTATION",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "waited_for_optimus_inside_ark",
          "value": true
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "obedience",
          "amount": 1
        }
      ]
    }
  ]
};

export default page;
