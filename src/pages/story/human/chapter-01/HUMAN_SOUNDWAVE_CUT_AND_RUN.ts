import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_SOUNDWAVE_CUT_AND_RUN",
  "origin": "human",
  "chapter": 1,
  "title": "Unknown Humans",
  "body": `You break the connection and pull your hand away from the device.

The lights go dark for an instant, then resume their slow purple pulse.

The three of you run.

Soundwave received confirmation of three organic life-signs, your movement through the site, and any voices transmitted before the connection ended.

He cannot yet attach confirmed identities to all of it.

Classification: unknown humans. Deliberate contact. Further observation warranted.

Cutting the connection prevents him from learning more right now. It does not erase the contact.`,
  "choices": [
    {
      "id": "human_escape_relay_after_cutting_contact",
      "label": "Use the maintenance route to escape and return home.",
      "nextSceneId": "HUMAN_RELAY_RETURN_HOME",
      "timeCostHours": 2
    }
  ]
};

export default page;
