const VALUES = Object.freeze({
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1000
});

const SUBTRACTIVE_PAIRS = Object.freeze(
  new Map([
    ["IV", 4],
    ["IX", 9],
    ["XL", 40],
    ["XC", 90],
    ["CD", 400],
    ["CM", 900]
  ])
);

const REPEATABLE = new Set(["I", "X", "C", "M"]);

export function normalizeRoman(input) {
  return String(input).replace(/\s+/g, "").toUpperCase();
}

export function isValidRoman(input) {
  try {
    romanToInt(input);
    return true;
  } catch {
    return false;
  }
}

export function romanToInt(input) {
  const s = normalizeRoman(input);
  if (s.length === 0) throw new Error("Invalid Roman numeral: empty input");

  for (const ch of s) {
    if (!(ch in VALUES)) throw new Error(`Invalid Roman numeral: bad symbol '${ch}'`);
  }

  // Repeat rule: I/X/C/M up to 3; V/L/D never repeat.
  for (let i = 0; i < s.length; ) {
    const ch = s[i];
    let j = i + 1;
    while (j < s.length && s[j] === ch) j++;
    const run = j - i;
    if (REPEATABLE.has(ch)) {
      if (run > 3) throw new Error(`Invalid Roman numeral: '${ch}' repeated ${run} times`);
    } else {
      if (run > 1) throw new Error(`Invalid Roman numeral: '${ch}' cannot be repeated`);
    }
    i = j;
  }

  /** @type {{ token: string, value: number }[]} */
  const tokens = [];
  for (let i = 0; i < s.length; ) {
    const pair = i + 1 < s.length ? s.slice(i, i + 2) : null;
    if (pair && SUBTRACTIVE_PAIRS.has(pair)) {
      tokens.push({ token: pair, value: SUBTRACTIVE_PAIRS.get(pair) });
      i += 2;
      continue;
    }
    tokens.push({ token: s[i], value: VALUES[s[i]] });
    i += 1;
  }

  // Subtraction cannot repeat itself (e.g., XCXC).
  for (let i = 1; i < tokens.length; i++) {
    if (tokens[i].token.length === 2 && tokens[i].token === tokens[i - 1].token) {
      throw new Error(`Invalid Roman numeral: subtractive pair '${tokens[i].token}' repeated`);
    }
  }

  // Enforce canonical descending order by token value.
  for (let i = 1; i < tokens.length; i++) {
    if (tokens[i].value > tokens[i - 1].value) {
      throw new Error("Invalid Roman numeral: symbols not in descending order");
    }
  }

  let total = 0;
  for (const t of tokens) total += t.value;
  return total;
}

