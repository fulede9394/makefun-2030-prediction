// One-line 2030 prediction for the make.fun comedy sprint.
// The joke pairs two plausible near-future conveniences with the one
// human habit no gadget has managed to patch yet.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const forecast = [
  "By 2030 my fridge will order groceries, my car will park itself,",
  "and my house will greet me by name — while I stand in the kitchen",
  "wondering why I came in.",
].join(" ");

const ceiling = 160;

function checkLine(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("prediction must not be blank");
  }
  if (text.length > ceiling) {
    throw new Error(`prediction is ${text.length} chars, cap is ${ceiling}`);
  }
  if (text.includes("\n")) {
    throw new Error("prediction must stay on one line");
  }
}

function publish(text: string): void {
  const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "entry.txt"), text, "utf8");
}

checkLine(forecast);
publish(forecast);
