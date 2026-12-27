import type { StoryScene } from "../../../../types/game";

const page: StoryScene = {
  "id": "HUMAN_START",
  "origin": "human",
  "chapter": 1,
  "title": "Aliens Exist",
  "body": `ALIEN ROBOTS ATTACK NORTHWEST POWER CENTER

The headline fills every television in the store.

“We interrupt our regular programming for a developing emergency at an inland desert power-relay facility in the American Northwest.”

The picture changes to distant helicopter footage. At first, the station appears normal: transmission towers, power lines, and maintenance buildings surrounded by miles of open desert.

Then a gray-and-red fighter jet sweeps across the facility. It banks sharply, descends, and transforms before reaching the ground. Metal shifts around a humanoid frame. Wings fold against its back. Red optics flash as the towering robot lands among the relay towers.

A second machine moves in with it. Blue armor covers its frame, with a broad chest and a pale face beneath a dark helmet. It immediately begins examining the station’s equipment while the aircraft robot takes position above the workers and control platforms.

“The two machines appear to be coordinating their movements,” the reporter says. “One is airborne. The other may be carrying some form of communications or surveillance equipment.”

The blue robot opens the compartment in its chest.

Something much smaller launches from it.

The object transforms before it strikes the ground, becoming a compact purple-and-black robot. It raises both arms.

The earth begins to shake.

Workers flee as the ground splits beneath the relay center. Support structures buckle. Electrical conduits tear free, showering the facility with sparks.

“The smaller machine appears to be generating seismic vibrations,” the anchor says. “Engineers believe it is deliberately exposing the station’s underground power systems.”

The attack is not random. The machines know exactly where the power is stored and how to reach it.

The reporter’s voice returns over the footage. “Witnesses say the aircraft robot has been called Starscream. The blue machine appears to be Soundwave. The smaller robot responsible for the seismic damage has been identified as Rumble.”

Soundwave’s chest compartment opens again.

This time, a black shape springs from it and lands on four legs.

The camera operator tries to zoom in, but the machine moves too quickly. It is low to the ground, built like a mechanical cat, with narrow red optics fixed directly on the news crew.

“There is another one,” the reporter says, her voice dropping. “It appears to be some kind of—”

The black machine turns its head toward the camera.

For one second, it stands perfectly still.

Then it charges.

The picture jolts violently as the camera operator stumbles backward. The frame fills with black metal, silver jaws, and red optics.

There is a sharp metallic impact.

The broadcast goes dark.

No scream follows. No one is shown being hurt. There is only static.

Several seconds later, the anchor returns, visibly shaken.

“We have lost the ground camera at the relay station. We do not know the condition of the crew.”

A new line appears beneath the headline:

CONTACT LOST WITH NEWS TEAM

“We are being told the animal-like machine may have deliberately disabled the camera. Authorities have not confirmed that it attacked anyone. One worker who escaped the station says the blue machine called it Ravage.”

The station switches back to helicopter footage. Additional aircraft and vehicles are arriving at the relay center now. More towering machines transform and advance toward the exposed power systems. A larger silver robot carrying an enormous cannon on his arm appears among them, and the first attackers immediately turn toward him.

Even without sound, the chain of command is clear.

The silver machine is in charge.

Then a red transport truck and several ordinary-looking cars race across the desert toward the station.

“At first, authorities believed these vehicles belonged to emergency personnel.”

The red truck transforms.

A blue-and-red robot rises between the fleeing workers and the attacking machines. The other vehicles transform behind him and move to protect the humans still trapped inside the relay center.

“A second group of mechanical beings has now entered the conflict. Witnesses say this group appears to be opposing the attackers, but officials are warning the public not to assume that either side is friendly.”

The picture cuts between smoke, damaged power towers, and distant flashes of weapons fire.

“We repeat: these machines may be able to disguise themselves as ordinary cars, trucks, aircraft, electronic equipment, or machinery. Do not approach an unfamiliar or abandoned vehicle. Report anything behaving unusually, especially near damaged electrical equipment.”

The screen returns to the frozen image of Ravage looking directly into the camera.

Around you, no one moves away from the televisions.

{{friendOne}} stands rigid beside you. {{friendTwo}} has stopped pretending this might be a hoax.

Outside, the parking lot is full of ordinary cars.

At least, they look ordinary.`,
  "choices": [
    {
      "id": "human_investigate",
      "label": "Tell {{friendOne}} and {{friendTwo}} you need to see the attack site for yourselves.",
      "nextSceneId": "HUMAN_RELAY_TRIP_PREPARATION",
      "effects": [
        {
          "type": "stat",
          "group": "personality",
          "key": "curiosity",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "leadership",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "relationship",
          "key": "friendOne",
          "amount": 1
        },
        {
          "type": "flag",
          "key": "trio_investigates_relay_attack",
          "value": true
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
      "id": "human_cautious",
      "label": "Keep the three of you together, spend time gathering reports, and map the Autobots' movements.",
      "nextSceneId": "HUMAN_FIND_ARK_MAP",
      "effects": [
        {
          "type": "stat",
          "group": "faction",
          "key": "independent",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "relationship",
          "key": "friendTwo",
          "amount": 1
        },
        {
          "type": "stat",
          "group": "personality",
          "key": "honesty",
          "amount": 1
        },
        {
          "type": "flag",
          "key": "researched_autobots",
          "value": true
        },
        {
          "type": "flag",
          "key": "built_autobot_sighting_map",
          "value": true
        },
        {
          "type": "flag",
          "key": "map_built_without_direct_contact",
          "value": true
        }
      ],
      "timeCostHours": 48
    },
    {
      "id": "human_run",
      "label": "Get {{friendOne}} and {{friendTwo}} out of the store and run.",
      "nextSceneId": "HUMAN_RUN",
      "timeCostHours": 1,
      "effects": [
        {
          "type": "flag",
          "key": "chose_to_run",
          "value": true
        }
      ]
    }
  ]
};

export default page;
