import test from "node:test";
import assert from "node:assert/strict";

import { romanToInt, isValidRoman } from "../src/roman.js";

test("valid examples", () => {
  assert.equal(romanToInt("III"), 3);
  assert.equal(romanToInt("CV"), 105);
  assert.equal(romanToInt("DCXL VIII"), 648);
  assert.equal(romanToInt("MMDXLIX"), 2549);
  assert.equal(romanToInt("MCMXLIV"), 1944);
  assert.equal(romanToInt("MCMXCIX"), 1999);
});

test("invalid examples", () => {
  assert.throws(() => romanToInt("IIII"));
  assert.throws(() => romanToInt("VV"));
  assert.throws(() => romanToInt("IC"));
  assert.throws(() => romanToInt("CDCD"));
  assert.throws(() => romanToInt("IL"));
  assert.equal(isValidRoman("IIII"), false);
});

test("normalization", () => {
  assert.equal(romanToInt("  m c m x c i x  "), 1999);
});

