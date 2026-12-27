import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RELAY_OUTSIDE_PERIMETER",
  "origin": "human",
  "chapter": 1,
  "title": "Outside the Perimeter",
  "body": `The three of you stand on the highway shoulder beyond the final barricade.

The damaged relay station is hidden behind emergency vehicles, temporary fencing, and the rise of the land. Workers move through the checkpoint, but no one allows the trio back through.

Traffic passes slowly in the open lane. Your vehicle is still where you left it farther down the highway.

{{friendOne}} looks back toward the roadblock.

“We are not getting another chance to walk in there.”

{{friendTwo}} checks what evidence remains with the trio.

“Then we leave before somebody decides to ask more questions.”

The relay site is behind the perimeter now. Whatever happens next must begin from outside it.`,
  "choices": [
    {
      "id": "human_leave_highway_after_relay_catch",
      "label": "Return to the vehicle and take the evidence home.",
      "nextSceneId": "HUMAN_RELAY_RETURN_HOME",
      "timeCostHours": 2,
      "effects": [
        {
          "type": "flag",
          "key": "returned_to_highway_after_relay_catch",
          "value": true
        }
      ]
    }
  ]
};

export default page;
