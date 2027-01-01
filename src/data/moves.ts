export interface MoveDef {
  id: string;
  name: string;
  cue: string[];
  focus: string;
  muscles: string;
  level: 1 | 2 | 3;
}

export const moves = {
  pelvicTilt: {
    id: "pelvicTilt",
    name: "Pelvic Tilt",
    cue: [
      "Lie on your back, knees bent, feet flat.",
      "Flatten your lower back toward the bed.",
      "Tilt your pelvis up, hold 2 seconds, release.",
    ],
    focus: "Slow and controlled. No straining.",
    muscles: "Core / glutes",
    level: 1,
  },
  gluteBridge: {
    id: "gluteBridge",
    name: "Glute Bridge",
    cue: [
      "Press through your heels.",
      "Lift your hips until shoulders–hips–knees form a line.",
      "Squeeze glutes at the top, lower with control.",
    ],
    focus: "Keep ribs down; do not arch the low back.",
    muscles: "Glutes / hamstrings",
    level: 1,
  },
  heelSlide: {
    id: "heelSlide",
    name: "Heel Slides",
    cue: [
      "Keep hips and lower back still.",
      "Slide one heel toward your glutes, then drag it back.",
      "Move only through a comfortable range.",
    ],
    focus: "Small range is fine. Slow tempo.",
    muscles: "Hamstrings / core",
    level: 1,
  },
  deadBug: {
    id: "deadBug",
    name: "Dead Bug",
    cue: [
      "Press your lower back into the bed.",
      "Reach one arm overhead and the opposite leg out.",
      "Return with control, then switch sides.",
    ],
    focus: "Keep the back grounded the whole time.",
    muscles: "Core / deep abdominals",
    level: 2,
  },
  superman: {
    id: "superman",
    name: "Lying Superman",
    cue: [
      "Lie face down, forehead on a folded towel.",
      "Lift chest and thighs slightly.",
      "Keep your neck long; hold 2 seconds. Skip if uncomfortable.",
    ],
    focus: "Tiny lift is enough. Do not crank the neck.",
    muscles: "Back / glutes",
    level: 2,
  },
  sideLegRaise: {
    id: "sideLegRaise",
    name: "Side-Lying Leg Lift",
    cue: [
      "Lie on your side, head supported.",
      "Lift the top leg to about 45 degrees.",
      "Keep hips stacked; lower slowly.",
    ],
    focus: "Do not roll your hips backward.",
    muscles: "Glutes / hips",
    level: 1,
  },
  clamshell: {
    id: "clamshell",
    name: "Clamshell",
    cue: [
      "Lie on your side, knees bent, feet together.",
      "Keeping feet touching, open the top knee.",
      "Press heels into the bed; close slowly.",
    ],
    focus: "Small, controlled range. No rolling back.",
    muscles: "Glutes / hip rotators",
    level: 1,
  },
  pillowSqueeze: {
    id: "pillowSqueeze",
    name: "Pillow Squeeze",
    cue: [
      "Place a pillow between your knees.",
      "Squeeze firmly for 2 seconds.",
      "Relax slowly; keep ribs down.",
    ],
    focus: "Squeeze hard but breathe.",
    muscles: "Inner thigh / glutes",
    level: 1,
  },
  seatedMarch: {
    id: "seatedMarch",
    name: "Seated March",
    cue: [
      "Sit toward the front of the bed, tall spine.",
      "Lift one knee to a comfortable height.",
      "Alternate slowly; keep your torso upright.",
    ],
    focus: "Chair-less, bed-edge safe. Sit well back if needed.",
    muscles: "Hip flexors / core",
    level: 1,
  },
  seatedKneeExt: {
    id: "seatedKneeExt",
    name: "Seated Knee Extension",
    cue: [
      "Sit tall, loop a towel around one thigh if needed.",
      "Straighten one leg until comfortable.",
      "Hold 1 second, lower slowly; switch.",
    ],
    focus: "Do not lock the knee hard.",
    muscles: "Quads / hips",
    level: 1,
  },
  seatedTwist: {
    id: "seatedTwist",
    name: "Seated Torso Twist",
    cue: [
      "Sit tall, arms crossed or extended.",
      "Rotate your torso to one side within range.",
      "Return center, then twist the other way.",
    ],
    focus: "Rotate from the ribs, not the low back.",
    muscles: "Core / obliques",
    level: 1,
  },
  seatedPress: {
    id: "seatedPress",
    name: "Seated Bottle Press",
    cue: [
      "Hold a water bottle in each hand.",
      "Press both arms overhead only as far as comfortable.",
      "Lower with control; keep ribs down.",
    ],
    focus: "Light resistance. No swinging.",
    muscles: "Shoulders / triceps",
    level: 2,
  },
  seatedCurl: {
    id: "seatedCurl",
    name: "Seated Bottle Curl",
    cue: [
      "Hold bottles at your sides, elbows near ribs.",
      "Bend elbows to lift bottles toward shoulders.",
      "Lower slowly; no swinging.",
    ],
    focus: "Elbows stay near the body.",
    muscles: "Biceps / forearms",
    level: 2,
  },
  seatedOverhead: {
    id: "seatedOverhead",
    name: "Seated Overhead Reach",
    cue: [
      "Reach one arm overhead, palm forward.",
      "Lean slightly away from that side if comfortable.",
      "Switch sides; breathe.",
    ],
    focus: "Keep shoulders relaxed; no pinching.",
    muscles: "Shoulders / lats",
    level: 1,
  },
  shoulderSqueeze: {
    id: "shoulderSqueeze",
    name: "Seated Shoulder Squeeze",
    cue: [
      "Sit tall, arms bent at your sides.",
      "Pull shoulder blades down and together.",
      "Hold 2 seconds, release.",
    ],
    focus: "Down and back. Do not shrug.",
    muscles: "Upper back / posture",
    level: 1,
  },
  seatedCatCow: {
    id: "seatedCatCow",
    name: "Seated Cat-Cow",
    cue: [
      "Sit tall, hands on thighs.",
      "Round your spine gently, then arch slightly.",
      "Move with your breath; keep it small.",
    ],
    focus: "Small range. Never force a bend.",
    muscles: "Spine / mobility",
    level: 1,
  },
  seatedButterfly: {
    id: "seatedButterfly",
    name: "Seated Butterfly",
    cue: [
      "Soles of feet together, knees fall open.",
      "Gently press knees down with your hands.",
      "Hold 20–30 seconds; do not force.",
    ],
    focus: "Ease into the hip stretch.",
    muscles: "Inner thighs / hips",
    level: 1,
  },
  figure4: {
    id: "figure4",
    name: "Figure-4 Stretch",
    cue: [
      "Lie on your back, ankles crossed.",
      "Pull the raised leg toward your chest.",
      "Hold; switch sides. Keep movement gentle.",
    ],
    focus: "Do not bounce. Stop if the hip pinching.",
    muscles: "Glutes / hips",
    level: 1,
  },
  chestOpener: {
    id: "chestOpener",
    name: "Seated Chest Opener",
    cue: [
      "Sit tall, clasp hands behind you or hold the bed frame.",
      "Lift your chest and open your shoulders.",
      "Breathe deeply; no pinching in the back.",
    ],
    focus: "Open, never crank.",
    muscles: "Chest / posture",
    level: 1,
  },
  boxBreath: {
    id: "boxBreath",
    name: "Box Breathing",
    cue: [
      "Breathe in for 4 counts, hold 4, out 4, hold 4.",
      "Keep shoulders relaxed.",
      "Follow the pace of the music.",
    ],
    focus: "Cooldown. Let the music bring you down.",
    muscles: "Breath / recovery",
    level: 1,
  },
} as const satisfies Record<string, MoveDef>;

export type MoveId = keyof typeof moves;

export const move = (id: MoveId): MoveDef => moves[id];