#!/usr/bin/env node
import { romanToInt } from "../src/roman.js";

const input = process.argv.slice(2).join(" ");

try {
  const value = romanToInt(input);
  process.stdout.write(String(value) + "\n");
} catch (e) {
  process.stderr.write((e?.message ?? "Invalid Roman numeral") + "\n");
  process.exitCode = 1;
}

