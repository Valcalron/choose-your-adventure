import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_RELAY_SOUNDWAVE_CONTACT_PLAN",
  "origin": "human",
  "chapter": 2,
  "title": "Before He Speaks Again",
  "body": `The communicator sits in the middle of the table.

The three of you know that Soundwave answered when the unit was activated. You know he could hear through it, receive information from it, and keep a record of the conversation.

You do not know whether the communicator is doing anything now.

You do not know whether Soundwave can open the channel from his side, what the device transmits while no one is speaking, or whether it can reveal where it has been taken. None of you has the knowledge to answer those questions safely.

{{friendOne}} looks at the slow purple pulse.

“If there is a next conversation, nobody answers alone.”

{{friendTwo}} pulls the notes closer.

“And we decide what we are willing to tell him before he asks.”

The three of you begin setting rules for the next contact—if there is one.`,
  "choices": [
    {
      "id": "human_plan_answer_soundwave_together",
      "label": "Agree to answer only when all three of you are present, using prepared questions and limits.",
      "nextSceneId": "HUMAN_DECEPTICON_CHAPTER_TWO_WAITING",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_next_contact_plan",
          "value": "answer_together"
        },
        {
          "type": "flag",
          "key": "decepticon_chapter_two_plan_complete",
          "value": true
        },
        {
          "type": "stat",
          "group": "relationship",
          "key": "friendOne",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "relationship",
          "key": "friendTwo",
          "amount": 1
        }
      ]
    },
    {
      "id": "human_plan_wait_for_soundwave",
      "label": "Do not activate the communicator again; wait to see whether Soundwave opens the channel first.",
      "nextSceneId": "HUMAN_DECEPTICON_CHAPTER_TWO_WAITING",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_next_contact_plan",
          "value": "wait_for_soundwave"
        },
        {
          "type": "flag",
          "key": "decepticon_chapter_two_plan_complete",
          "value": true
        }
      ]
    },
    {
      "id": "human_plan_refuse_soundwave_and_seek_autobots",
      "label": "Decide not to answer Soundwave again and begin looking for the Autobots instead.",
      "nextSceneId": "HUMAN_RELAY_RESEARCH_AUTOBOTS",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "soundwave_next_contact_plan",
          "value": "refuse_and_seek_autobots"
        },
        {
          "type": "flag",
          "key": "seeking_faction",
          "value": "autobots"
        },
        {
          "type": "stat",
          "group": "faction",
          "key": "autobot",
          "amount": 1
        }
      ]
    }
  ]
};

export default page;
