import { writeFile } from "node:fs/promises";

const TOTAL_STAGES = 10275;
var subAreaDepth = 1;
const PRETTY_JSON = true;
const OUTPUT_PATH = new URL("./stages.json", import.meta.url);
const ALLOWED_TORCHES = new Set(["orange", "red", "blue"]);

// [from, to, area, subArea]
// The subArea array lists sub-areas for the given stageId from top to bottom.
const STAGE_SEGMENTS = [
  // Starting Area: 1-200
  [1, 200, "Starting Area", []],

  // Transition levels: 201-330
  [201, 330, "Transition levels", []],

  // Forgotten Pillars: 331-430
  [331, 430, "Forgotten Pillars", []],

  // Obby Rookie's Mount: 431-471
  [431, 471, "Obby Rookie's Mount", []],

  // Transition levels: 472-615
  [472, 615, "Transition levels", []],

  // Staircases of Ascension: 616-1000
  [616, 998, "Staircases of Ascension", []],
  [999, 999, "Staircases of Ascension", ["Reset Lava"]],
  [1000, 1000, "Staircases of Ascension", []],

  // Transition levels: 1001-1266
  [1001, 1266, "Transition levels", []],

  // Tesla Tower 2.0: 1267-1800
  [1267, 1363, "Tesla Tower 2.0", []],
  [1364, 1431, "Tesla Tower 2.0", ["1st tilted section"]],
  [1432, 1458, "Tesla Tower 2.0", []],
  [1459, 1520, "Tesla Tower 2.0", ["2nd tilted section"]],
  [1521, 1542, "Tesla Tower 2.0", []],
  [1543, 1619, "Tesla Tower 2.0", ["3rd tilted section"]],
  [1620, 1646, "Tesla Tower 2.0", []],
  [1647, 1764, "Tesla Tower 2.0", ["4th tilted section"]],
  [1765, 1800, "Tesla Tower 2.0", []],

  // Transition levels: 1801-2099
  [1801, 2099, "Transition levels", []],

  // Tripyramids: 2100-2993
  [2100, 2106, "Tripyramids", []],
  [2107, 2154, "Tripyramids", ["Tripyra"]],
  [2155, 2202, "Tripyramids", []],
  [2203, 2375, "Tripyramids", ["Movyra"]],
  [2376, 2409, "Tripyramids", []],
  [2410, 2993, "Tripyramids", ["Phodapyra"]],

  // Transition levels: 2994-3256 (Edge to Edge View Deck: 3170)
  [2994, 3169, "Transition levels", []],
  [3170, 3170, "Transition levels", ["Edge to Edge View Deck"]],
  [3171, 3256, "Transition levels", []],

  // Timmies: 3257-3988
  [3257, 3667, "Timmies", []],
  [3668, 3673, "Timmies", ["1st Table"]],
  [3674, 3675, "Timmies", []],
  [3676, 3682, "Timmies", ["2nd Table"]],
  [3683, 3690, "Timmies", []],
  [3691, 3696, "Timmies", ["3rd Table"]],
  [3697, 3982, "Timmies", []],
  [3983, 3987, "Timmies", ["Extra Table"]],
  [3988, 3988, "Timmies", []],

  // Transition levels: 3989-4002
  [3989, 4002, "Transition levels", []],

  // Pararcadiaway: 4003-4951
  [4003, 4108, "Pararcadiaway", []],
  [4109, 4350, "Pararcadiaway", ["Parabolaland"]],
  [4351, 4359, "Pararcadiaway", []],
  [4360, 4501, "Pararcadiaway", ["Arcadia Bay"]],
  [4502, 4550, "Pararcadiaway", []],
  [4551, 4950, "Pararcadiaway", ["Winding Walkway"]],
  [4951, 4951, "Pararcadiaway", []],

  // Transition levels: 4952-5008
  [4952, 5008, "Transition levels", []],

  // Giant Wallways: 5009-5999
  [5009, 5019, "Giant Wallways", []],
  [5020, 5095, "Giant Wallways", ["F1"]],
  [5096, 5114, "Giant Wallways", ["F2"]],
  [5115, 5167, "Giant Wallways", ["F2", "Outside 1"]],
  [5168, 5229, "Giant Wallways", ["F2"]],
  [5230, 5312, "Giant Wallways", ["F3"]],
  [5313, 5378, "Giant Wallways", ["F4"]],
  [5379, 5461, "Giant Wallways", ["F4", "Outside 2"]],
  [5462, 5472, "Giant Wallways", ["F4"]],
  [5473, 5554, "Giant Wallways", ["F5"]],
  [5555, 5632, "Giant Wallways", ["F6"]],
  [5633, 5678, "Giant Wallways", ["F7"]],
  [5679, 5752, "Giant Wallways", ["F7", "Outside 3"]],
  [5753, 5789, "Giant Wallways", ["F7"]],
  [5790, 5867, "Giant Wallways", ["F8"]],
  [5868, 5955, "Giant Wallways", ["F9"]],
  [5956, 5999, "Giant Wallways", ["CL"]],

  // Transition levels: 6000-6203
  [6000, 6203, "Transition levels", []],

  // 9 Needles: 6204-7000
  [6204, 6209, "9 Needles", []],
  [6210, 6215, "9 Needles", ["1st Needle"]],
  [6216, 6268, "9 Needles", []],
  [6269, 6282, "9 Needles", ["2nd Needle"]],
  [6283, 6315, "9 Needles", []],
  [6316, 6337, "9 Needles", ["3rd Needle"]],
  [6338, 6374, "9 Needles", []],
  [6375, 6389, "9 Needles", ["4th Needle"]],
  [6390, 6509, "9 Needles", []],
  [6510, 6570, "9 Needles", ["5th Needle"]],
  [6571, 6649, "9 Needles", []],
  [6650, 6716, "9 Needles", ["6th Needle"]],
  [6717, 6810, "9 Needles", []],
  [6811, 6820, "9 Needles", ["7th Needle"]],
  [6821, 6831, "9 Needles", []],
  [6832, 6899, "9 Needles", ["8th Needle"]],
  [6900, 6960, "9 Needles", []],
  [6961, 6968, "9 Needles", ["9th Needle"]],
  [6969, 6969, "9 Needles", ["9th Needle", "Reset Checkers"]],
  [6970, 6970, "9 Needles", ["9th Needle"]],
  [6971, 7000, "9 Needles", []],

  // Transition levels: 7001-7199
  [7001, 7199, "Transition levels", []],

  // Glass Buildings 'n Balconies: 7200-7981
  [7200, 7240, "Glass Buildings 'n Balconies", []],
  [7241, 7259, "Glass Buildings 'n Balconies", ["Glass Building 1"]],
  [7260, 7310, "Glass Buildings 'n Balconies", []],
  [7311, 7311, "Glass Buildings 'n Balconies", ["Balcony 1"]],
  [7312, 7446, "Glass Buildings 'n Balconies", []],
  [7447, 7504, "Glass Buildings 'n Balconies", ["Glass Building 2"]],
  [7505, 7505, "Glass Buildings 'n Balconies", ["Glass Building 2", "Balcony 2"]],
  [7506, 7683, "Glass Buildings 'n Balconies", []],
  [7684, 7684, "Glass Buildings 'n Balconies", ["Balcony 3"]],
  [7685, 7709, "Glass Buildings 'n Balconies", []],
  [7710, 7734, "Glass Buildings 'n Balconies", ["Glass Building 3"]],
  [7735, 7775, "Glass Buildings 'n Balconies", []],
  [7776, 7776, "Glass Buildings 'n Balconies", ["Balcony 4"]],
  [7777, 7898, "Glass Buildings 'n Balconies", []],
  [7899, 7899, "Glass Buildings 'n Balconies", ["Balcony 5"]],
  [7900, 7981, "Glass Buildings 'n Balconies", []],

  // Transition levels: 7982-8115
  [7982, 8115, "Transition levels", []],

  // Lost Void: 8116-8985
  [8116, 8704, "Lost Void", []],
  [8705, 8730, "Lost Void", ["Lost Pillars"]],
  [8731, 8985, "Lost Void", []],

  // Transition levels: 8986-9000
  [8986, 9000, "Transition levels", []],

  // Edgeland: 9001-9798
  [9001, 9616, "Edgeland", []],
  [9617, 9617, "Edgeland", ["Edge to Edge View Deck"]],
  [9618, 9700, "Edgeland", []],
  [9701, 9795, "Edgeland", ["Conveyor Switch Hell"]],
  [9796, 9798, "Edgeland", []],

  // The Spire: 9799-10229 (stage 10229 hands off to Grande Finale 2.0)
  [9799, 9799, "The Spire", ["Base Camp"]],
  [9800, 9869, "The Spire", []],
  [9870, 9870, "The Spire", ["Camp 1"]],
  [9871, 9931, "The Spire", []],
  [9932, 9952, "The Spire", ["Orange Zone"]],
  [9953, 9971, "The Spire", []],
  [9972, 9979, "The Spire", ["Red Zone"]],
  [9980, 9987, "The Spire", []],
  [9988, 9988, "The Spire", ["Camp 2"]],
  [9989, 10055, "The Spire", []],
  [10056, 10058, "The Spire", ["Blue Zone"]],
  [10059, 10100, "The Spire", []],
  [10101, 10101, "The Spire", ["Camp 3"]],
  [10102, 10136, "The Spire", []],
  [10137, 10137, "The Spire", ["Camp 4"]],
  [10138, 10207, "The Spire", []],
  [10208, 10220, "The Spire", ["Death Zone"]],
  [10221, 10223, "The Spire", []],
  [10224, 10228, "The Spire", ["Climb"]],
  [10229, 10229, "The Spire", ["The Summit"]],

  // Grande Finale 2.0: 10229-10254
  [10229, 10229, "Grande Finale 2.0", ["The Entrance"]],
  [10230, 10230, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "Starting Area"]],
  [10231, 10231, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "Forgotten Pillars"]],
  [10232, 10232, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "Timmies"]],
  [10233, 10233, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "Cylindrical Chaos"]],
  [10234, 10234, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "Giant Hallways"]],
  [10235, 10235, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "Blue Phew, Red Ded"]],
  [10236, 10236, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "Pararcadiaway"]],
  [10237, 10237, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "Glass Buildings 'n Balconies"]],
  [10238, 10238, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "Tesla Tower"]],
  [10239, 10239, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "Spherical Suffering & Mirror"]],
  [10240, 10240, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "10th Needle"]],
  [10241, 10241, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "Staircases of Ascension"]],
  [10242, 10242, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "Lost Void"]],
  [10243, 10243, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "Junkyard"]],
  [10244, 10244, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "Triangular Terror"]],
  [10245, 10245, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "Greyzone & Tricolor"]],
  [10246, 10246, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "Grandepyra"]],
  [10247, 10247, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "Phantoms & Trusses"]],
  [10248, 10248, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "Truss Materials"]],
  [10249, 10249, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "Poles & Checkers"]],
  [10250, 10250, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "Checkerland"]],
  [10251, 10251, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "The Tower of Ultimate Obby 2.0"]],
  [10252, 10252, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "Reset Lava Trilogy", "999 Flashback"]],
  [10253, 10253, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "Reset Lava Trilogy", "6969 Flashback"]],
  [10254, 10254, "Grande Finale 2.0", ["Grande Finale & Flashbacks", "Reset Lava Trilogy", "Citadel of Void"]],

  // End Area: 10255-10275 (Winner's Heaven only at 10275)
  [10255, 10274, "End Area", []],
  [10275, 10275, "End Area", ["Winner's Heaven"]],
];

function isValidTorch(value) {
  return value === null || (typeof value === "string" && ALLOWED_TORCHES.has(value));
}

function resolveAreaForStage(stageId) {
  const match = STAGE_SEGMENTS.find(
    ([from, to]) => stageId >= from && stageId <= to
  );

  if (!match) {
    return ["", { "sub-area": [] }];
  }

  const [, , areaName, subAreaList] = match;
  return [
    areaName,
    {
      "sub-area": [...subAreaList],
    },
  ];
}

function createStage(stageId, torch = null) {
  if (!isValidTorch(torch)) {
    throw new TypeError(
      `Invalid 'torch' value at stage ${stageId}: ${String(torch)} (only null, 'orange', 'red', or 'blue' are allowed)`
    );
  }

  return {
    stageId,
    area: resolveAreaForStage(stageId),
    "stage type": [],
    "obstacle type": [],
    title: "",
    torch,
  };
}

function generateStages(total) {
  const stages = [];
  for (let id = 1; id <= total; id += 1) {
    stages.push(createStage(id, null));
  }
  return stages;
}

async function main() {
  const stages = generateStages(TOTAL_STAGES);
  const serialized = PRETTY_JSON
    ? JSON.stringify(stages, null, 2)
    : JSON.stringify(stages);

  await writeFile(OUTPUT_PATH, serialized, "utf8");
  console.log(`Successfully wrote ${stages.length} items to stages.json.`);
}

main().catch((error) => {
  console.error("Error generating stages.json:", error);
  process.exitCode = 1;
});