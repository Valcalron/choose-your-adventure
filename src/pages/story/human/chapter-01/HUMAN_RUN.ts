import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RUN",
  "origin": "human",
  "chapter": 1,
  "title": "Get Out",
  "body": `The frozen image of Ravage remains on every television.

You do not wait for the anchor to say anything else.

“We’re leaving.”

{{friendOne}} turns toward you. “Leaving for where?”

“Anywhere that isn’t here.”

{{friendTwo}} looks through the front windows at the parking lot. Rows of cars sit beneath the afternoon sun. None of them move. That does not make them feel harmless anymore.

{{outageEffect}}

The three of you push toward the exit as the crowd behind you finally begins to break apart. Someone demands that the employees lock the doors. Someone else is already trying to call home. A man near the checkout insists that the broadcast must be a military hoax.

You barely hear any of it.

Your attention stays on the vehicles.

A station wagon. Two pickup trucks. A delivery van near the loading area. Your own ride.

Every machine in the lot suddenly seems capable of watching you.

Behind you, an engine starts.

All three of you run faster.

Once you are far enough from the store to stop and breathe, the same question remains: where do you go now?`,
  "choices": [
    {
      "id": "human_run_home",
      "label": "Go home, lock everything down, and wait for this to pass.",
      "nextSceneId": "HUMAN_HOME_ARRIVAL",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "ran_home",
          "value": true
        }
      ]
    },
    {
      "id": "human_run_leave_state",
      "label": "Get in the car, leave the state, and stay out of the Cybertronian conflict.",
      "nextSceneId": "HUMAN_LEAVE_STATE",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "attempted_to_leave_state",
          "value": true
        }
      ]
    }
  ]
};

export default page;
