import { readFile } from "node:fs/promises";

const STAGES_PATH = new URL("./stages.json", import.meta.url);

function isStageFilled(stage) {
  const hasTitle = typeof stage.title === "string" && stage.title.trim().length > 0;
  const hasStageType = Array.isArray(stage["stage type"]) && stage["stage type"].length > 0;
  const hasObstacleType = Array.isArray(stage["obstacle type"]) && stage["obstacle type"].length > 0;

  return hasTitle && hasStageType && hasObstacleType;
}

function formatMissingRanges(stageIds) {
  if (stageIds.length === 0) return "none";

  const sorted = [...new Set(stageIds)].sort((a, b) => a - b);
  const ranges = [];
  let start = sorted[0];
  let prev = sorted[0];

  for (let i = 1; i < sorted.length; i += 1) {
    const current = sorted[i];
    if (current === prev + 1) {
      prev = current;
    } else {
      ranges.push(start === prev ? `${start}` : `${start}-${prev}`);
      start = current;
      prev = current;
    }
  }
  ranges.push(start === prev ? `${start}` : `${start}-${prev}`);

  return ranges.join(", ");
}

function getStageAreaName(stage) {
  if (Array.isArray(stage.area) && typeof stage.area[0] === "string") {
    return stage.area[0];
  }
  return "";
}

function getStageSubAreas(stage) {
  if (Array.isArray(stage.area) && stage.area[1] && Array.isArray(stage.area[1]["sub-area"])) {
    return stage.area[1]["sub-area"];
  }
  return [];
}

function buildBlocks(maxStageId) {
  const blocks = [];

  // 1-9800: 100-stage blocks
  const hundredsLimit = Math.min(maxStageId, 9800);
  for (let start = 1; start <= hundredsLimit; start += 100) {
    const end = Math.min(start + 99, hundredsLimit);
    blocks.push({
      label: `${String(start).padStart(5, "0")}-${String(end).padStart(5, "0")}`,
      match: (s) => s.stageId >= start && s.stageId <= end,
    });
  }

  // 9801-10200: 50-stage blocks
  if (maxStageId >= 9801) {
    const fiftiesLimit = Math.min(maxStageId, 10200);
    for (let start = 9801; start <= fiftiesLimit; start += 50) {
      const end = Math.min(start + 49, fiftiesLimit);
      blocks.push({
        label: `${String(start).padStart(5, "0")}-${String(end).padStart(5, "0")}`,
        match: (s) => s.stageId >= start && s.stageId <= end,
      });
    }
  }

  // 10201-10229: separate block (The Spire tail)
  if (maxStageId >= 10201) {
    const end = Math.min(maxStageId, 10229);
    blocks.push({
      label: `10201-${String(end).padStart(5, "0")}`,
      match: (s) => s.stageId >= 10201 && s.stageId <= end,
    });
  }

  // 10229 (Grande Finale 2.0 entrance) as its own entry
  if (maxStageId >= 10229) {
    blocks.push({
      label: "10229 ",
      match: (s) =>
        s.stageId === 10229 && getStageAreaName(s) === "Grande Finale 2.0",
    });
  }

  // 10230-10254: one stage per block
  const singleLimit = Math.min(maxStageId, 10254);
  for (let id = 10230; id <= singleLimit; id += 1) {
    blocks.push({
      label: `${String(id).padStart(5, "0")}`,
      match: (s) => s.stageId === id,
    });
  }

  // 10255-10275: final block
  if (maxStageId >= 10255) {
    const end = Math.min(maxStageId, 10275);
    blocks.push({
      label: `10255-${String(end).padStart(5, "0")}`,
      match: (s) => s.stageId >= 10255 && s.stageId <= end,
    });
  }

  return blocks;
}

async function main() {
  const raw = await readFile(STAGES_PATH, "utf8");
  const stages = JSON.parse(raw);

  if (!Array.isArray(stages) || stages.length === 0) {
    console.error("stages.json is empty or not an array.");
    process.exitCode = 1;
    return;
  }

  const maxStageId = Math.max(...stages.map((s) => Number(s.stageId) || 0));
  const blocks = buildBlocks(maxStageId);

  let totalFilled = 0;
  const accountedEntries = new Set();

  console.log("\n=== Stages Progress by Custom Blocks ===\n");

  for (const block of blocks) {
    const inBlock = [];
    stages.forEach((stage, index) => {
      if (block.match(stage)) {
        inBlock.push(stage);
        accountedEntries.add(index);
      }
    });

    const filledInBlock = inBlock.filter(isStageFilled).length;
    const missingItems = inBlock.filter((s) => !isStageFilled(s));
    const missingIds = missingItems.map((s) => s.stageId);

    totalFilled += filledInBlock;

    const count = inBlock.length;
    const pct = count > 0 ? ((filledInBlock / count) * 100).toFixed(1) : "0.0";
    const missingDetail =
      count === 1 && missingItems.length === 1
        ? `${missingItems[0].stageId} [${getStageSubAreas(missingItems[0]).join(" / ") || "no sub-area"}]`
        : formatMissingRanges(missingIds);

    console.log(
      `${block.label.padEnd(44, " ")} | ${String(filledInBlock).padStart(3, " ")}/${String(count).padStart(3, " ")} (${pct.padStart(5, " ")}%) | Missing: ${missingDetail}`
    );
  }

  const unaccountedCount = stages.length - accountedEntries.size;
  const overallPct = ((totalFilled / stages.length) * 100).toFixed(2);

  console.log("\n=== Summary ===");
  console.log(`Total entries : ${stages.length}`);
  console.log(`Filled        : ${totalFilled} (${overallPct}%)`);
  console.log(`Missing       : ${stages.length - totalFilled}`);
  if (unaccountedCount > 0) {
    console.log(`Unaccounted   : ${unaccountedCount}`);
  }
}

main().catch((error) => {
  console.error("Error reading or analyzing stages.json:", error);
  process.exitCode = 1;
});